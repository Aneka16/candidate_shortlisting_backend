<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

## Run locally

1. Install dependencies: `npm install`
2. Start the dev server: `npm run dev`
3. Keep the terminal open. When you see **"Local: http://127.0.0.1:3000/"**, open that URL in your browser (or use **http://localhost:3000**).

If you see "This site can't be reached", the dev server is not running—run `npm run dev` from the project folder and leave the terminal open.

## APIs used

FlavorShift uses **Foodoscope**, **FlavorDB**, and **RecipeDB**. The app includes an **API Endpoints** page (route `/api-endpoints`) that lists every endpoint path used for each API.

- **Foodoscope** — flavor/compound data: taste-threshold, synthesis, by-commonName, by-flavorProfile, by-fema, by-coe, filter-by-*, and more.
- **FlavorDB** — Official FlavorDB API (Postman collection). Base: `http://cosylab.iiitd.edu.in:6969/flavordb`. Controllers: **Property** (taste-threshold, synthesis, by-tradeAssociationGuidelines, by-nas-range, by-fema-range, …), **More Property** (by-surfaceArea-range, by-alogp-range, …), **Molecule** (filter-by-weight-range, by-commonName, by-flavorProfile, …), **Entity** (by-natural-source, by-name-and-category, by-entity-alias-readable), **Food Pairing** (food/by-alias). Auth: Bearer token.
- **RecipeDB** — recipe and diet endpoints: recipesinfo, recipeofday, nutritioninfo, instructions, meal-plan, category, protein-range, etc.

Optional env vars (in `.env.local`): `VITE_FLAVORDB_API_KEY` (Bearer token), `VITE_FLAVORDB_API_BASE`, `VITE_RECIPEDB_API_KEY`, `VITE_RECIPEDB_API_BASE`.


