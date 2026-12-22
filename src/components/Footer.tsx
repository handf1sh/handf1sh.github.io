///////////////////////////////////////////////////////////
/*
  Lukas Hezel
  12/22/2026
  handf1sh.github.io 
  src/components/Footer.tsx
*/
///////////////////////////////////////////////////////////

import "./footer.css";

///////////////////////////////////////////////////////////

const updated = new Date(__LAST_UPDATED__);
const updatedText = isNaN(updated.getTime())
  ? "unknown"
  : updated.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

export default function Footer() {
  return (
    <footer className="site-footer">
      <p>© {new Date().getFullYear()} Lukas Hezel | <a href="mailto:you@gmail.com">Contact</a> | v{__APP_VERSION__} | Last updated {updatedText}</p>
      <p>This site does not collect personal data.</p>
    </footer>
  );
}

///////////////////////////////////////////////////////////
