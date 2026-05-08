import { Helmet } from "react-helmet-async";
import { useState, useEffect } from "react";
import "./cuphead.css";
import logo from "/cuphead/logo.png";
import ddwtd from "/cuphead/ddwtd-logo.png";
import brothers from "/cuphead/cuphead-mumgn-bothers.png";
import dlc from "/cuphead/dlc-logo.png";
import trio from "/cuphead/cuphead-mugman-mschalice-trio.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import xbox from "/cuphead/xbox.png";
import nswitch from "/cuphead/switch.png";
import ps4 from "/cuphead/ps4.png";
import steam from "/cuphead/steam.png";
import gog from "/cuphead/gog.png";
import happy from "/cuphead/cuphead_jump.gif";
import tga from "/cuphead/tga.png";
import bafta from "/cuphead/bafta.png";
import gdca from "/cuphead/gdca.png";
import sxsw from "/cuphead/sxsw.png";
import steamaw from "/cuphead/steamaw.png";
import webby from "/cuphead/webby.png";
import annie from "/cuphead/annie.png";
import awards from "/cuphead/awards.png";
import dice from "/cuphead/dice.png";
import TIE from "/TIE/TIE.png"
import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
function main() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
    useEffect(() => {
        const pop1 = document.getElementById("bgpop1");
        const pop2 = document.getElementById("bgpop2");
        const bt1 = document.getElementById("bt1");
        const bt2 = document.getElementById("bt2");
        const closebt = document.getElementById("closebt");
        const closebt1 = document.getElementById("closebt1");
        bt1.addEventListener("click", () => {
            pop1.classList.remove("invisible");
            pop1.classList.add("visible");
            document.body.style.overflow = 'hidden';
        });
        bt2.addEventListener("click", () => {
            pop2.classList.remove("invisible");
            pop2.classList.add("visible");
            document.body.style.overflow = 'hidden';
        });
        closebt.addEventListener("click", () => {
            pop1.classList.remove("visible");
            pop1.classList.add("invisible");
            document.body.style.overflow = 'scroll';
        });
        closebt1.addEventListener("click", () => {
            pop2.classList.remove("visible");
            pop2.classList.add("invisible");
            document.body.style.overflow = 'scroll';
        });
    }, []);
    const { user, logout } = useContext(AuthContext);
    return (
        <>
            <div className="biv">
                <div className="bar">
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
                <Helmet>
                    <title>cuphead</title>
                </Helmet>
                <div className="cuphead">
                    <div className="invisible" id="bgpop1">
                        <span className="closebt" id="closebt">
                            <span>CLOSE</span><FontAwesomeIcon className="xmark" icon={faXmark} />
                        </span>
                        <div id="pop1">
                            <img src={ddwtd} alt="" className="ddwtd"/>
                            <div className="plat1">
                                CHOOSE YOUR PLATFORM
                            </div>
                            <div className="forms">
                                <a className="" target="_blank" href="https://www.nintendo.com/games/detail/cuphead-switch"><img src={nswitch} alt="Nintendo Switch" /></a>
                                <a className="" target="_blank" href="https://www.microsoft.com/en-us/store/p/cuphead/9njrx71m5x9p"><img src={xbox} alt="Xbox" /></a>
                                <a className="" target="_blank" href="https://store.playstation.com/concept/10001369"><img src={ps4} alt="PlayStation 4" /></a>
                                <a className="steam" target="_blank" href="http://store.steampowered.com/app/268910/Cuphead/"><img src={steam} alt="Steam" /></a>
                                <a className="gog" target="_blank" href="https://www.gog.com/game/cuphead"><img src={gog} alt="GOG" /></a>
                            </div>
                        </div>
                    </div>
                    <div className="invisible" id="bgpop2">
                        <span className="closebt" id="closebt1">
                            <span>CLOSE</span><FontAwesomeIcon className="xmark" icon={faXmark} />
                        </span>
                        <div id="pop2">
                            <img src={dlc} alt="" className="ddwtd"/>
                            <div className="plat1">
                                CHOOSE YOUR PLATFORM
                            </div>
                            <div className="forms">
                                <a className="" href="https://www.xbox.com/games/store/cuphead-the-delicious-last-course/9pn2schcv9q0"><img src={nswitch} alt="Nintendo Switch" /></a>
                                <a className="" href="https://www.nintendo.com/store/products/cuphead-the-delicious-last-course-switch/"><img src={xbox} alt="Xbox" /></a>
                                <a className="" href="https://store.playstation.com/en-us/product/UP8062-CUSA20499_00-CUPHEADDLC000000"><img src={ps4} alt="PlayStation 4" /></a>
                                <a className="steam" href="https://store.steampowered.com/app/1117850/Cuphead__The_Delicious_Last_Course/"><img src={steam} alt="Steam" /></a>
                                <a className="gog" href="https://www.gog.com/en/game/cuphead_the_delicious_last_course"><img src={gog} alt="GOG" /></a>
                            </div>
                        </div>
                    </div>
                    <div className="cont1">
                        <div className="head">
                            <img src={logo} alt="Cuphead Logo" />
                        </div>
                        <div className="body">
                            <div className="maing">
                                <div className="gap1">
                                    <div>
                                        <img src={ddwtd} alt="DDWTD Logo" />
                                        <img src={brothers} alt="brothers" />
                                    </div>
                                    <span id="bt1">BUY NOW</span>
                                </div>
                            </div>
                            <div className="dlc">
                                <div className="gap1">
                                    <div>
                                        <img src={dlc} alt="DLC Logo" />
                                        <img src={trio} alt="Trio Logo" />
                                    </div>
                                    <span id="bt2">BUY NOW</span>
                                </div>
                            </div>
                        </div>
                        <div className="foot">
                            <div>Available On:</div>
                            <div className="flex">
                                <img src={nswitch} alt="Nintendo Switch" />
                                <img src={xbox} alt="Xbox" />               
                                <img src={ps4} alt="PlayStation 4" />       
                                <img src={steam} alt="Steam" />             
                                <img src={gog} alt="GOG" />                 
                            </div>
                        </div>
                    </div>
                    <div className="cont2">
                        <iframe src="https://www.youtube.com/embed/zEE0CvlSNZc"></iframe>
                    </div>
                    <div className="cont3">
                        <img src={trio} alt="" />
                        <div>
                            <h2>It’s here…<br />The Delicious Last Course!</h2>
                            <p>
                                It’s surreal to be able to say this, but the time is here at last… <strong>The Delicious Last Course</strong> expansion is available now on all platforms! We cannot wait for the wonderful Cuphead community to set sail for this new adventure, experience the story of brand new playable character Ms. Chalice, and take on some of the biggest and wildest boss battles we’ve ever created! As of right this moment, you can tuck in to this second helping of Cuphead action on <span> </span>
                                <a className="" href="https://www.xbox.com/games/store/cuphead-the-delicious-last-course/9pn2schcv9q0">Xbox One</a>,<span> </span>
                                <a className="" href="https://www.nintendo.com/store/products/cuphead-the-delicious-last-course-switch/">Nintendo Switch</a>,<span> </span>
                                <a className="" href="https://store.playstation.com/en-us/product/UP8062-CUSA20499_00-CUPHEADDLC000000">PlayStation 4</a>,<span> </span>
                                <a className="steam" href="https://store.steampowered.com/app/1117850/Cuphead__The_Delicious_Last_Course/">Steam</a> and
                                <span> </span><a className="gog" href="https://www.gog.com/en/game/cuphead_the_delicious_last_course">GOG</a>.
                            </p>
                            <img src={happy} alt="" />
                        </div>
                    </div>
                    <div className="cont4">
                        <div className="sou1">
                            <h2>The all-cartoon Magical Wondergame!</h2>
                            <div className="ss1">
                                <div>
                                    <iframe src="https://www.youtube.com/embed/KAriv93tzI0"></iframe>
                                </div>
                                <p>Cuphead is a classic run and gun action game heavily focused on boss battles. Inspired by cartoons of the 1930s, the visuals and audio are painstakingly created with the same techniques of the era: traditional hand drawn cel animation, watercolor backgrounds, and original jazz recordings.
                                <br /><br />
                                Play as Cuphead or Mugman (in single player or local co-op) as you traverse strange worlds, acquire new weapons, learn powerful super moves, and discover hidden secrets while you try to pay your debt back to the devil!</p>
                            </div>
                        </div>
                        <div className="sou2">
                            <div className="sline"></div>
                            <img src={awards} alt="" />
                            <div className="sline"></div>
                        </div>
                        <div className="sou3">
                            <p className="left">
                                OUTSTANDING<br />
                                ACHIEVEMENT FOR<br />
                                <strong>CHARACTER ANIMATION</strong><br />
                                <strong>IN A VIDEO GAME</strong>
                            </p>
                            <img src={annie} alt="" />
                            <p className="right">
                                SPECIAL<br />
                                ACHIEVEMENT IN<br />
                                <strong>ANIMATION</strong>
                            </p>
                        </div>
                        <div className="line"></div>
                        <div className="sou4">
                            <div className="left">
                                <p>
                                    BEST ART DIRECTION
                                    <br /><br />
                                    BEST DEBUT GAME
                                    <br /><br />
                                    BEST INDEPENDENT GAME
                                </p>
                                <img src={tga} alt="" />
                            </div> 
                            <div className="verli"></div>
                            <div className="right">
                                <img src={bafta} alt="" />
                                <p>
                                    EXCELLENCE IN ART
                                    <br /><br />
                                    EXCELLENCE IN ANIMATION
                                </p>
                            </div>
                        </div>
                        <div className="line"></div>
                        <div className="sou5">
                            <img src={dice} alt="" />
                            <p>
                                OUTSTANDING <br />
                                ACHIEVEMENT IN <br />
                                <strong>ART DIRECTION</strong>
                            </p>
                            <p>
                                OUTSTANDING <br />
                                ACHIEVEMENT IN <br />
                                <strong>ART DIRECTION</strong>
                            </p>
                            <p>
                                OUTSTANDING <br />
                                ACHIEVEMENT IN <br />
                                <strong>ORIGINAL MUSIC</strong>
                            </p>
                        </div>
                        <div className="line"></div>
                        <div className="sou6">
                            <div className="left">
                                <p>
                                    BEST DEBUT
                                    <br /><br />
                                    BEST VISUAL ART
                                </p>
                                <img src={gdca} alt="" />
                            </div> 
                            <div className="verli"></div>
                            <div className="right">
                                <img src={sxsw} alt="" />
                                <p>
                                    EXCELLENCE IN ART
                                    <br /><br />
                                    EXCELLENCE IN ANIMATION
                                </p>
                            </div>
                        </div>
                        <div className="line"></div>
                        <div className="sou7">
                            <div className="left">
                                <p>
                                    EVEN BETTER <br />
                                    THAN I EXPECTED
                                    <br /><br />
                                    BEST SOUNDTRACK
                                </p>
                                <img src={steamaw} alt="" />
                            </div> 
                            <div className="verli"></div>
                            <div className="right">
                                <img src={webby} alt="" />
                                <p>
                                    BEST ART DIRECTION
                                    <br /><br />
                                    PEOPLE'S CHOICE
                                    BEST VISUAL DESIGN
                                    BEST ART DIRECTION
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
export default main;