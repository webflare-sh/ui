interface Snippet {
  source: string
  lang: string
  html: string
}

declare module '*?raw' {
  export const snippet: Snippet
}
