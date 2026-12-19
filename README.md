# Cachy // Unlocked

An independent, unofficial CachyOS learning handbook with an emphasis on Alacritty and Konsole. It works as a static website and does not execute commands on a visitor's PC.

## Features
- Searchable, categorized guides with applicability, safety, undo notes and upstream documentation
- Terminal, shell and tmux shortcut reference
- Six terminal palettes with live previews, opacity/type-size controls and downloadable Alacritty TOML snippets
- Manual setup profile, guide completion, bookmarks and JSON progress import/export
- Responsive design with reduced-motion support

## Run locally
Requires Node.js 20 or later; no third-party dependencies.
```sh
npm ci
npm run dev
```
Open http://localhost:5173.

## Build and test
```sh
npm test
npm run build
npm run preview
```

## Deploy on Vercel
1. Create a GitHub repository and push this project (the directory containing package.json).
2. Go to https://vercel.com/new and import the GitHub repository.
3. Choose Other as the framework preset if prompted. The checked-in vercel.json configures `npm ci`, `npm run build` and `dist`.
4. Deploy. There are no environment variables or database required. Future pushes to the production branch trigger new deployments.

## Privacy and limitations
Progress and setup preferences are stored in the visitor's local browser only. Export a JSON backup to transfer progress to another device. The site cannot detect hardware, change the desktop, or test Linux commands on the actual device. The preview is illustrative. Palettes are approximate visual representations. Read the linked upstream documentation for the installed versions, and review all commands and configuration before applying them. Never share private hardware identifiers.

Developed as a personal gift; not affiliated with CachyOS, KDE or Alacritty.
