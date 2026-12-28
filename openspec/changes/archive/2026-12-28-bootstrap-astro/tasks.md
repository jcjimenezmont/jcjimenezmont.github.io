## 1. Implementation and verification

- [x] 1.1 Confirm the approved target checkout and select compatible Astro 6 and Node 24 patch versions.
- [x] 1.2 Configure .nvmrc, engines, npm dependencies and lockfile. Include only required build and quality tooling.
- [x] 1.3 Create the basic directories, strict config, site origin, Tailwind plugin and CSS entry.
- [x] 1.4 Configure Astro-aware ESLint and Prettier and the five quality and build scripts plus dev and preview. Verify formatting writes and detects drift.
- [x] 1.5 Run clean-install and fixture scenarios, remove the fixture and repeat lint, format:check, check and build.

## Verification evidence

- Verified the portfolio origin and Node 24.24.0 against .nvmrc. npm 11.21.3 completed npm ci without changing package-lock.json.
- Prettier detected drift and formatted the Astro fixture. Strict checking rejected null assigned to string (TS2322). Pinned @astrojs/check 0.9.4 and @astrojs/language-server 2.16.0 after the newer pairing failed to transform Astro files.
- Corrected fixture passed lint, format:check, check and build. npm run preview returned HTTP 200. Headless Chrome rendered “Bootstrap OK” with computed font weight 700 from Tailwind.
- Removed the fixture and repeated all four checks successfully. Zero pages remain by design. Strict OpenSpec validation passed.
