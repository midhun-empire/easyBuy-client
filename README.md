# EasyBuy frontend
Standalone Vite React TypeScript starter. Copy into a new directory or merge src/public into your existing repository after backing it up. Existing package versions may differ; merge dependencies instead of replacing your lockfile blindly.

Run `npm install`, then `npm run dev`. Optional Doppler: set VITE_API_BASE_URL=http://localhost:4001/api/v1 and run `doppler run -- npm run dev`. Backend CORS must allow http://localhost:5173 and credentials. Change base URL to gateway when ready.

Home data, countdown, store location, promotional claims and app badges are illustrative mock content. Search/category links navigate to demo deals; cart buttons navigate to login. Images are low-resolution crops of the supplied screenshot; replace with original Figma assets. Authentication uses actual user endpoints, with access token held in memory and backend refresh cookie. Session restoration, automatic refresh, logout, role portals and protected routes are not implemented in this starter. No live backend or dependency build was tested here.
