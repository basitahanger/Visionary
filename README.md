# Visionary
A browser vision board maker: pick a template, add photos, text and stationery, export PNG or JPEG.

Stack: React 19, TypeScript, Vite, Tailwind CSS 4 (no config file needed), Konva / react-konva, Zustand, Lucide, Vercel Analytics.

## Run on Windows
Install Node.js 22.12 or newer, extract the ZIP, open the folder in VS Code, then in the terminal:

    npm install
    npm run dev

Open the address it prints. `npm run build` type-checks and builds into `dist`; `npm run preview` serves it.

## Deploy on Vercel
Push to GitHub, import the repository in Vercel (preset: Vite) and deploy. For visitor counts, enable Web Analytics in the project's Analytics tab, then redeploy. No environment variables. Locally the analytics script may log a 404.

## How it works
- `src/store.ts`: board state, undo/redo, uploads.
- `src/Editor.tsx`: Konva canvas, panels, export. The export renders the stage at the chosen pixel size with selection handles hidden.
- `src/art.ts`: paper backgrounds and decorations as original SVG.
- `src/templates.ts`: the 20 templates and their shared photo layouts.

Shortcuts: Ctrl+Z undo, Ctrl+Y redo, Ctrl+D duplicate, Delete remove, Esc deselect.

## Privacy
Photos are read with the File API into object URLs and never sent anywhere. The URL is released when you remove an upload; closing the tab releases the rest. Boards are not saved. Analytics counts visits and receives no board content.

## Add a template
Add one `t(...)` line in `src/templates.ts`: name, paper colour, pattern, mat, accent, layout, frame, title, decorations (`key:x,y,size,rotation`, separated by `;`).

## Add a decoration
Add a 100 x 100 SVG fragment to `DECOS` in `src/art.ts`. It appears under Stickers.

## Known limitations
- The 20 templates share 7 photo layouts.
- On wide and square canvases some default frames overlap and may need moving.
- Crop is adjusted with sliders, not by dragging inside the frame.
- No two-finger resize or rotate; use the corner and rotate handles.
- Changing size moves and scales items but does not re-compose them.
- Very large photos are not downscaled and may be slow on phones.
