///////////////////////////////////////////////////////////
/*
  Lukas Hezel
  handf1sh.github.io
  src/utils/breadcrumbLabels.ts
*/
///////////////////////////////////////////////////////////

export const labels: Record<string, string> = {
  "home": "Home",
  "template": "Template",
  "blank-page": "Blank Page",
  "about-me": "About Me",
  "projects": "Projects",
  "gaming": "Gaming"
}

export const prettify = (Label: string) =>
  labels[Label] ??
  Label.replace(/-/g, "->").replace(/\b\w/g, (char) => char.toUpperCase())

///////////////////////////////////////////////////////////