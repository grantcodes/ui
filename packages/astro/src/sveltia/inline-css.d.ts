// Vite's `?inline` CSS imports, which resolve to the processed stylesheet as a string.
declare module '*.css?inline' {
  const css: string
  export default css
}
