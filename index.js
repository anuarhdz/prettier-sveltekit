/**
 * @see https://prettier.io/docs/configuration
 * @type {import("prettier").Config}
 */
const config = {
  useTabs: false,
  singleQuote: false,
  trailingComma: "es5",
  semi: false,
  printWidth: 90,
  bracketSameLine: true,
  svelteBracketNewLine: true,
  plugins: ["prettier-plugin-svelte", "prettier-plugin-tailwindcss"],
  overrides: [
    {
      files: "*.svelte",
      options: {
        parser: "svelte",
      },
    },
  ],
  tailwindFunctions: ["cva", "cx", "cn", "tv", "clsx"],
}

export default config
