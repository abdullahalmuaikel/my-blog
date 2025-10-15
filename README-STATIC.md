# Static Build (GitHub Pages Demo Mode)

This project has been converted to a static, read-only demo:

- Data is served from `public/data.json`.
- Home page fetches `/data.json` and passes `data.blogs` to components.
- Blog details page resolves a blog by ID from `data.blogs`.
- Create/Delete actions are disabled and will show a "Demo mode" alert.

## Local dev
```
npm install
npm start
```

## Deploy to GitHub Pages
1) Add to `package.json`:
```
"homepage": "https://<your-username>.github.io/<repo-name>"
```
2) Install gh-pages:
```
npm i -D gh-pages
```
3) Add scripts:
```
"predeploy": "npm run build",
"deploy": "gh-pages -d build"
```
4) Deploy:
```
npm run deploy
```
