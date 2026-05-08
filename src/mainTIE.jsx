import { Helmet } from "react-helmet-async";
import all from "/TIE/all.png"
import cuphead from "/TIE/cuphead.webp"
import inside from "/TIE/inside.jpg"
import minit from "/TIE/minit.jpg"
import TIE from "/TIE/TIE.png"
import mdhr from "/TIE/mdhr.png"
import Team_Cherry from "/TIE/Team_Cherryl.webp"
import hk1 from "/TIE/hk1.jpg"
import hk2 from "/TIE/hk2.webp"
import pd from "/TIE/Playdead.png"
import mn from "/TIE/minit.webp"
import TIE2 from "/TIE/TIE2.png"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import "./mainTIE.css"
import { Link } from "react-router-dom";
import { useEffect } from "react";
// Import Swiper styles
import 'swiper/css';
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
function main() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  useEffect(()=>{
    gsap.to(".im3", {
      scrollTrigger: {
        trigger: "header",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
      scale: 0.4,
      x: -600,
      y: -120,
    });
    gsap.to("#ops", {
      scrollTrigger: {
        trigger: "header",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
      opacity:1,
    });
  }, []);
  const { user, logout } = useContext(AuthContext);
  return(
    <>
      <div className="maint">
        <Helmet>
          <title>The Indie Explorer</title>
        </Helmet>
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
        <header>
          <Swiper
            className="swiper"
            modules={[Autoplay]}
            autoplay={{ delay: 3000 }}
            slidesPerView={1}
            loop={true}
          >
            <SwiperSlide className="swipe"><img src={cuphead} alt=""/></SwiperSlide>
            <SwiperSlide className="swipe"><img className="hk" src={hk1} alt="" /><img className="hk1" src={hk2} alt="" /></SwiperSlide>
            <SwiperSlide className="swipe"><img className="im2" src={minit} alt="" /></SwiperSlide>
            <SwiperSlide className="swipe"><img className="im2" src={inside} alt="" /></SwiperSlide>
          </Swiper>

        </header>
        <section>
            <div id="sec">
              <div className="wel">
                <h2>
                  Welcome To The Indie Explorer! <br />
                  Discover the Unknown. Play the Unseen.
                </h2>
                <span id="goto" onClick={
                  () => {
                    gsap.to(window, {
                      duration: 1,
                      scrollTo: ".games",
                      ease: "power2.inOut",
                    });
                  }
                }>
                  Explore The Games
                </span>
              </div>
              <div className="games">
                <div className="left">
                  <div className="hkw">
                    <img src={inside} alt="" />
                    <div>
                      <Link to="/inside">
                        <h2>INSIDE</h2>
                        <p>
                          A dark, atmospheric puzzle-platformer by Playdead.
                          You control a boy navigating a dystopian world filled with experiments and mind control. <br />
                          Known for: <br />
                        </p>
                        <ul>
                          <li>minimal storytelling (no dialogue)</li>
                          <li>eerie visuals and sound design</li>
                          <li>deep, symbolic ending</li>
                        </ul>
                      </Link>
                    </div>
                  </div>
                  <div className="hkw">
                    <img src={cuphead} alt="" />
                    <div>
                      <Link to="/cuphead">
                        <h2>Cuphead</h2>
                        <p>
                          A fast-paced run-and-gun platformer inspired by 1930s cartoons.
                          You play as Cuphead (or Mugman), fighting intense boss battles after making a deal with the Devil.<br />
                          Known for:<br />
                        </p>
                        <ul>
                          <li>hand-drawn animation</li>
                          <li>jazz soundtrack</li>
                          <li>very high difficulty</li>
                        </ul>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="right">
                  <div className="hkw">
                    <img className="hk2" src={hk1} alt="" /><img className="hk3" src={hk2} alt="" />
                    <div>
                      <Link to="/hollow-knight">
                        <h2>Hollow Knight</h2>
                        <p>
                          A challenging Metroidvania set in a ruined underground kingdom.
                          You explore, fight, and uncover lore as a silent knight. <br />
                          Known for: <br />
                        </p>
                        <ul>
                          <li>tight combat and exploration</li>
                          <li>beautiful hand-drawn world</li>
                          <li>deep lore and emotional atmosphere</li>
                        </ul>
                      </Link>
                    </div>
                  </div>
                  <div className="hkw">
                    <img src={minit} alt="" />
                    <div>
                      <Link to="/minit">
                        <h2>Minit</h2>
                        <p>
                          A unique adventure game where you only have 60 seconds to live each run.
                          You explore, solve puzzles, and progress bit by bit before time resets. <br />
                          Known for: <br />
                        </p>
                        <ul>
                          <li>black & white pixel art</li>
                          <li>time-loop mechanic</li>
                          <li>short, clever gameplay loops</li>
                        </ul>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div id="stud">
                <h2 style={{ color: 'white' }}>Developer Spotlight</h2>
                <p style={{fontWeight:"lighter",  fontFamily:"Arial, Helvetica, sans-serif"}}>A little line about what’s being said and who’s saying it.</p>
                <Swiper
                  className="swiper2"
                  slidesPerView={2}
                  loop={true}
                  modules={[Autoplay]}
                  spaceBetween={30}
                  autoplay={{ delay: 3000 }}
                >
                  <SwiperSlide className="swiper1">
                    <div className="sst">
                      <div className="ss1">
                        <div><img src={Team_Cherry} alt="" /></div>
                        <div>
                          <h2>Team Cherry</h2>
                          <h4>“Creators of Hollow Knight”</h4>
                        </div>
                      </div>
                      <p>Indie studio crafting deep worlds filled with mystery and challenge.</p>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide className="swiper1">
                      <div className="sst">
                        <div className="ss1">
                          <div><img src={mdhr} alt="" /></div>
                          <div>
                            <h2>Studio MDHR</h2>
                            <h4>“Creators of Cuphead”</h4>
                          </div>
                        </div>
                        <p>Your expectations will fly sky high. I felt like I was soaring.</p>
                      </div>
                  </SwiperSlide>
                  <SwiperSlide className="swiper1">
                      <div className="sst">
                        <div className="ss1">
                          <div><img src={pd} alt="" /></div>
                          <div>
                            <h2>Playdead</h2>
                            <h4>“Creators of INSIDE & LIMBO”</h4>
                          </div>
                        </div>
                        <p>
                          Masters of atmosphere and minimal storytelling.
                        </p>
                      </div>
                  </SwiperSlide>
                  <SwiperSlide className="swiper1">
                      <div className="sst">
                        <div className="ss1">
                          <div><img src={mn} alt="" /></div>
                          <div>
                            <h2>JW, Kitty, Jukio, and Dom</h2>
                            <h4>“Creators of Minit”</h4>
                          </div>
                        </div>
                        <p>
                          A collaborative indie team known for bold and creative ideas.
                        </p>
                      </div>
                  </SwiperSlide>
                </Swiper>
              </div>
            </div>
        </section>
        <footer>
          <div className="f1">
              <img src={TIE2} alt="" />
              <h3>Indie Explorer is a platform dedicated to discovering creative <br />
              indie games and the developers behind them.</h3>
          </div>
          <p>© 2026 Indie Explorer — Front-End Academic Project—Designed by Wajdi (GameDev Student)</p>
        </footer>
      </div>
    </>
  )
}

export default main;