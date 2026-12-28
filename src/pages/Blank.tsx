///////////////////////////////////////////////////////////
/*
  Lukas Hezel
  handf1sh.github.io 
  src/pages/Blank.tsx
*/
///////////////////////////////////////////////////////////

import Header from "../components/Header";
import Footer from "../components/Footer";
//import Lightbox from "../components/Lightbox"
import { Link } from "react-router-dom";
import "./blank.css"

///////////////////////////////////////////////////////////
/*
  This is a blank page template for creating new pages
  Make sure to add the proper routing to src/App.tsx file
  Also add the page name to the breadcrumbLabels.ts file
*/
///////////////////////////////////////////////////////////

export default function Blank() {

  return (
    <>
      <section id="head">
        <Header title= "Blank Page" />
      </section>

      <section id="wip">
        <br />
        <br />
        <p>This page is still a work in progress...</p>
        <p>Please check back later, you can take this link back <Link className="sectLink" to="/">Home</Link></p>
        <br />
        <br />
      </section>

      <div className="ticks"></div>
      
      <section id="foot">
        <Footer />
      </section>
    </>
  );
}

///////////////////////////////////////////////////////////
