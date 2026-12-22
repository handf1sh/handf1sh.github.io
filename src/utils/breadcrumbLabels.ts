///////////////////////////////////////////////////////////
/*
  Lukas Hezel
  handf1sh.github.io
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