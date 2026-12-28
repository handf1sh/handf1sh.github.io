///////////////////////////////////////////////////////////
/*
  Lukas Hezel
  handf1sh.github.io 
  src/components/ChessRatings.tsx
*/
///////////////////////////////////////////////////////////

import { useEffect, useState } from "react";
import "./chessRatings.css";

import timeRapid from "../assets/time-rapid.svg";
import timeBlitz from "../assets/time-blitz.svg";
import timeBullet from "../assets/time-bullet.svg"

///////////////////////////////////////////////////////////

const USERNAME = "handf1sh";
const CACHE_KEY = "chess-stats";
const MAX_AGE_MS = 12 * 60 * 60 * 1000; // 12 hours

type Stats = {
  chess_rapid?: { last: { rating: number } };
  chess_blitz?: { last: { rating: number } };
  chess_bullet?: { last: { rating: number } };
};

function readCache(): Stats | null {
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY) ?? "null");
    if (cached && Date.now() - cached.time < MAX_AGE_MS) return cached.data;
  } catch {
    /* ignore bad cache or unavailable storage */
  }
  return null;
}

export default function ChessRatings() {
  const [stats, setStats] = useState<Stats | null>(readCache);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (stats) return; // fresh cache already loaded, nothing to fetch

    let ignore = false;

    fetch(`https://api.chess.com/pub/player/${USERNAME}/stats`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data: Stats) => {
        if (ignore) return;
        setStats(data);
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), data }));
        } catch {
          /* storage may be unavailable */
        }
      })
      .catch(() => {
        if (!ignore) setFailed(true);
      });

    return () => {
      ignore = true;
    };
  }, [stats]);

  if (failed || !stats) return <p>Failed loading ratings, try again later...</p>;

  return (
    <div>
      <ul id="chess-stats">
        {stats.chess_rapid && 
        <li className="chess-stat"><img src={timeRapid} className="rating-img" alt="Rapid Logo"/> Rapid: {stats.chess_rapid.last.rating}</li>
        }
        {stats.chess_blitz && 
        <li className="chess-stat"><img src={timeBlitz} className="rating-img" alt="Blitz Logo"/> Blitz: {stats.chess_blitz.last.rating}</li>
        }
        {stats.chess_bullet && 
        <li className="chess-stat"><img src={timeBullet} className="rating-img" alt="Bullet Logo"/> Bullet: {stats.chess_bullet.last.rating}</li>
        }
      </ul>
    </div>
  );
}

///////////////////////////////////////////////////////////
