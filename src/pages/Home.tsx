///////////////////////////////////////////////////////////
/*
  Lukas Hezel
  handf1sh.github.io 
  src/pages/Home.tsx
*/
///////////////////////////////////////////////////////////

import Header from "../components/Header";
import Footer from "../components/Footer";
import Lightbox from "../components/Lightbox"
import { Link } from "react-router-dom";
import { FaFacebook, FaGithub, FaDiscord, FaLinkedin, FaBluesky} from "react-icons/fa6";
import { SiGmail } from "react-icons/si";
import "./home.css"

import landingPic from "../assets/TwoMonth_3.jpg";

///////////////////////////////////////////////////////////

export default function Home() {

  return (
    <>
      <section id="head">
        <Header title= "Lukas Hezel Webpage" />
      </section>

      <section id="home1">
        <div id="pic-of-day">
          <svg id="icon1" role="presentation" aria-hidden="true">
            <use href="/icons.svg#camera-icon" />
          </svg>
          <h2>Pic of the Day!</h2>
          <div id="landing-pic-container">
            <Lightbox src={landingPic} alt="Landing Picture" />
            <p>An image of the atmosphere taken from a ballooning project.</p>
          </div>
        </div>
      </section>

      <div className="ticks"></div>

      <section id="home2">
        <div id="pages">
          <svg id="icon2" role="presentation" aria-hidden="true">
            <use href="/icons.svg#pages-icon" />
          </svg>
          <h2>Pages</h2>
          <p>Check out the different sections of my website:</p>
          <ul>
            <li>
              <Link className="sectLink" to="/about-me">About Me</Link>
            </li>
            <li>
              <Link className="sectLink" to="/projects">Projects</Link>
            </li>
            <li>
              <Link className="sectLink" to="/gaming">Gaming</Link>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>

      <section id="home3">
        <div id="social">
          <svg id="icon3" role="presentation" aria-hidden="true">
            <use href="/icons.svg#connect-icon" />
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
              <a href="https://bsky.app/profile/handf1sh.bsky.social" target="_blank" aria-label="Bluesky">
                <FaBluesky size={20} />
                @handf1sh.bsky.social
              </a>
            </li>
            <li>
              <a href="https://www.facebook.com/luke.hezel.9" target="_blank" aria-label="Facebook">
                <FaFacebook size={20} />
                Luke Hezel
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
      
      <section id="foot">
        <Footer />
      </section>
    </>
  );
}

///////////////////////////////////////////////////////////
