import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./minit.css";
import "./App.css"
import { Helmet } from "react-helmet-async";
import TIE from "/TIE/TIE.png"
import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";

function Scene() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // === GLOBAL SETTINGS ===
    const BASE_WIDTH = 1920;
    const ratio = window.devicePixelRatio;
    let spritesList = [];

    function createResponsiveSprite(
      canvasId,
      imageSrc,
      frameWidth,
      frameHeight,
      frameCount,
      baseScale,
      stepSpeed
    ) {
      let canvas = document.getElementById(canvasId);
      if (!canvas) return;

      let ctx = canvas.getContext("2d");
      let image = new Image();
      image.src = imageSrc;

      let sprite = {
        canvas,
        ctx,
        image,
        frameWidth,
        frameHeight,
        frameCount,
        baseScale,
        stepSpeed,
        step: 0,
        width: 0,
        height: 0,
        scale: 1,
        playing: true,
        animationId: null,
      };

      image.onload = function () {
        resizeSprite(sprite);
        animateSprite(sprite);
      };

      spritesList.push(sprite);
      return sprite;
    }

    function resizeSprite(sprite) {
      let perc = window.innerWidth / BASE_WIDTH;
      sprite.scale = sprite.baseScale * perc;

      sprite.width = sprite.frameWidth * sprite.scale;
      sprite.height = sprite.frameHeight * sprite.scale;

      sprite.ctx.setTransform(1, 0, 0, 1, 0, 0);

      sprite.canvas.width = sprite.width * ratio;
      sprite.canvas.height = sprite.height * ratio;

      sprite.canvas.style.width = sprite.width + "px";
      sprite.canvas.style.height = sprite.height + "px";

      sprite.ctx.scale(ratio, ratio);
      sprite.ctx.imageSmoothingEnabled = false;
    }

    function animateSprite(sprite) {
      function loop() {
        sprite.ctx.clearRect(0, 0, sprite.width, sprite.height);
        if (sprite.animationId) {
            cancelAnimationFrame(sprite.animationId);
        }
        sprite.ctx.drawImage(
          sprite.image,
          0,
          sprite.frameHeight * Math.floor(sprite.step),
          sprite.frameWidth,
          sprite.frameHeight,
          0,
          0,
          sprite.width,
          sprite.height
        );

        if (sprite.playing) {
          sprite.step += sprite.stepSpeed;
          if (sprite.step >= sprite.frameCount) sprite.step = 0;
        }

        sprite.animationId = requestAnimationFrame(loop);
      }

      loop();
    }

    // resize listener
    const handleResize = () => {
      spritesList.forEach(resizeSprite);
    };
    window.addEventListener("resize", handleResize);

    // === INIT SPRITES ===
    createResponsiveSprite("fire", "/minit/images/fire.png", 16, 32, 5, 4, 0.1);
    createResponsiveSprite("grass1", "/minit/images/grass.png", 16, 16, 3, 4, 0.02);
    createResponsiveSprite("grass2", "/minit/images/grass2.png", 16, 16, 3, 4, 0.02);
    createResponsiveSprite("grass3", "/minit/images/grass2.png", 16, 16, 3, 4, 0.02);
    createResponsiveSprite("grass4", "/minit/images/grass.png", 16, 16, 3, 4, 0.02);
    createResponsiveSprite("grass5", "/minit/images/grass2.png", 16, 16, 3, 4, 0.02);
    createResponsiveSprite("crab1", "/minit/images/crab.png", 16, 16, 2, 4, 0.07);
    createResponsiveSprite("crab2", "/minit/images/crab.png", 16, 16, 2, 4, 0.07);
    createResponsiveSprite("crab3", "/minit/images/crab.png", 16, 16, 2, 4, 0.07);
    createResponsiveSprite("race", "/minit/images/race.png", 32, 32, 3, 4, 0.07);
    let dog = createResponsiveSprite(
        "dog",
        "/minit/images/dog.png",
        16,
        16,
        3,
        4,
        0.05
    );

    let player = createResponsiveSprite(
      "player",
      "/minit/images/pl_idle.png",
      16,
      16,
      1,
      4,
      0.05
    );

    createResponsiveSprite(
      "player1",
      "/minit/images/pl_idle.png",
      16,
      16,
      1,
      4,
      0.05
    );

    let player3 = createResponsiveSprite(
      "player3",
      "/minit/images/pl_walk.png",
      16,
      16,
      3,
      4,
      0.05
    );
    
    for (let i = 1; i < 24; i=i+2) {
      createResponsiveSprite("ocean"+i, "/minit/images/waves.png", 16, 16, 10, 4, 0.07);
      console.log(i);
      
    }
    setTimeout(() => {
      for (let i = 2; i < 24; i=i+2) {
        createResponsiveSprite("ocean"+i, "/minit/images/waves.png", 16, 16, 10, 4, 0.07);
      }
    },1000)

    for (let i = 1; i < 14; i=i+2) {
      createResponsiveSprite("ocean1-"+i, "/minit/images/waves.png", 16, 16, 10, 4, 0.07);
      console.log(i);
      
    }
    setTimeout(() => {
      for (let i = 2; i < 14; i=i+2) {
        createResponsiveSprite("ocean1-"+i, "/minit/images/waves.png", 16, 16, 10, 4, 0.07);
      }
    },1000)

    for (let i = 1; i < 10; i=i+2) {
      createResponsiveSprite("ocean2-"+i, "/minit/images/waves.png", 16, 16, 10, 4, 0.07);
      console.log(i);
      
    }
    setTimeout(() => {
      for (let i = 2; i < 10; i=i+2) {
        createResponsiveSprite("ocean2-"+i, "/minit/images/waves.png", 16, 16, 10, 4, 0.07);
      }
    },1000)
    // === GSAP ===

    ScrollTrigger.create({
      trigger: "body",
      start: "10% 20%",
      end: "90% 20%",
      onEnter: () => {
        document.getElementById("cont")?.classList.add("visible");
        document.getElementById("cont")?.classList.remove("invisible");
      },
      onLeave: () => {
        document.getElementById("cont")?.classList.add("invisible");
        document.getElementById("cont")?.classList.remove("visible");
      },
      onEnterBack: () => {
        document.getElementById("cont")?.classList.add("visible");
        document.getElementById("cont")?.classList.remove("invisible");
      },
      onLeaveBack: () => {
        document.getElementById("cont")?.classList.add("invisible");
        document.getElementById("cont")?.classList.remove("visible");
      },
    });

    ScrollTrigger.create({
      trigger: ".house",
      start: "53% 20%",
      end: "137% 20%",
      onEnter: () => {
        player.image.src = "/minit/images/pl_walk.png";
        player.frameCount = 4;
      },
      onLeave: () => {
        player.image.src = "/minit/images/pl_idle.png";
        player.frameCount = 1;
      },
      onEnterBack: () => {
        player.image.src = "/minit/images/pl_walk.png";
        player.frameCount = 4;
      },
      onLeaveBack: () => {
        player.image.src = "/minit/images/pl_idle.png";
        player.frameCount = 1;
      },
    });

    ScrollTrigger.create({
      trigger: ".shore",
      start: "40% 20%",
      end: "355% 20%",
      pin:".boat",
      onEnter: () => {
        document.getElementById("player").classList.add("invis")
        document.getElementById("player1").classList.add("vis")
        document.getElementById("player").classList.remove("vis")
        document.getElementById("player3").classList.add("invis")
        document.getElementById("player3").classList.remove("vis")
        document.getElementById("player1").classList.remove("invis")
        document.getElementById("boat").classList.add("anim")
      },
      onLeave: () => {
        document.getElementById("player").classList.add("invis")
        document.getElementById("player1").classList.remove("vis")
        document.getElementById("player3").classList.remove("invis")
        document.getElementById("player3").classList.add("vis")
        document.getElementById("player").classList.remove("vis")
        document.getElementById("player1").classList.add("invis")
        document.getElementById("boat").classList.remove("anim")
      },
      onEnterBack: () => {
        document.getElementById("player").classList.add("invis")
        document.getElementById("player1").classList.add("vis")
        document.getElementById("player3").classList.add("invis")
        document.getElementById("player3").classList.remove("vis")
        document.getElementById("player").classList.remove("vis")
        document.getElementById("player1").classList.remove("invis")
        document.getElementById("boat").classList.add("anim")
      },
      onLeaveBack: () => {
        document.getElementById("player").classList.remove("invis")
        document.getElementById("player1").classList.remove("vis")
        document.getElementById("player3").classList.remove("invis")
        document.getElementById("player3").classList.add("vis")
        document.getElementById("player").classList.add("vis")
        document.getElementById("player1").classList.add("invis")
        document.getElementById("boat").classList.remove("anim")
      },
    });
    //
    ScrollTrigger.create({
      trigger: "body",
      start: "21.5% 100%",
      end: "90% 100%",
      pin: "#player",
      onEnter: () => {
        player.image.src = "/minit/images/pl_walk.png";
        player.frameCount = 4;
      },
      onLeave: () => {
        player.image.src = "/minit/images/pl_idle.png";
        player.frameCount = 1;
      },
      onEnterBack: () => {
        player.image.src = "/minit/images/pl_walk.png";
        player.frameCount = 4;
      },
      onLeaveBack: () => {
        player.image.src = "/minit/images/pl_idle.png";
        player.frameCount = 1;
      },
    });
    ScrollTrigger.create({
      trigger: "#ocean-text",
      start: "0% 90%",
      end: "70% 20%",
      pin: "#player",
      onEnter: () => {
        document.getElementById("sholder").classList.add("anim")
      },
      onLeave: () => {
        document.getElementById("sholder").classList.remove("anim")
      },
      onEnterBack: () => {
        document.getElementById("sholder").classList.add("anim")
      },
      onLeaveBack: () => {
        document.getElementById("sholder").classList.remove("anim")
      },
    });

    ScrollTrigger.create({
      trigger: "#island",
      start: "53% 50%",
      end: "87% 60%",
      pin: "#player3",
      onEnter: () => {
        player3.image.src = "/minit/images/pl_walk.png";
        player3.frameCount = 4;
      },
      onLeave: () => {
        player3.image.src = "/minit/images/pl_idle.png";
        player3.frameCount = 1;
      },
      onEnterBack: () => {
        player3.image.src = "/minit/images/pl_walk.png";
        player3.frameCount = 4;
      },
      onLeaveBack: () => {
        player3.image.src = "/minit/images/pl_idle.png";
        player3.frameCount = 1;
      },
    });
    function randomizeOcean() {
      for (let i = 1; i <= 24; i++) {
        const el = document.getElementById(`ocean${i}`);
        if (!el) continue;

        const left = Math.random() * 90 +10;   // 0% → 90%
        const top = Math.random() * 90 -25; // -20% → 40% (some above screen)

        el.style.position = "absolute";
        el.style.left = left + "%";
        el.style.top = top + "%";
      }
    }
    randomizeOcean()
    function randomizeOcean1() {
      for (let i = 1; i <= 14; i++) {
        const el = document.getElementById(`ocean1-${i}`);
        if (!el) continue;

        const left = Math.random() * 90 ;   // 0% → 90%
        const top = Math.random() * 90 -25; // -20% → 40% (some above screen)

        el.style.position = "absolute";
        el.style.left = left + "%";
        el.style.top = top + "%";
      }
    }
    randomizeOcean1()
    function randomizeOcean2() {
      for (let i = 1; i <= 10; i++) {
        const el = document.getElementById(`ocean2-${i}`);
        if (!el) continue;
        console.log();
        
        const left = Math.random() * 90 ;   // 0% → 90%
        const top = Math.random() * 90 ; // -20% → 40% (some above screen)

        el.style.position = "absolute";
        el.style.left = left + "%";
        el.style.top = top + "%";
      }
    }
    randomizeOcean2()
    // === CLEANUP (IMPORTANT) ===
    return () => {
      window.removeEventListener("resize", handleResize);

      spritesList.forEach((sprite) => {
        if (sprite.animationId) cancelAnimationFrame(sprite.animationId);
      });

      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);
    const { user, logout } = useContext(AuthContext);

  return (
    <>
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
      <Helmet>
        <title>MiniT</title>
      </Helmet>
      <div className="minit">
        <div className="cont invisible" id="cont">
          <div className="house">
            <canvas id="dog" className="dog"></canvas>
            <canvas id="fire" className="fire"></canvas>
            <canvas id="player"></canvas>
            <canvas id="waterfall"></canvas>
            <canvas id="grass1"></canvas>
            <canvas id="grass2"></canvas>
            <canvas id="grass3"></canvas>
          </div>

          <div className="shore">
            <canvas id="grass4"></canvas>
            <canvas id="grass5"></canvas>
            <canvas id="swish"></canvas>
            <canvas id="waterfall2"></canvas>
            <canvas id="waterfall3"></canvas>
            <canvas id="crab1"></canvas>
            <canvas id="crab2"></canvas>
            <canvas id="lbeach"></canvas>
            <canvas id="ledge"></canvas>
            <canvas id="redge"></canvas>
            <canvas id="rbeach"></canvas>
            <div className="boat" id="boat">
              <canvas id="player1" className="invis"></canvas>
            </div>
          </div>

          <div id="ocean">
            <canvas id="ocean1"></canvas>
            <canvas id="ocean2"></canvas>
            <canvas id="ocean3"></canvas>
            <canvas id="ocean4"></canvas>
            <canvas id="ocean5"></canvas>
            <canvas id="ocean6"></canvas>
            <canvas id="ocean7"></canvas>
            <canvas id="ocean8"></canvas>
            <canvas id="ocean9"></canvas>
            <canvas id="ocean10"></canvas>
            <canvas id="ocean11"></canvas>
            <canvas id="ocean12"></canvas>
            <canvas id="ocean13"></canvas>
            <canvas id="ocean14"></canvas>
            <canvas id="ocean15"></canvas>
            <canvas id="ocean16"></canvas>
            <canvas id="ocean17"></canvas>
            <canvas id="ocean18"></canvas>
            <canvas id="ocean19"></canvas>
            <canvas id="ocean20"></canvas>
            <canvas id="ocean21"></canvas>
            <canvas id="ocean22"></canvas>
            <canvas id="ocean23"></canvas>
            <canvas id="ocean24"></canvas>
          </div>
          <div id="ocean-text">
            <canvas id="ocean1-1"></canvas>
            <canvas id="ocean1-2"></canvas>
            <canvas id="ocean1-3"></canvas>
            <canvas id="ocean1-4"></canvas>
            <canvas id="ocean1-5"></canvas>
            <canvas id="ocean1-6"></canvas>
            <canvas id="ocean1-7"></canvas>
            <canvas id="ocean1-8"></canvas>
            <canvas id="ocean1-9"></canvas>
            <canvas id="ocean1-10"></canvas>
            <canvas id="ocean1-11"></canvas>
            <canvas id="ocean1-12"></canvas>
            <canvas id="ocean1-13"></canvas>
            <canvas id="ocean1-14"></canvas>
            <div id="sholder">
              <span className="spans">Minit is a peculiar little adventure played sixty</span>
              <span className="spans">seconds at a time. Journey outside the comfort of</span>
              <span className="spans">your home to help unusual folk, uncover countless</span>
              <span className="spans">secrets and overcome dangerous foes, all in hopes</span>
              <span className="spans">of lifting a rather unfortunate curse that</span>
              <span className="spans">ends each day after just one minute.</span>
            </div>
          </div>
          <div id="ocean-last">
            <canvas id="ocean2-1"></canvas>
            <canvas id="ocean2-2"></canvas>
            <canvas id="ocean2-3"></canvas>
            <canvas id="ocean2-4"></canvas>
            <canvas id="ocean2-5"></canvas>
            <canvas id="ocean2-6"></canvas>
            <canvas id="ocean2-7"></canvas>
            <canvas id="ocean2-8"></canvas>
            <canvas id="ocean2-9"></canvas>
            <canvas id="ocean2-10"></canvas>
          </div>
          <div id="island">
            <canvas id="crab3"></canvas>
            <canvas id="race"></canvas>
            <div id="rb1"></div>
            <div id="rb2"></div>
            <div id="rtb1"></div>
            <div id="rtb2"></div>
            <div id="rtb3"></div>
            <div id="rbb1"></div>
              <canvas id="player3" className="invis"></canvas>
          </div>
        </div>
      </div>
    </>
  );
}
export default Scene;