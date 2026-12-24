# Aryan Kondekar • Blue knot portfolio

Seven interactive case studies. One shared layout, one stylesheet and one résumé. All fonts, drawings and interactions are local. The site builds into ordinary HTML, CSS and JavaScript. No subscription, model, database or API key is needed.

## Open on Windows

1. Extract all files into a **new empty** folder such as `C:\projects\Aryan-Site-7`. Keep your existing `C:\projects\portfolio` and any earlier exports separate. Open the folder that contains `package.json` in VS Code.
2. For a quick look, open `dist\index.html`. For editing, use the local server below. If Node is missing, install a supported LTS version from [Node.js](https://nodejs.org/en/download), then reopen the terminal. The project is designed for Node 20 or newer and tested on Node 24.
3. In VS Code open **Terminal → New Terminal** and run each line separately. No npm install is needed.

```powershell
Set-Location -LiteralPath 'C:\projects\Aryan-Site-7'
node --version
npm.cmd test
npm.cmd run dev
```

Open [the local portfolio](http://127.0.0.1:4173/). Keep the terminal running. Edit a file in `source`, save and refresh the browser. Stop the server with Ctrl+C. For another port use `node preview.mjs 4174`. If you edit the build or preview scripts, restart the server. The server is local to your computer.

## First message for OpenCode

Open the extracted site by itself in VS Code. Use Build mode and paste the following message.

```text
Read AGENTS.md and OPENCODE.md in this folder. Execute prompt 1 only. Run the existing checks, inspect the real website if you have browser access, and report concrete problems in priority order. Preserve the ivory background, cobalt knot, seven case studies, text size and visual hierarchy. Work only inside this extracted project. Leave the original portfolio repository, Git, provider settings and deployments alone. Do not send a message or submit any form.
```

Then use [OPENCODE.md](OPENCODE.md) for specific changes and [DEPLOY.md](DEPLOY.md) when you decide to publish.

## Make a change once

| What you want to edit | Source of truth |
|---|---|
| Name, role, pitch, email, social profiles, project titles, order, repository, domain | `source/data.mjs` |
| About, internship and invitation to contact | `source/copy.mjs` |
| Case study text, examples, source links | `source/pages/<slug>.html` |
| Education, navigation, section order, page template, SEO | `build.mjs` |
| Sizes, breakpoints, colours, reduced motion | `source/assets/site.css` |
| Menu, email copy, knot movement, slider logic | `source/assets/site.js` |
| Shared knot / mountain crop | `source/assets/artwork.webp` and CSS |
| Other project illustrations | `source/illustrations.mjs` |
| Public résumé | `source/assets/Aryan_Kondekar_Resume.pdf` |
| URL redirects, host build and output | `vercel.json` |

The first three entries in `work` use large rows. The other four use compact rows. All seven get a full page. Avoid editing `dist` directly. The next build replaces generated files. Keep any private notes, test evidence and previous versions outside this project.

## Verify

- `npm.cmd run build` regenerates `dist`. `npm.cmd run check` checks the existing output. `npm.cmd test` builds, checks, simulates the interactive controls and runs a temporary HTTP server to test direct routes. The server closes itself. Run these in the extracted folder.
- The shipped revision has 9 HTML pages including 404, 153 internal references, 29 example settings in each of three simulated clipboard states and 37 local HTTP checks. Browser permissions, real mail delivery and the hosting provider require separate checks.
- Email me and Open Gmail open drafts. Copy email includes a fallback if the browser denies permission. The site has no form that claims to send mail.
- The portfolio PDF uses the four selected ML projects. The application PDF supplied separately includes C++ under Languages. The website keeps the learning update and C++ off every page and off its résumé.
- Two updates matter for accuracy. The cache example reuses the entry at exactly 60 seconds. The drift study explains duplicate inputs and label conflicts found on replay. The complete 90-row audit belongs in the private engineering kit.
- If the verifier flags an extra file in `dist`, review it before moving it out. A fresh extraction always gives you a recovery copy. A manually added case also requires an update to the route, artwork, demo and test expectations. See [AGENTS.md](AGENTS.md).
