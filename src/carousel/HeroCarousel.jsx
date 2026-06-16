import img1 from "../assets/IMAGES/hero11.jpeg"
import img2 from "../assets/IMAGES/35_sCUkg1774768074-dark.png"
import img3 from "../assets/IMAGES/hero7.jpeg"
import img4 from "../assets/IMAGES/hero1.jpeg"
import img5 from "../assets/IMAGES/hero6.jpeg"
import { useEffect, useRef, useState } from "react"
import { IoMdArrowBack, IoMdArrowForward } from "react-icons/io"
import "./heroCarousel.css"

const HeroCarousel = () => {

    const [showArrow, setShowArrow] = useState(false)
    const [showLeftArrowHead, setShowLeftArrowHead] = useState(false)
    const [showRightArrowHead, setShowRightArrowHead] = useState(false)
    const [activeSlide, setActiveSlide] = useState(1)
    const carouselRef = useRef(null)
    const totalSlides = 4

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveSlide(previous => previous === totalSlides ? 1 : previous + 1)
        }, 5000)

        return () => clearInterval(interval)  // 👈 cleanup on unmount
    }, [])

    // scroll to the active slide when it changes
    useEffect(() => {
        carouselRef.current.scrollTo({ left: carouselRef.current.offsetWidth * (activeSlide - 1), behavior: "smooth" })
    }, [activeSlide])

    return (
        <section className="py-5 mx-auto gap-5 grid grid-cols-3 justify-between">
            <div onMouseEnter={() => setShowArrow(true)} onMouseLeave={() => setShowArrow(false)} className="relative col-span-2" >
                <div className="carousel w-full rounded-lg" ref={carouselRef}>
                    <div id="item1" className="carousel-item relative w-full mx-auto h-80">
                        <img src={img1} className="w-full" />

                        <div className={`absolute left-0 right-0 top-1/2 flex justify-between ${!showArrow && "hidden"}`}>
                            <a onMouseEnter={() => setShowLeftArrowHead(true)} onMouseLeave={() => setShowLeftArrowHead(false)} href="#item4" className={`rounded btn border-0 arrowHead ${showLeftArrowHead ? "bg-orange-400" : "bg-white"}`} ><IoMdArrowBack fill={`${showLeftArrowHead ? "white" : "orange"}`} size={22} /></a>
                            <a onMouseEnter={() => setShowRightArrowHead(true)} onMouseLeave={() => setShowRightArrowHead(false)} href="#item2" className={`rounded btn border-0 arrowHead ${showRightArrowHead ? "bg-orange-400" : "bg-white"}`}><IoMdArrowForward fill={`${showRightArrowHead ? "white" : "orange"}`} size={22} /></a>
                        </div>
                    </div>
                    <div id="item2" className="carousel-item relative w-full mx-auto h-80">
                        <img src={img2} className="w-full" />

                        <div className={`absolute left-0 right-0 top-1/2 flex justify-between ${!showArrow && "hidden"}`}>
                            <a onMouseEnter={() => setShowLeftArrowHead(true)} onMouseLeave={() => setShowLeftArrowHead(false)} href="#item1" className={`rounded btn border-0 arrowHead ${showLeftArrowHead ? "bg-orange-400" : "bg-white"}`} ><IoMdArrowBack fill={`${showLeftArrowHead ? "white" : "orange"}`} size={22} /></a>
                            <a onMouseEnter={() => setShowRightArrowHead(true)} onMouseLeave={() => setShowRightArrowHead(false)} href="#item3" className={`rounded btn border-0 arrowHead ${showRightArrowHead ? "bg-orange-400" : "bg-white"}`}><IoMdArrowForward fill={`${showRightArrowHead ? "white" : "orange"}`} size={22} /></a>
                        </div>
                    </div>
                    <div id="item3" className="carousel-item relative w-full mx-auto h-80">
                        <img src={img3} className="w-full" />

                        <div className={`absolute left-0 right-0 top-1/2 flex justify-between ${!showArrow && "hidden"}`}>
                            <a onMouseEnter={() => setShowLeftArrowHead(true)} onMouseLeave={() => setShowLeftArrowHead(false)} href="#item2" className={`rounded btn border-0 arrowHead ${showLeftArrowHead ? "bg-orange-400" : "bg-white"}`} ><IoMdArrowBack fill={`${showLeftArrowHead ? "white" : "orange"}`} size={22} /></a>
                            <a onMouseEnter={() => setShowRightArrowHead(true)} onMouseLeave={() => setShowRightArrowHead(false)} href="#item4" className={`rounded btn border-0 arrowHead ${showRightArrowHead ? "bg-orange-400" : "bg-white"}`}><IoMdArrowForward fill={`${showRightArrowHead ? "white" : "orange"}`} size={22} /></a>
                        </div>
                    </div>
                    <div id="item4" className="carousel-item relative w-full mx-auto h-80">
                        <img src={img4} className="w-full" />

                        <div className={`absolute left-0 right-0 top-1/2 flex justify-between ${!showArrow && "hidden"}`}>
                            <a onMouseEnter={() => setShowLeftArrowHead(true)} onMouseLeave={() => setShowLeftArrowHead(false)} href="#item3" className={`rounded btn border-0 arrowHead ${showLeftArrowHead ? "bg-orange-400" : "bg-white"}`} ><IoMdArrowBack fill={`${showLeftArrowHead ? "white" : "orange"}`} size={22} /></a>
                            <a onMouseEnter={() => setShowRightArrowHead(true)} onMouseLeave={() => setShowRightArrowHead(false)} href="#item1" className={`rounded btn border-0 arrowHead ${showRightArrowHead ? "bg-orange-400" : "bg-white"}`}><IoMdArrowForward fill={`${showRightArrowHead ? "white" : "orange"}`} size={22} /></a>
                        </div>
                    </div>
                </div>
                <div className="absolute bottom-5 left-5 flex w-full gap-2 heroCarousel">
                    <a href="#item1" className={`rounded-full w-2 h-2 ${activeSlide === 1 ? "bg-orange-500" : "bg-slate-100"}`}></a>
                    <a href="#item2" className={`rounded-full w-2 h-2 ${activeSlide === 2 ? "bg-orange-500" : "bg-slate-100"}`}></a>
                    <a href="#item3" className={`rounded-full w-2 h-2 ${activeSlide === 3 ? "bg-orange-500" : "bg-slate-100"}`}></a>
                    <a href="#item4" className={`rounded-full w-2 h-2 ${activeSlide === 4 ? "bg-orange-500" : "bg-slate-100"}`}></a>
                </div>
            </div>
            <div className="w-full mx-auto h-80">
                <img src={img5} className="w-full rounded-lg h-full" />
            </div>
        </section>
    );
};

export default HeroCarousel;