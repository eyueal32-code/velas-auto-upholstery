# Vela’s Auto Upholstery

A static website with English and Spanish navigation. No build step or external libraries are required.

## Preview on your Mac

Unzip the folder. You can double-click index.html or open Terminal in the extracted folder and run

    python3 -m http.server 8000 --bind 127.0.0.1

Open http://127.0.0.1:8000/ and press Control+C in Terminal when finished.

## GitHub Pages preview

1. Extract the ZIP. Check that index.html is beside services.html and contact.html.
2. Go to [Create a repository](https://github.com/new). Use velas-auto-upholstery as the name. On GitHub Free, a Pages preview requires a public repository. Only proceed if the shop approves public access.
3. Click the upload link in the empty repository. Drag the extracted files into the upload box, keeping index.html at the root. A hidden .nojekyll file is included for static hosting. On Mac, press Command + Shift + Period to show hidden files.
4. Commit to main. In Settings → Pages choose Deploy from a branch, main, / (root), and Save.
5. Open the link GitHub provides. Check the language toggle, service descriptions, call buttons, and directions.

GitHub Pages has [commercial use limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits). For a production business site, use a host that supports commercial sites. The same files work on any static host.

## Editing

- index.html contains the homepage, selected review excerpts and contact strip.
- services.html contains the repair descriptions.
- contact.html contains hours and directions.
- style.css and site.js are shared across the pages.
- Edit English copy inside elements and Spanish copy in data-es attributes.
- Keep all files together, including both font licenses. Replace interior.webp with a wide shop photograph using the same filename if desired.

The leather interior is an AI-generated illustration. Confirm services, hours, and phone number with the shop before launch.
