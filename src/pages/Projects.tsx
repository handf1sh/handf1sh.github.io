///////////////////////////////////////////////////////////
/*
  Lukas Hezel
  handf1sh.github.io 
  src/pages/Projects.tsx
*/
///////////////////////////////////////////////////////////

import Header from "../components/Header";
import Footer from "../components/Footer";
import Lightbox from  "../components/Lightbox"
import { Link } from "react-router-dom";
import "./projects.css"

import twoMonth1 from "../assets/TwoMonth_1.jpg"
import twoMonth2 from "../assets/TwoMonth_2.jpg"
import twoMonth3 from "../assets/TwoMonth_3.jpg"
import twoMonth4 from "../assets/TwoMonth_4.jpg"
import twoMonth5 from "../assets/TwoMonth_5.jpg"
import luma1 from "../assets/LUMA_1.png"
import luma2 from "../assets/LUMA_2.png"
import luma3 from "../assets/LUMA_3.jpg"

///////////////////////////////////////////////////////////

export default function Projects() {

  return (
    <>
      <section id="head">
        <Header title= "Projects" />
      </section>

      <section id="webpage-section" className="project">
        <h2 id="webpage-title" className="project-id">This Webpage</h2>
        <div className="project-info" id="webpage-info">
          <p>
            This personal webpage is a space for me to express myself through 
            the projects I've been working on and other achievements I've made.
            This iteration of it is made using TypeScript with a Vite and React 
            framework. Take a look at their <Link className="page-link" to="/projects/template">Template</Link> to
            see what I had to start with (though the header and footer are both
            made by me). You can also see the GitHub page for this 
            page <a className="ext-link" target="_blank" href="https://github.com/handf1sh/handf1sh.github.io">here</a>.
          </p>
          <br/>
          <p>
            Some interesting details about the development process:
          </p>
          <ul>
            <li><p>
              The favicon on the tab and in the top-left corner of the page was
              just a free SVG icon from <a className="ext-link" target="_blank" href="https://www.svgrepo.com/collections/">SVG Repo</a> that
              I ran throught the SVG to favicon converter at <a className="ext-link" target="_blank" href="https://favicon.io/svg-favicon/">favicon.io</a>.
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
        <div className="project-info" id="shc-info">
          <p>
            Having done my undergraduate education at the <a className="ext-link" target="_blank" href="https://www.uah.edu/">The University of Alabama in Huntsville</a> (UAH),
            I spent some time in and out of different projects in the <a className="ext-link" target="_blank" href="https://space.uah.edu/">UAH Space Hardware Club</a> (SHC).
            Overall, I'd consider my contributions to the actual projects to be 
            fairly insignificant, but I still value the understading of the systems 
            I picked up through going to the meetings and working with the other 
            students. Here are the projects I was a part of. I'll have some information
            here going into what I did and what I learned, but you can also follow
            the links in the titles to learn more about the projects themselves:
          </p>
          <ul id="shc-projects">
            <li>
              <h3><a className="ext-link" target="_blank" href="https://space.uah.edu/committees/two-month">Two-Month 2022</a></h3>
              <p>
                As of now, the link only describes the most recent Two-Month 
                Projects (2026 in this case). However, the project I did was very
                similar to the StratoSat project in the current lineup. The goal
                was to create a High-Altitude Ballooning Payload that would store
                basic telemetry and camera imagery in a microSD card and use 
                compressed CO2 to reduce any payload spin on the climb.
              </p>
              <br/>
              <p>
                Since then I've lost any pictures from the actual flight day back
                in 2022, but I still have a picture of the payload after recovery and
                photos taken by the payload during the flight (forgive the poor 
                quality, they were not taken with a very good camera):
              </p>
              <br/>
              <ul className="pic-group">
                <li><Lightbox src={twoMonth1} alt="TwoMonth_1"/></li>
                <li><Lightbox src={twoMonth2} alt="TwoMonth_2"/></li>
                <li><Lightbox src={twoMonth3} alt="TwoMonth_3"/></li>
                <li><Lightbox src={twoMonth4} alt="TwoMonth_4"/></li>
                <li><Lightbox src={twoMonth5} alt="TwoMonth_5"/></li>
              </ul>
            </li>
            <li>
              <h3><a className="ext-link" target="_blank" href="https://space.uah.edu/programs/spaceflight/terminus">TERMINUS (ADRASTEA)</a></h3>
              <p>
                Following Two-Month, I spent about 1 year working on TERMINUS from
                late 2022 to late 2023. I was a member of the Software Team during
                that time. However, given how early into development the project 
                was, there was not much code actually prepared to be written during
                this time. Much of what I did was participate in the meetings, throw
                out ideas when needed, and contribute to the presentations that were
                needed during that time period. Despite not managing to hang out and
                contribute up through the launch day, I'm still glad to see its 
                achievements over the past years. I'd consider this period to be when
                I gained my first understanding of the different aspects of developing
                a system like this:
              </p>
              <ul>
                <li><p>
                  Exposure to many of the different aspects of systems engineering
                  that is required for a project (Gantt charts, determining an order 
                  and distributing tasks based on dependencies, keeping meeting minutes, 
                  etc.)
                </p></li>
                <li><p>
                  Hearing the thought process when designing a system with a lot of 
                  constraints (power, data bandwidth, physical size and space limitations,
                  etc.)
                </p></li>
                <li><p>
                  Keys and tips when developing a formal presentation about a technical
                  project for an external viewer.
                </p></li>
              </ul>
            </li>
            <li>
              <h3><a className="ext-link" target="_blank" href="https://space.uah.edu/programs/balloonsat/luma">LUMA</a></h3>
              <p>
                Of the three projects here, I centainly did the most with LUMA.
                From early 2024 to Spring 2026, I acted as the Electrical LumaLead
                (which is essentially the electric subteam lead). That being said,
                I never really had much of a team beneath me. So, much of the tasks
                for the Electrical Subteam fell onto me to figure out. It was pretty
                fun and interesting, though. With the goal of the project being a
                plug-and-play modular-like system. It required the development of
                about 4 PCBs and properly enabling the communication lines between
                them. At the time I left and still by the time of writing, LUMA has
                yet to have an official launch, but it felt great to join a project
                of this scope close to its inception and be responsible for such a 
                pivotal role. Below are images of the payload and the PCBs that I 
                helped to develop:
              </p>
              <br/>
              <ul className="pic-group">
                <li><Lightbox src={luma1} alt="LUMA_1"/></li>
                <li><Lightbox src={luma2} alt="LUMA_2"/></li>
                <li><Lightbox src={luma3} alt="LUMA_3"/></li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>

      <section id="simwheel-section" className="project">
        <h2 id="simwheel-title" className="project-id">DIY Sim Wheel (Work in Progress)</h2>
        <div className="project-info" id="simwheel-info">
          <p>
          
          </p>
        </div>
      </section>

      <div className="ticks"></div>

      <section id="more-section" className="project">
        <h2 id="more-title" className="project-id">More Coming Soon... :)</h2>

      </section>

      <div className="ticks"></div>
      
      <section id="foot">
        <Footer />
      </section>
    </>
  );
}

///////////////////////////////////////////////////////////
