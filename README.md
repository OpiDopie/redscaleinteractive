# RedScale Interactive website

Static site, no build step, no database. All content lives in `content.json`.

## Publish on GitHub Pages
1. Upload everything in this folder to a GitHub repo (keep `index.html` at the top).
2. Settings > Pages > Deploy from a branch > `main` / root.

## Use the admin page
Open `/admin.html` on your live site.
1. GitHub > Settings > Developer settings > Fine-grained tokens > new token. Limit it to this repo, permission "Contents: read and write".
2. Enter `owner/repo`, branch, and the token. It is stored only in your browser.
3. Edit the site, games, about text and devlogs, then Save to GitHub. The live site updates in about a minute.
Only people with a token for your repo can save changes; the page itself is public but can’t change anything without it.
