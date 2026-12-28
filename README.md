# Madhumitha Saravanan — Portfolio 2.1

A redesigned version of the existing personal portfolio. The original color tokens, all original portfolio sections, content, resume, professional photograph, certificates, award photographs, social profiles, and Google Analytics configuration have been retained.

## Technology

- React 18 + TypeScript (retained for compatibility with the original UI dependencies)
- Vite 8.4.6 + React SWC plugin 4.3.3
- Motion 15.0.3 for animated project filtering and layout
- Tailwind CSS and existing Radix/shadcn components
- IntersectionObserver-based scroll reveals, mouse-reactive highlights, progress indicator and CSS animations
- Responsive navigation, keyboard-accessible dialogs and reduced-motion support
- Netlify Forms contact submission with feedback and a static form definition

## Local development

Use Node.js 22.12+ (or 24) and npm. The older Bun lockfiles have been intentionally removed so there is one package manager and lockfile.

```bash
npm ci
npm run dev
```

Open the local URL printed in the terminal (normally http://localhost:8080).

```bash
npm run build
npm test
npm run lint
npx tsc --noEmit -p tsconfig.app.json
```

## Updating your existing GitHub / Netlify portfolio

1. Create a backup branch of your existing GitHub repository.
2. Copy the contents of this folder into your local repository, replacing its matching files. Keep the existing .git directory. Remove the old bun.lock and bun.lockb files, if present.
3. Run npm ci and npm run build. Preview locally and verify your contact details and content.
4. Commit the changes to a new branch and create a pull request. Merge only after verifying the preview.

Your existing Netlify site's build should use `npm run build`, the publish directory `dist`, and Node.js 22. The included netlify.toml sets the build and SPA fallback. If Netlify is already connected to your GitHub main branch, merging the change should trigger its automatic deployment. If you manually deploy, upload the contents of the built dist directory.

### Contact form

Keep Netlify Form Detection enabled. The static public/contact.html form matches the React contact form, including a honeypot. After deployment, submit a test message and confirm it appears in the existing Netlify site's Forms dashboard. The local automated tests mock submission; they do not verify the live Netlify service.

### Project links

SmartSpend AI and EventAssist AI are featured first, with user-supplied dashboard screenshots, real GitHub repository and Render demo links, key features, role and technology stacks. The four original projects are also preserved. Filters include Full-stack and AI / ML; both new projects appear under Web apps, and EventAssist also appears under AI / ML. Original project-specific demo and source URLs were placeholders and are not displayed until real URLs are available.

The EventAssist image is the screenshot supplied for the portfolio and contains visible participant names and query IDs. Before public deployment, confirm that it shows non-sensitive demonstration data or replace it with a sanitized dashboard screenshot in `src/assets/eventassist-dashboard.webp`. The linked live applications and repositories were provided by Madhumitha; their live availability has not been tested.

### Notes

The original palette is defined in src/index.css and remains unchanged. React and Tailwind major versions were retained to avoid unnecessary compatibility migrations. The code was built and tested; a visual browser preview was unavailable in the working environment, so review desktop and mobile layouts locally or with a Netlify deploy preview before publishing.
