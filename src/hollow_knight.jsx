import { Helmet } from "react-helmet-async";
import { useState, useEffect } from "react";
import "./hollow_knight.css";
import headimg from "/hollow_knight/HK_header.webp";
import logo from "/hollow_knight/logo_main.webp";
import mine from "/hollow_knight/mines.webp";
import fknight from "/hollow_knight/false_knight.webp";
import lake from "/hollow_knight/lake_of_unn.webp";
import steam from "/hollow_knight/steam.webp";
import gog from "/hollow_knight/gog.webp";
import humble from "/hollow_knight/humble.webp";
import nswitch from "/hollow_knight/switch.webp";
import xbox from "/hollow_knight/xbox.webp";
import ps4 from "/hollow_knight/ps4.webp";
import dream from "/hollow_knight/dream.webp";
import grimm from "/hollow_knight/grimm.webp";
import lifeblood from "/hollow_knight/lifeblood.webp";
import godmaster from "/hollow_knight/godmaster.webp";
import album from "/hollow_knight/albums.webp";
import ghost from "/hollow_knight/ghost_ramp.webp";
import fan from "/hollow_knight/fan_gamer.webp";
import yetee from "/hollow_knight/yetee.webp";
import rates from "/hollow_knight/rates.webp";
import pkit from "/hollow_knight/pkit.webp";
import esrb from "/hollow_knight/esrb.webp";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";
import TIE from "/TIE/TIE.png"
import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
function Main() {
  const images = [
    "/hollow_knight/Blue_Cave.webp",
    "/hollow_knight/Grimmr.webp",
    "/hollow_knight/mines.webp",
    "/hollow_knight/white+palace.webp",
    "/hollow_knight/Paintmaster.webp"
  ];
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  useEffect(() => {
      let vid1=document.getElementById("background-video");
      let headimg=document.querySelector(".headim");
      setTimeout(() => {
          vid1.play();
          vid1.classList.remove("inv");
          headimg.classList.add("inv");
      }, 3000);
      const interval = setInterval(() => {
        setFade(false);
        setTimeout(() => {
          setIndex((prev) => (prev + 1) % images.length);
          setFade(true);
        }, 300); 
      }, 5000);
      window.addEventListener("load", ()=>{
        window.scrollTo(0, 0);
      })
    return () => clearInterval(interval);
  }, []);
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const { user, logout } = useContext(AuthContext);
  return (
    <>
      <Helmet>
        <title>Hollow Knight</title>
      </Helmet>
      <div className="ouf">
          <Link to="/" className="li3">
              <img className="im3" src={TIE} alt="" />
          </Link>

          <div id="ops">
              {!user ? (
              <>
                  <Link to="/login" className="log">Login</Link>
                  <Link to="/signup" className="sig">Signup</Link>
              </>
              ) : (
              <>
                  <span style={{ color: "white", marginLeft: "10px" }}>
                  {user.email}
                  </span>

                  <button onClick={logout} style={{ marginLeft: "10px" }}>
                  Logout
                  </button>
              </>
              )}
          </div>
      </div>
      <div className="hollow">
        <div className="cont1">
          <video muted loop playsInline id="background-video" className="inv">
              <source src="/hollow_knight/Hollow Knight Website Header.mp4" type="video/mp4" />
              <source src="/hollow_knight/Hollow Knight Website Header.webm" type="video/webm" />
          </video>
          <img src={headimg} alt="Hollow Knight Header" className="headim"/>
          <img src={logo} alt="Hollow Knight Header" className="logomain"/>
        </div>
        <div className="cont2">
          <h1>Descend into the Dark</h1>
          <div className="slids">
            <img src={mine} alt="Mines" />
            <div>
              <h3>Brave the Depths of a Forgotten Kingdom</h3>
              <p>Beneath the fading town of Dirtmouth sleeps a vast, ancient kingdom. Many are drawn beneath the surface, searching for riches, or glory, or answers to old secrets.</p>
              <p>As the enigmatic Knight, you’ll traverse the depths, unravel its mysteries and conquer its evils.</p>
            </div>
          </div>
          <div className="slids">
            <div>
              <h3>Use Your Skills and Reflexes to Survive</h3>
              <p>Hollow Knight is a challenging 2D action-adventure. You’ll explore twisting caverns, battle tainted creatures and escape intricate traps, all to solve an ancient long-hidden mystery.</p>
              <ul>
                <li>Explore vast, interconnected worlds</li>
                <li>Encounter a bizarre collection of friends and foes</li>
                <li>Evolve with powerful new skills and abilities</li>
              </ul>
            </div>
            <img src={fknight} alt="False Knight" />
          </div>
          <div className="slids">
            <img src={lake} alt="Lake of Unn" />
            <div>
              <h3>Evocative Hand-Drawn Art</h3>
              <p>The world of Hollow Knight is brought to life in vivid, moody detail, its caverns alive with bizarre and terrifying creatures, each animated by hand in a traditional 2D style.</p>
              <p>Every new area you’ll discover is beautifully unique and strange, teeming with new creatures and characters to discover. The world of Hollow Knight is one worth exploring just to take in the sights and discover new wonders hidden off of the beaten path.</p>
            </div>
          </div>
        </div>
        <div className="cont3">
          <iframe src="https://youtube.com/embed/JuP47fRBsWg" muted></iframe>
        </div>
        <div className="cont4">
          <a href="https://store.steampowered.com/app/367520/Hollow_Knight/" target="_blank" rel="noopener noreferrer">
            <img src={steam} alt="" />
          </a>
          <a href="https://www.gog.com/game/hollow_knight" target="_blank" rel="noopener noreferrer">
            <img src={gog} alt="" />
          </a>
          <a href="https://www.humblebundle.com/store/hollow-knight" target="_blank" rel="noopener noreferrer">
            <img src={humble} alt="" />
          </a>
          <a href="https://www.nintendo.com/us/store/products/hollow-knight-silksong-switch/" id="swi" target="_blank" rel="noopener noreferrer">
            <img src={nswitch} alt=""/>
          </a>
          <a href="https://www.microsoft.com/en-us/p/hollow-knight-voidheart-edition/9mw9469v91lm" id="xbox" target="_blank" rel="noopener noreferrer">
            <img src={xbox} alt=""/>
          </a>
          <a href="https://store.playstation.com/en-us/product/UP1822-CUSA13632_00-HOLLOWKNIGHT18US" id="ps" target="_blank" rel="noopener noreferrer">
            <img src={ps4} alt=""/>
          </a>
        </div>
        <div className="cont5">
          <h3>Hollow Knight Expands with 4 Giant Free Content Packs</h3>
          <div className="packs">
            <div>
              <h4>Hidden Dreams</h4>
              <img src={dream} alt="" />
              <p>Mighty new foes emerge! New Boss fights. New Upgrades. New Music.</p>
            </div>
            <div>
              <h4>The Grimm Troupe</h4>
              <img src={grimm} alt="" />
              <p>Light the Nightmare Lantern. Summon the Troupe. New Major Quest. New Boss Fights. New Charms. New Enemies. New Friends.</p>
            </div>
            <div>
              <h4>Lifeblood</h4>
              <img src={lifeblood} alt="" />
              <p>A Kingdom Upgraded! New Boss. Upgraded Bosses. Tweaks and Refinements across the whole game.</p>
            </div>
            <div>
              <h4>Godmaster</h4>
              <img src={godmaster} alt="" />
              <p>Take your place amongst the Gods. New Characters and Quest. New Boss Fights. Epic New Music!</p>
            </div>
          </div>
        </div>
        <div className="cont6">
          <div>
            <h1>A Haunting, Orchestral Score</h1>
            <p>Composed and produced by Christopher Larkin, Hollow Knight’s epic score is woven throughout the game, echoing the sadness of a majestic civilisation brought to ruin.</p>
            <a href="https://christopherlarkin.bandcamp.com/album/hollow-knight-original-soundtrack" target="_blank">
              Purchase the Official Soundtrack
            </a>
          </div>
          <img src={album} alt="Official Soundtrack" />
        </div>
        <div className="cont7">
          <div><FontAwesomeIcon icon={faChevronLeft} onClick={() => {
              setFade(false);
              setTimeout(() => {
                setIndex((prev) => (prev - 1) % images.length);
                setFade(true);
              }, 300); 
            }
          }/></div>
          <img src={images[index]} alt="" style={{
            opacity: fade ? 1 : 0,
            transition: "opacity 0.3s ease-in-out",
            cursor: "grab"
          }}/>
          <div><FontAwesomeIcon icon={faChevronRight} onClick={() => {
              setFade(false);
              setTimeout(() => {
                setIndex((prev) => (prev + 1) % images.length);
                setFade(true);
              }, 300); 
            }
          } /></div>
        </div>
        <div className="cont8">
          <h1>visit our Friends</h1>
          <div className="sous">
            <div>
              <img src={fan} alt="" />
              <p>Plush Grubs! Plush Knights! Rad Tees and so much more!</p>
              <a href="https://www.fangamer.com/collections/hollow-knight" target="_blank" rel="noopener noreferrer">
                BROWSE FANGAMER.COM
              </a>
            </div>
            <div>
              <img src={yetee} alt="" />
              <p>Classy Tees! Stylish Pins! The coolest, friendliest yetee we know!</p>
              <a href="https://theyetee.com/collections/hollow-knight" target="_blank" rel="noopener noreferrer">
                BROWSE THEYETEE.COM
              </a>
            </div>
            <div>
              <img src={ghost} alt="" />
              <p>Limited Vinyl Releases!</p>
              <a href="https://ghost-ramp.myshopify.com/collections/videogames" target="_blank" rel="noopener noreferrer">
                BROWSE GHOST-RAMP.COM
              </a>
            </div>
          </div>
        </div>
        <div className="cont9">
          <h1>Descend into the Dark</h1>
          <div className="slids1">
            <div className="rates">
              <h2>Praise for Hollow Knight</h2>
              <div>
                <p>“It's a deep dive into a dark place, and a brilliantly rich experience.”</p>
                <ul>
                  <li>9/10 Game Informer</li>
                </ul>
                <p>“Truly a masterpiece of gaming if there ever was one, and certainly art worthy of being in a museum.”</p>
                <ul>
                  <li>10/10 Destructoid</li>
                </ul>
                <p>“Best Platformer 2017 - The joy of Hollow Knight is the joy of discovery, always hard-earned, never handed to you.”</p>
                <ul>
                  <li>92/100 PC Gamer</li>
                </ul>
              </div>
            </div>
            <img src={rates} alt="rates" />
          </div>
        </div>
        <div className="cont10">
          <div className="slids">
            <img src={pkit} alt="pkit" />
            <div>
              <h4>If you'd like to write about Hollow Knight, we've a Press Kit full of videos, facts and images.</h4>
              <p>For any additional press enquiries, please contact: press (at) teamcherry.com.au</p>
              <a href="https://drive.google.com/drive/folders/1SPCRaalJJepKYOQ4fdxZEzqNukJiUQCo" target="_blank" rel="noopener noreferrer">
                VISIT THE PRESS KIT
              </a>
            </div>
          </div>
          <img src={esrb} alt="" />
        </div>
      </div>
      
    </>
  );
}

export default Main;