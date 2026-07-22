# How Medha publishes this site (step by step)

Goal: a public link like **https://mbobbili.github.io** that anyone can open.

> Important: the site URL is always `https://YOUR-GITHUB-USERNAME.github.io`.  
> For the link to be exactly `mbobbili.github.io`, Medha’s GitHub username must be **`mbobbili`**.  
> If her username is different (for example `medhabobbili`), her link will be `https://medhabobbili.github.io` instead. That still works — just use her real username everywhere below.

This folder must be pushed to **her** GitHub account only. Do not upload it to anyone else’s account.

---

## Before you start

1. Send Medha this whole folder (or the zip: `Medha_Bobbili_Portfolio.zip`).
2. She needs a free [GitHub](https://github.com) account.
3. On her computer she needs [Git](https://git-scm.com/downloads) installed (or she can use GitHub Desktop — see Option 2 below).
4. She should work while logged into **her** GitHub account.

---

## Option 1 — Terminal / Git (recommended)

### Step 1 — Create the special GitHub repo

1. Log in to GitHub as Medha.
2. Click **New repository**.
3. Repository name must be exactly:
   ```text
   mbobbili.github.io
   ```
   (or `HER-USERNAME.github.io` if her username is not `mbobbili`)
4. Set it to **Public**.
5. Do **not** check “Add a README” (leave the repo empty).
6. Click **Create repository**.

### Step 2 — Open the portfolio folder on her computer

Unzip / copy the site files so she has a folder that contains:

- `index.html`
- `styles.css`
- `script.js`
- `assets/`
- `README.md`

### Step 3 — Push the site to her repo

Open a terminal in that folder and run (replace `mbobbili` if her username is different):

```bash
git init
git add .
git commit -m "Publish portfolio site"
git branch -M main
git remote add origin https://github.com/mbobbili/mbobbili.github.io.git
git push -u origin main
```

GitHub will ask her to sign in the first time.

If Git says the folder already has a git repo, she can skip `git init` and still run the `remote` + `push` commands. If a remote already exists and points somewhere else, remove it first:

```bash
git remote remove origin
git remote add origin https://github.com/mbobbili/mbobbili.github.io.git
git push -u origin main
```

### Step 4 — Turn on GitHub Pages

1. Open the repo on GitHub: `https://github.com/mbobbili/mbobbili.github.io`
2. Go to **Settings** → **Pages**
3. Under **Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **main**
   - Folder: **/ (root)**
4. Click **Save**

### Step 5 — Open the live site

Wait 1–3 minutes, then visit:

```text
https://mbobbili.github.io
```

If it doesn’t load yet, refresh after another minute. Under **Settings → Pages** GitHub will show “Your site is live at…” when it’s ready.

---

## Option 2 — GitHub Desktop (no terminal)

1. Install [GitHub Desktop](https://desktop.github.com/) and sign in as Medha.
2. On github.com, create the public empty repo named `mbobbili.github.io` (same as Step 1 above).
3. In GitHub Desktop: **File → Add Local Repository** (or **New**) and choose the portfolio folder.
4. Commit all files with message `Publish portfolio site`.
5. **Publish repository** / **Push origin** to `mbobbili/mbobbili.github.io` (her account).
6. Enable Pages as in Step 4 above.
7. Open `https://mbobbili.github.io`.

---

## After it’s live

She can share:

```text
https://mbobbili.github.io
```

To update the site later:

1. Edit files on her computer.
2. Commit and push again:

```bash
git add .
git commit -m "Update portfolio"
git push
```

Within a minute or two, the live site refreshes.

---

## Checklist

- [ ] Repo is under **her** GitHub account
- [ ] Repo name is `USERNAME.github.io`
- [ ] Repo is **Public**
- [ ] Pages is set to **main** / **root**
- [ ] Live URL opens and shows her photo + resume link

---

## Troubleshooting

| Problem | Fix |
|--------|-----|
| 404 on the URL | Wait a few minutes; confirm Pages branch is `main` / root; confirm repo name matches username |
| Wrong person’s GitHub | Delete the remote and push to her account instead |
| Site looks old after an edit | Hard-refresh the browser (`Ctrl+F5`) and confirm the push succeeded |
| Username isn’t `mbobbili` | That’s fine — use her real username in the repo name and URL |

No build step is required. This is plain HTML/CSS/JS.
