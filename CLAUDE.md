# @anuarhdz/prettier-sveltekit

Reusable Prettier config package for SvelteKit + Tailwind CSS + Svelte projects. Published to npm under the `@anuarhdz` scope.

## Structure

- `index.js` — the config export
- `package.json` — package metadata and peer dependencies

## Publishing

```bash
npm publish
```

Requires being logged in to npm with access to the `@anuarhdz` scope.

## Updating the config

Edit `index.js` directly, bump the version in `package.json` following semver, then publish.

## Notes

- `tailwindStylesheet` is intentionally excluded from the base config — it's project-specific and should be set in the consumer's `prettier.config.js`.
- Plugin order matters: `prettier-plugin-svelte` must come before `prettier-plugin-tailwindcss`.
