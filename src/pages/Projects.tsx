///////////////////////////////////////////////////////////
/*
  Lukas Hezel
  handf1sh.github.io 
  src/pages/Projects.tsx
*/
///////////////////////////////////////////////////////////

import Header from "../components/Header";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import "./projects.css"

///////////////////////////////////////////////////////////

export default function Projects() {

  return (
    <>
      <section id="head">
        <Header title= "Projects" />
      </section>

      <section id="webpage-section" className="project">
        <h2 id="webpage-title" className="project-id">This Webpage</h2>
        <div className="projec-info" id="webpage-info">
          <p>
            This personal webpage is a space for me to express myself through 
            the projects I've been working on and other achievements I've made.
            This iteration of it is made using TypeScript with a Vite and React 
            framework. Take a look at their <Link className="page-link" to="/projects/template">Template</Link> to
            see what I had to start with. You can also see the GitHub page for 
            this page <a className="ext-link" href="https://github.com/handf1sh/handf1sh.github.io">here</a>.
          </p>
          <br/>
          <p>
            Some interesting details about the development process:
          </p>
          <ul>
            <li><p>
              The favicon on the tab and in the top-left corner of the page was
              just a free SVG icon from <a className="ext-link" href="https://www.svgrepo.com/collections/">SVG Repo</a> that
              I ran throught the SVG to favicon converter at <a className="ext-link" href="https://favicon.io/svg-favicon/">favicon.io</a>.
            </p></li>
            <li><p>
              Much of the publishing process is automated by this point. The
              date and version in the footer are both set to update whenever
              I build the site for a commit with Node.js, and any publishing
              actions that would typically be required for GitHub Pages is
              automated with a GitHub Workflow whenever I push to the main 
              branch.
            </p></li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>

      <section id="shc-section" className="project">
        <h2 id="shc-title" className="project-id">UAH Space Hardware Club</h2>
        <div className="projec-info" id="shc-info">
          <p>
            Having done my undergraduate education at the <a className="ext-link" href="https://www.uah.edu/">The University of Alabama in Huntsville</a> (UAH),
            
          </p>
          <ul>
            <li>

              <p>

              </p>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      
      <section id="foot">
        <Footer />
      </section>
    </>
  );
}

///////////////////////////////////////////////////////////
