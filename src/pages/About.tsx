///////////////////////////////////////////////////////////
/*
  Lukas Hezel
  handf1sh.github.io 
  src/pages/About.tsx
*/
///////////////////////////////////////////////////////////

import Header from "../components/Header";
import Footer from "../components/Footer";
import Lightbox from "../components/Lightbox"
import portrait from "../assets/portrait.jpg"
//import { Link } from "react-router-dom";
import "./about.css"

///////////////////////////////////////////////////////////
/*
  This is a blank page template for creating new pages
  Make sure to add the proper routing to src/App.tsx file
  Also add the page name to the breadcrumbLabels.ts file
*/
///////////////////////////////////////////////////////////

export default function About() {

  return (
    <>
      <section id="head">
        <Header title= "About Me" />
      </section>

      <section id="portrait-sec">
        <div id="landing-pic-container">
          <Lightbox src={portrait} alt="Portrait" />
        </div>
      </section>

      <section id="self-desc-sec">
        <div id="self-description">
          <p>
            Hello! My full name is Lukas James Hezel. I'm the son of Tom and Julie,
            and I'm the younger brother of Sam. Born April 28, 2004, I graduated 
            from Archbishop Wood High School in 2022 and am currently studying 
            Computer Engineering from the University of Alabama in Huntsville. 
            <br/><br/>
            You'll learn a lot about my activities and interests by reading though
            the different pages on this website. 
            <br/><br/>
            Have a good day! 🙂
          </p>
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
