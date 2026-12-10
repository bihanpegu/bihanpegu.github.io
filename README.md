# Bihan Pegu — GitHub Pages Bio Website

A responsive dark-premium personal + creator bio page. It uses plain HTML, CSS and JavaScript and can be hosted free with GitHub Pages.

## Files
- `index.html` — page content
- `style.css` — layout, colours, responsive styling and animations
- `script.js` — social links, email, reveal animations and music toggle
- `assets/profile-placeholder.svg` — replace this with your own profile photo
- `assets/music.mp3` — optional; add your own music file (not included)

## 1. Personalize before publishing
1. Open `script.js`.
2. Replace `YOUR_CHANNEL_HANDLE`, `YOUR_USERNAME`, `YOUR_PROFILE`, and `YOUR-EMAIL@example.com` with your real links and email.
3. To use your photo, add a square JPG or PNG inside `assets` named `profile.jpg`, then in `index.html` change:
   `src="assets/profile-placeholder.svg"` to `src="assets/profile.jpg"`.
4. For optional background music, add an audio file you own or are allowed to use at `assets/music.mp3`. Visitors must press **Play music**; the site does not autoplay audio.

## 2. Publish free with GitHub Pages
1. Sign in at https://github.com.
2. Create a new **public** repository named exactly `YOUR-GITHUB-USERNAME.github.io` (replace with your GitHub username).
3. Choose **Add file → Upload files**.
4. Upload `index.html`, `style.css`, `script.js`, and the complete `assets` folder. Make sure `index.html` is at the repository's top level, not inside another folder.
5. Commit the files.
6. Open the repository's **Settings → Pages**.
7. Under **Build and deployment**, choose **Deploy from a branch**.
8. Select branch **main** and folder **/(root)**, then press **Save**.
9. Wait a few minutes, then open `https://YOUR-GITHUB-USERNAME.github.io`.

## 3. Updating later
Edit a file in the repository or upload its replacement and commit the change. GitHub Pages will publish the update automatically.

## Notes
- GitHub Pages hosting is free for public repositories.
- A custom domain is optional and usually costs money; the `github.io` address is free.
- Keep personal contact details private if you do not want them public. You can omit the email link or use a creator contact address.
- Do not upload copyrighted music unless you have permission to use it.
