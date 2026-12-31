# irebestportfolio

Responsive graphic and brand designer portfolio built with Vite. Edit the sample profile, services and projects in `content.js`.

## Local setup

Run `npm ci`, then `git config --local core.hooksPath .githooks` once per clone to enable the pre-commit check. Run `npm run dev` for local development and `npm run build` for production.

## Before publishing

Replace sample content, social links, CV and temporary photos from [Bedimcode's Alexa template](https://github.com/bedimcode/responsive-portfolio-website-Alexa) with approved client material. The enquiry form opens an email draft. Remove the noindex directive when ready to launch.

## Private data

Keep intake documents in the ignored `private/` directory. Never put credentials in browser code, VITE_ variables or public assets. Run `npm run check:secrets` to scan the Git index. Review the staged changes manually as well, particularly images and other binary files.
