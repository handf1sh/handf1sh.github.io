///////////////////////////////////////////////////////////
/*
  Lukas Hezel
  handf1sh.github.io 
  src/components/Header.tsx
*/
///////////////////////////////////////////////////////////

import { Link, useLocation } from "react-router-dom"
import { prettify } from "../utils/breadcrumbLabels"
import favicon from "../assets/favicon-32x32.png"
import ThemeToggle from "./Theme"
import "./header.css"

///////////////////////////////////////////////////////////

function Breadcrumbs() {
  const { pathname } = useLocation();
  const segments = pathname.split("/").filter(Boolean)

  return (
    <nav aria-label ="breadcrumbs">
      <ol className="breadcrumbs">
        <li>
          <Link id="home-link" className="link" to="/">Home</Link>
        </li>
        {segments.map((segment, index) => {
          const to = "/" + segments.slice(0, index + 1).join("/")
          const isLast = index === segments.length - 1

          return (
            <li key={to}>
              {isLast ? (
                <span aria-current="page">{prettify(segment)}</span>
              ) : (
                <Link id="bc" className="link" to={to}>
                  {prettify(segment)}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default function Header({ title }: { title: string }) {
  return (
    <header className="page-header">
      <div className="top-row">
        <img src={favicon} width="32" height="32" className="favicon" alt="Favicon" />
        <Breadcrumbs />
        <ThemeToggle />
      </div>
      <h1 id="page-title">{title}</h1>
    </header>
  )
}

///////////////////////////////////////////////////////////
