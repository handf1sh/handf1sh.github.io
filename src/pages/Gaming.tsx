///////////////////////////////////////////////////////////
/*
  Lukas Hezel
  handf1sh.github.io 
  src/pages/Blank.tsx
*/
///////////////////////////////////////////////////////////

import Header from "../components/Header";
import Footer from "../components/Footer";
import Lightbox from "../components/Lightbox"
//import { Link } from "react-router-dom";
import ChessRatings from "../components/ChessRatings";
import "./gaming.css"

import lbcscl from "../assets/LBCSCL.jpg"

///////////////////////////////////////////////////////////

export default function Gaming() {

  return (
    <>
      <section id="head">
        <Header title= "Gaming" />
      </section>

      <section id="chess-section" className="game">
        <h2 id="chess-title" className="game-id">Chess</h2>
        <div className="game-info" id="chess-info">
          <ul id="chess-platforms">
            <li>
              <h3>Chess.com</h3>
              <p>
                Username: <a className="ext-link" target="_blank" href="https://www.chess.com/member/handf1sh">Handf1sh</a>
              </p>
              <ChessRatings/>
              <br/>
            </li>
            <li>
              <h3>US Chess (Over the Table)</h3>
              <p>
                As of right now, I've only participated in one official US Chess 
                Tournament, the 15th Annual Philadelphia Open on June 25, 2022.
                After ending 2W-1D-2L after 5 games, I was given a US Chess Rating 
                of 967. If I ever get around to competing in more events, you can 
                check out my updated profile on the <a className="ext-link" target="_blank" href="https://ratings.uschess.org/player/30206503">official US Chess website</a>.
              </p>
              <br/>
            </li>
            <li>
              <h3>LBCSCL (High School)</h3>
              <p>
                LBCSCL, or the Lower Bucks County Scholastic Chess League, was
                the league my High School participated in. There's honestly not
                much to talk about here since I only did it for my Junior year
                during Covid-19, but it was still pretty cool. Out of the 8
                online games of that season, I won 5 and lost 3. This put me at
                about 20th out of 100 in the individual standings, and I helped
                my team finish 8th out of 16 teams. Being previously unrated in
                any official ranking system, I was also awarded with this plaque
                for "Top Male" for being the best unrated male participant. 
              </p>
              <br/>
              <ul className="pic-group">
                <li><Lightbox src={lbcscl} alt="LUMA_1"/></li>
              </ul>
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
