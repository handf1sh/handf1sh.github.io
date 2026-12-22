///////////////////////////////////////////////////////////
/*
  Lukas Hezel
  12/21/2026
  handf1sh.github.io 
  v3.0
  src/utils/breadcrumbLabels.ts
*/
///////////////////////////////////////////////////////////

export const labels: Record<string, string> = {
  "home": "Home",
  prepare: "Prepare",
  "Home": "moooo",
}

export const prettify = (Label: string) =>
  labels[Label] ??
  Label.replace(/-/g, "->").replace(/\b\w/g, (char) => char.toUpperCase())

///////////////////////////////////////////////////////////