import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration
 * .treeignore documentation site
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: ".treeignore",
    pageTitleSuffix: " — .treeignore docs",
    enableSPA: true,
    enablePopovers: true,
    analytics: null,
    locale: "en-US",
    baseUrl: "ciroalo.github.io/treeignore-website",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "modified",
    theme: {
      cdnCaching: true,
      typography: {
        header: "Inter",
        code: "JetBrains Mono",
        body: "Inter",
      },
      colors: {
        lightMode: {
          light: "#faf8f8",
          lightgray: "#e0e7e0",
          gray: "#a3b8a3",
          darkgray: "#4a5a4a",
          dark: "#2b3a2b",
          secondary: "#2d6a4f",
          tertiary: "#52b788",
          highlight: "rgba(82,183,136,0.12)",
          textHighlight: "#fff23688",
        },
        darkMode: {
          light: "#1a1d1a",
          lightgray: "#2e3830",
          gray: "#5a6e5a",
          darkgray: "#c8d4c8",
          dark: "#e0eae0",
          secondary: "#74c69d",
          tertiary: "#95d5b2",
          highlight: "rgba(116,198,157,0.12)",
          textHighlight: "#fff23688",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.NotFoundPage(),
    ],
  },
}

export default config
