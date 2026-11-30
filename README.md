# Demo Mail — Gmail-style Email & Admissions Simulator

An educational, **fully fictional** Gmail-style email client built with plain HTML, CSS and vanilla JavaScript.
No backend, no build step, no npm. All people, institutions (LearnBridge Institute, EVIT Guwahati, etc.), email
addresses and documents are invented, and the app is not affiliated with Google. It uses no Google logo or assets.

## Files
```
gmail-clone/
├── index.html   # app shell
├── styles.css   # Gmail-like styling, responsive layout
├── app.js       # all behaviour (routing, compose, search, forms, dashboards, documents)
├── data.js      # deterministic generator for ~330 fictional emails (Jan 1 2025 – Nov 30 2026)
├── vercel.json  # static deployment config
└── README.md
```

## 1. Run locally
Open `index.html` in a browser — it works from `file://`. Or serve the folder:
```bash
python3 -m http.server 8080   # then visit http://localhost:8080
```

## 2. Upload to GitHub
```bash
cd gmail-clone
git init && git add . && git commit -m "Demo Mail"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

## 3. Import into Vercel
Vercel dashboard → **Add New… → Project** → pick the GitHub repo.

## 4. Deploy
Framework Preset: **Other**. Leave Build Command and Output Directory empty (root is served as-is). Click **Deploy**.
(Alternatively: `npx vercel --prod` from the folder.)

## 5. Test the deployed site
1. Inbox loads with Primary/Promotions/Social/Updates tabs and ~330 messages.
2. Search `from:admissions@northstar-institute.example`, `subject:joining date`, `is:unread`, `has:attachment`, `after:2025/11/01 before:2025/12/01`, `in:spam`, `label:attendance`.
3. Compose → type → close (autosaved to Drafts) → reopen from Drafts → Send. Try Reply, Reply all, Forward.
4. Archive / Spam / Delete / Restore; select several rows for bulk actions; create labels (+ in sidebar).
5. Open **Attendance**, **Assessments**, **Admissions** dashboards; download any attachment (watermarked HTML).
6. **Forms & Responses → Joining date selection** shows *January 3, 2026* as selected. Use the simulation clock
   (Settings or the Forms page): click *Reset this response (demo)*, set the clock to **Nov 25, 2025 10:00 AM**, submit a date → a confirmation
   email appears. Set the clock to **Nov 26, 2025** after resetting and the form is closed (deadline Nov 25, 2025, 11:59 PM).
7. Refresh the page — everything persists (localStorage). Settings → *Reset all demo data* restores the original state.

## Shortcuts
`/` search · `c` compose · `u` back from a message · `Esc` close menus/dialogs.

## Notes
- Documents are downloadable HTML files watermarked "FICTIONAL TRAINING DOCUMENT — NOT VALID FOR OFFICIAL USE" (use Print → Save as PDF if needed).
- State lives only in your browser's localStorage; clearing site data resets it.
