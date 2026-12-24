# Publish the reviewed version on Vercel

Use this only when **you** choose to publish. Extracting, editing and testing this folder are local operations. No deployment has been made from this package.

## 1. Check the destination

The website and résumé point to `https://aryankondekar.vercel.app`. Open [your Vercel dashboard](https://vercel.com/dashboard). Confirm you control that domain and identify the existing project, scope, root directory, production branch, current production URL and a working deployment you could restore. Keep the earlier ZIP or source separately. If something else owns this domain, stop and resolve that before publishing. If a Git branch already auto-deploys, later pushes to it can replace a manual release.

This standalone Node project builds into `dist`. Use the root containing `vercel.json`, `source` and `package.json`. Do not merge generated HTML into your older React app. The provider build runs the generator and two verifiers without opening a test server. A missing preview build, a framework override or a root directory expecting another app needs to be resolved on a preview before promotion.

If you choose a different production address, change `siteOrigin` in `source/data.mjs` and replace the public PDF with one whose visible URL and link agree. Update any separately distributed application résumé too. Rebuild and review all URLs.

## 2. Verify locally

```powershell
Set-Location -LiteralPath 'C:\projects\Aryan-Site-7'
Get-ChildItem -Force
npm.cmd test
if ($LASTEXITCODE -ne 0) { throw 'Resolve the failure before uploading.' }
```

Inspect the extracted folder and its ignore rules. Keep private reports, credentials, Windows backups, unpublished work and extra PDFs outside this directory. Review the contact address, project statements and contents of the public résumé before any upload. The host receives source files during the build.

## 3. Link only your intended project

Run commands separately and inspect each result. Use the browser to sign in yourself. Avoid sending credentials to an agent.

```powershell
npx.cmd vercel@latest login
npx.cmd vercel@latest whoami
npx.cmd vercel@latest link
```

Choose the correct account or team, link to your existing project and verify the project name in the result. Decline an environment-variable download if offered. This site requires none. If the CLI suggests a new project, stop and check the scope. Do not accept unrelated account changes.

**First deployment warning.** Vercel documents that the first deployment of a new project goes to production even without `--prod`. Continue with the preview step only for an existing project that already has a deployment. For a new project, finish local review and proceed only when you intend to publish.

## 4. Upload a preview to the previously deployed project

```powershell
npx.cmd vercel@latest deploy
```

Confirm the dashboard labels that exact URL **Preview**. Check access settings before sharing it. If the build does not find `source`, inspect the project root and ignore rules first. If it serves the older app, check the selected project and deployment URL.

- Open the homepage on a laptop and phone. Verify the knot, readable text, menu, light and dark modes and keyboard focus.
- Follow all seven case links. Refresh each deep link. Use the example tests in [OPENCODE.md](OPENCODE.md).
- Try `/work/missing-project/` and confirm an actual HTTP 404, then follow the return link.
- Open `/assets/Aryan_Kondekar_Resume.pdf`. Verify downloads through `/Resume04.pdf`, `/Resume_Aryan.pdf` and `/Aryan_Kondekar_Resume.pdf` redirect to it. Check that the PDF opens directly.
- Verify the visible email, Copy email and both draft actions. A configured mail app or Gmail sign-in may be required. No mail is sent until the visitor sends it.
- Check source and social links. The canonical URLs, robots and sitemap should use your real production domain.

## 5. Promote manually and keep a way back

Open the matching preview under **Deployments**. Choose **Promote to Production** from its menu. Verify the domain list and confirm only when satisfied. The promotion can rebuild the project. Repeat the important checks signed out on the public address before sending it to recruiters.

If it breaks, use **Instant Rollback** on the production deployment tile and choose the earlier eligible deployment. If it is unavailable, deploy your retained working copy. Keep one long-term source of truth for updates.

### Official instructions

[Vercel CLI link](https://vercel.com/docs/cli/link) · [Deploy and first deployment behavior](https://vercel.com/docs/cli/deploy) · [Build and output settings](https://vercel.com/docs/project-configuration/vercel-json) · [Promote a deployment](https://vercel.com/docs/deployments/promoting-a-deployment) · [Instant Rollback](https://vercel.com/docs/instant-rollback)
