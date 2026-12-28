# site-foundation Specification

## Purpose

Define the reproducible Node and npm environment, developer commands and strict type checks needed to build the static Astro portfolio with Tailwind CSS.

## Requirements

### Requirement: Reproducible Node and npm installation
The portfolio SHALL pin an exact Node 24 LTS patch in .nvmrc, declare engines.node >=24 <25 and commit package-lock.json.

#### Scenario: A clean checkout uses nvm use followed by npm ci
- **WHEN** a clean checkout uses nvm use followed by npm ci
- **THEN** installation succeeds without modifying the lockfile

### Requirement: Static build and developer commands
The portfolio SHALL provide npm run lint, format, format:check, check and build scripts using ESLint, Prettier, astro check and astro build.

#### Scenario: A temporary Astro fixture uses a Tailwind utility and a deliberate strict type error
- **WHEN** a temporary Astro fixture uses a Tailwind utility and a deliberate strict type error
- **THEN** the checker rejects the error and after correction all checks pass and dist contains static HTML and the compiled utility
