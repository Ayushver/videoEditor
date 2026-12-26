# Jaypal Kushwaha Portfolio — Angular + Docker

Angular 20 standalone application scaffold for the Jaypal Kushwaha portfolio.

## Run locally
```bash
npm install
npm start
```
Open http://localhost:4200.

## Production build
```bash
npm run build
```
Output: `dist/jaypal-portfolio/browser`.

## Docker
```bash
docker build -t jaypal-portfolio .
docker run --rm -p 8080:80 jaypal-portfolio
```
Open http://localhost:8080.

## Structure
- `src/app/` — Angular standalone page component, template and styles
- `src/assets/` — static media and runtime scripts
- `Dockerfile` — multi-stage Angular build and Nginx runtime
- `nginx.conf` — SPA fallback and static asset caching

## Migration status
The repository now contains the Angular project configuration, a starter portfolio page, and Docker/Nginx deployment configuration. The full legacy portfolio content (showreel timeline, before/after video comparison, project and photography galleries, YouTube section, contact form) and its original media assets have **not yet been migrated** into this repository. Do not deploy this scaffold as the completed portfolio yet.

The next migration pass should bring those existing sections into reusable Angular components and move the original images/videos into `src/assets/media/`.
