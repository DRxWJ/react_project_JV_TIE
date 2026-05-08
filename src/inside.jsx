import { Helmet } from "react-helmet-async";
import { useEffect } from "react";
import { useState } from "react";
import "./inside.css";
import Trailer from "./components/inside/trailer.jsx";
import logo from "/inside/logo.png"
import steam from "/inside/steam.webp"
import epic from "/inside/epic.png"
import ps from "/inside/ps4.webp"
import ios from "/inside/ios.png"
import xbox from "/inside/xbox.png"
import nintendo from "/inside/nintendo.png"
import bit from "/inside/8bit.png"
import im1 from "/inside/im1.jpg"
import im2 from "/inside/im2.jpg"
import im3 from "/inside/im3.jpg"
import im4 from "/inside/im4.jpg"
import im5 from "/inside/im5.jpg"
import im6 from "/inside/im6.jpg"
import im7 from "/inside/im7.jpg"
import im8 from "/inside/im8.jpg"
import gif1 from "/inside/gif1.gif"
import gif2 from "/inside/gif2.gif"
import gif3 from "/inside/gif3.gif"
import gif4 from "/inside/gif4.gif"
import gif5 from "/inside/gif5.gif"
import gif6 from "/inside/gif6.gif"
import gif7 from "/inside/gif7.gif"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import TIE from "/TIE/TIE.png"
import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
function Main() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);
    const images = [im1, im2, im3, im4, im5, im6, im7, im8];

    const [current, setCurrent] = useState(0);
    const [isOpen, setIsOpen] = useState(false);

    const openImage = (index) => {
        setCurrent(index);
        setIsOpen(true);
        document.body.style.overflow = "hidden";
    };

    const closeImage = () => {
        setIsOpen(false);
        document.body.style.overflow = "scroll";
    };

    const next = () => {
        setCurrent((prev) => (prev + 1) % images.length);
    };

    const prev = () => {
        setCurrent((prev) => (prev - 1 + images.length) % images.length);
    };
    const { user, logout } = useContext(AuthContext);
    return (
        <>
            {isOpen && (
                <div className="popim vis">
                    <h2><span id="count">{current+1}</span>/8</h2>

                    <div id="close" onClick={closeImage}>
                        <FontAwesomeIcon icon={faXmark} />
                    </div>

                    <div onClick={prev} >
                        <FontAwesomeIcon icon={faArrowLeft} id="left" />
                    </div>

                    <img src={images[current]} alt="" />

                    <div onClick={next} id="right">
                        <FontAwesomeIcon icon={faArrowRight} />
                    </div>
                </div>
            )}
            <div className="bov">
                <div className="inside">
                    <Helmet>
                        <title>Inside</title>
                    </Helmet>
                    <img src={logo} alt="" className="logo"/>
                    <div className="cont1">
                        <h2>Buy INSIDE:</h2>
                        <div className="li1">
                            <div><a href="" target="_blank"><img src={steam} alt="" /></a></div>
                            <div><a href="" target="_blank"><img src={epic} alt="" /></a></div>
                            <div><a href="http://" target="_blank"><img src={ps} alt="" /></a></div>
                        </div>
                        <div className="li1">
                            <div><a href="" target="_blank"><img src={ios} alt="" /></a></div>
                            <div><a href="" target="_blank"><img src={xbox} alt="" /></a></div>
                            <div><a href="" target="_blank"><img src={nintendo} alt="" /></a></div>
                        </div>
                    </div>
                    <div className="cont2">
                        <h2>Merchandise available from:</h2>
                        <a href="https://store.iam8bit.com/collections/playdead" target="_blank"><img src={bit} alt="" /></a>
                    </div>
                    <div className="sep"></div>
                    <div className="cont3">
                        <p>“MASTERPIECE! Inside is a 2D puzzle platformer that builds upon what made Limbo great, and in fact builds something greater.” - 10/10</p>
                        <a href="http://www.ign.com/articles/2016/06/28/inside-review?read" target="_blank">IGN</a>
                    </div>
                    <div className="cont3">
                        <p>“Inside expands on the concepts and scope of its predecessor in wildly creative ways, and it's so immaculately designed and constructed from top to bottom that it almost feels suitable for display in an art museum. This is one hell of a followup.” - 5/5</p>
                        <a href="http://www.giantbomb.com/reviews/inside-review/1900-747/" target="_blank">Giant Bomb</a>
                    </div>
                    <div className="cont3">
                        <p>“Gorgeous art and animations, devious puzzle design and a pitch-black sense of humor. A perfectly paced series of escalating "holy shit" moments.”</p>
                        <a href="http://kotaku.com/inside-the-limbo-crews-new-game-is-utterly-fantastic-1781818278" target="_blank">Kotaku</a>
                    </div>
                    <div className="sep"></div>
                    <Trailer x="https://www.youtube.com/embed/op4G1--kb-g" y="1" />
                    <Trailer x="https://www.youtube.com/embed/E0V2rPVQWfM" y="2" />
                    <Trailer x="https://www.youtube.com/embed/y0uDLEG8Xao" y="3" />
                    <div className="sep"></div>
                    <h2>Screenshots:</h2>
                    <div className="cont4">
                        {images.map((img, index) => (
                            <img
                                key={index}
                                src={img}
                                alt=""
                                onClick={() => openImage(index)}
                            />
                        ))}
                    </div>
                    <h2 className="h2">Gifs:</h2>
                    <div className="gif">
                        <img src={gif1} alt="" />
                        <img src={gif2} alt="" />
                        <img src={gif3} alt="" />
                        <img src={gif4} alt="" />
                        <img src={gif5} alt="" />
                        <img src={gif6} alt="" />
                        <img src={gif7} alt="" />
                    </div>
                </div>
            </div>
        </>
        

    );
}

export default Main;