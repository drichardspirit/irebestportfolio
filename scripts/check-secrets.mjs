import { execFileSync } from 'node:child_process'
import { runSecretLint } from 'secretlint'

// Read the index so unstaged edits cannot hide a staged credential.
const git = (...args) => execFileSync('git', args, {
  encoding: 'utf8', maxBuffer: 64 * 1024 * 1024
})
const files = git('ls-files', '--cached', '-z').split('\0').filter(Boolean)
const restricted = /(^|\/)(\.env[^/]*|\.npmrc|\.netrc|id_(rsa|ed25519)|credentials.*\.json|.*\.(env|pem|key|pfx|p12|jks|keystore)|(?:private|client-files|\.ssh|\.aws)\/.*)$/i
for (const file of files) {
  if (restricted.test(file)) {
    console.error('Private file blocked:', file)
    process.exitCode = 1
    continue
  }
  const content = git('cat-file', 'blob', ':' + file)
  const token = /\b(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[\w]{40,}|sk-(?:proj-)?[\w-]{32,}|AKIA[A-Z0-9]{16})\b/
  const assignment = /\b(?:api[_-]?key|access[_-]?token|client[_-]?secret|password)["']?\s*[:=]\s*["'][^"'\r\n]{6,}["']/i
  if (token.test(content) || assignment.test(content)) {
    console.error('Possible embedded credential blocked:', file)
    process.exitCode = 1
    continue
  }
  const result = await runSecretLint({
    cliOptions: {
      cwd: process.cwd(),
      stdinFileName: file,
      stdinContent: content
    },
    engineOptions: { formatter: 'compact', maskSecrets: true }
  })
  if (result.exitStatus || result.stderr) {
    console.error('Secret detected or scan failed:', file)
    process.exitCode = 1
  }
}
if (!process.exitCode) console.log('Secret scan passed for', files.length, 'staged files.')
