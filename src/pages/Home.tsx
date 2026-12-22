///////////////////////////////////////////////////////////
/*
  Lukas Hezel
  12/22/2026
  handf1sh.github.io 
  v3.0
  src/pages/Home.tsx
*/
///////////////////////////////////////////////////////////

import PageHeader from "../components/PageHeader";
import { Link } from "react-router-dom";
import { FaFacebook, FaGithub, FaDiscord, FaLinkedin, FaBluesky} from "react-icons/fa6";
import { SiGmail } from "react-icons/si";
import landingPic from "../assets/carousel/TwoMonth_bg3.jpg";
import "./home.css"

///////////////////////////////////////////////////////////

export default function Home() {

  return (
    <>
      <section id="head">
        <PageHeader title= "Lukas Hezel Webpage" />
      </section>

      <section id="landing">
        <svg id="icon1" role="presentation" aria-hidden="true">
          <use href="/icons.svg#social-icon" />
        </svg>
        <h2>Pic of the Day!</h2>
        <img className="landing-pic" src={landingPic} alt="Landing Picture" />
      </section>

      <div className="ticks"></div>

      <section id="center">
        <svg id="icon2" role="presentation" aria-hidden="true">
          <use href="/icons.svg#social-icon" />
        </svg>
        <h2>Pages</h2>
        <p>Check out the different sections of my website:</p>
        <Link className="sectLink" to="/about-me">About Me</Link>
        <Link className="sectLink" to="/projects">Projects</Link>
        <Link className="sectLink" to="/gaming">Gaming</Link>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="social">
          <svg id="icon3" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon" />
          </svg>
          <h2>Connect With Me</h2>
          <p>See my social profiles and contact information here:</p>
          <ul>
            <li>
              <a href="https://github.com/handf1sh" target="_blank" aria-label="GitHub">
                <FaGithub size={20} />
                handf1sh
              </a>
            </li>
            <li>
              <p aria-label="Discord">
                <FaDiscord size={20} />
                @handf1sh
              </p>
            </li>
            <li>
              <a href="mailto:luke.hezel@gmail.com" target="_blank" aria-label="Gmail">
                <SiGmail size={20} />
                luke.hezel@gmail.com
              </a>
            </li>
            <li>
              <a href="" target="_blank" aria-label="Bluesky">
                <FaBluesky size={20} />
                Bluesky
              </a>
            </li>
            <li>
              <a href="" target="_blank" aria-label="Facebook">
                <FaFacebook size={20} />
                Facebook
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/luke-hezel-83545628a/" target="_blank" aria-label="LinkedIn">
                <FaLinkedin size={20} />
                Luke Hezel
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

///////////////////////////////////////////////////////////
