# DEVIDENCE logo vote

A one-page website where people look at the three logo concepts and three palettes, then vote. Votes go to a Google Sheet that only the organizers can see. Voters do not need an account.

```
index.html             the voting page (this is what GitHub Pages shows)
apps-script/Code.gs    the script that receives votes and saves them to the Google Sheet
```

## Setup (about 15 minutes)

### 1. Create the Google Sheet and the vote script
1. Create a new Google Sheet, for example "DEVIDENCE logo vote".
2. In the sheet, go to **Extensions > Apps Script**.
3. Delete what is in the editor, paste the full contents of `apps-script/Code.gs`, and click **Save**.
4. Click **Deploy > New deployment**. Under "Select type", choose **Web app**.
   - Description: `logo vote`
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Click **Deploy**. Google will ask you to authorize the script; approve it with your account.
6. Copy the **Web app URL** (it starts with `https://script.google.com/macros/s/`).

### 2. Connect the page to the script
1. Open `index.html`, find the line `var VOTE_ENDPOINT = "PASTE_YOUR_WEB_APP_URL_HERE";` near the bottom.
2. Replace `PASTE_YOUR_WEB_APP_URL_HERE` with the URL you copied. Keep the quotes.

### 3. Put it on GitHub Pages
1. Create a new repository on GitHub (for example `devidence-logo-vote`) and upload `index.html`, `README.md` and the `apps-script` folder. On github.com you can drag the files into **Add file > Upload files**.
2. In the repository, go to **Settings > Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, Branch to **main** and folder **/ (root)**, then **Save**.
3. After a minute, GitHub shows the address of your page, for example `https://<your-account>.github.io/devidence-logo-vote/`. That is the link to share.

### 4. Test it
Open the page, vote once, and check that a new row appears in the **Votes** tab of your sheet. Vote again from the same browser: the same row should update instead of a new one appearing.

## Notes
- **Who sees the votes:** only people with access to the Google Sheet. The page never shows results.
- **One vote per person:** each browser gets a random key, so changing a vote updates the same row. Someone could still vote twice from a different browser or device; since everyone enters their name, duplicates are easy to spot in the sheet.
- **The repository is public on free GitHub plans.** Nothing in it is secret, but the vote address is visible to anyone who looks at the page code. The script only accepts the expected fields, so the worst case is a stray fake vote.
- **If you change Code.gs later,** redeploy with **Deploy > Manage deployments > Edit > Version: New version**, so the same URL keeps working.
