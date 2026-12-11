# Unity Tiles (Next.js 14)
1. npm install  2. copy .env.example to .env.local and set ADMIN_PASSWORD  3. add images to public/images (see README.txt there)
4. npm run dev  → site at /, admin at /admin   5. npm run build && npm start for production.
Content lives in data/site.json (admin edits it). Needs a Node server/VPS (not Vercel) because admin saves to files.
