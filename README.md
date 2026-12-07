# BrandHive Socials

The official website for **BrandHive** - a studio offering web design, branding, and digital growth services.

It's a static website (plain HTML, CSS, and JavaScript) with no build tools or installation required.

## Project Structure

```
index.html     Main website page
css/           Stylesheets
js/            Scripts (animations, site behavior, small fixes)
assets/        Fonts, icons, images, and videos
```

## How to Run

For a local preview with the contact form enabled, add the Web3Forms key to `.env`, build the static output, then serve `dist`:

```bash
node scripts/build-web3forms-config.mjs
npx serve dist
```

The site is static HTML, CSS, and JavaScript; no package installation is needed for the build script. You can also open `index.html` directly to view the page, but the contact form will use its email-app fallback unless the generated Web3Forms config is available.

## Contact form deployment

The contact form sends submissions to Web3Forms. Create the Web3Forms access key for `saakshi@brandhivesocials.com`. For local builds, put it in the ignored `.env` file as `WEB3FORMS_ACCESS_KEY=your-key`. For Vercel deployments, add `WEB3FORMS_ACCESS_KEY` in Project Settings → Environment Variables for each environment you deploy (Production, Preview, and Development as needed); Vercel does not receive your local ignored `.env` file from Git.

Vercel runs `scripts/build-web3forms-config.mjs` during deployment and serves the clean `dist` output, leaving `.env` outside the deployed files. For a local preview, run `node scripts/build-web3forms-config.mjs` and serve the `dist` folder (for example, `npx serve dist`). The generated browser config is ignored by Git. Web3Forms uses this as a public browser access key: it will still be visible to visitors in the deployed site's JavaScript and network requests. Do not use this setup if the key must remain secret from site visitors.

The form email subject is generated from the submitted name and selected package, for example `BrandHive enquiry — Maya Patel — The Foundation`. The email also includes the sender's name, reply-to email, phone number, selected package, and note. If Web3Forms is not configured or a request fails, the form opens a prefilled email draft to `saakshi@brandhivesocials.com`.

## Notes

- Do not edit `framer-components.css` or `framer-motion-animation-engine.js` directly - these are auto-generated. Make custom changes in `brandhive.css` and `brandhive.js` instead.
