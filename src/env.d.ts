// The section components keep the original Webflow markup as is, including a few non-standard attributes
// (e.g. `for` on a div, custom data hooks). This lets `astro check` accept them.
declare namespace astroHTML.JSX {
  interface HTMLAttributes { [key: string]: any }
  interface SVGAttributes { [key: string]: any }
  interface AnchorHTMLAttributes { [key: string]: any }
}
