"use client";
import { useState, useEffect } from 'react';
import styles from './BookWith.module.css';
import Slider from 'react-slick';
import useResponsiveSlider from '@/hooks/useResponsiveSlider';

const slides = [
    {
        title: "Advanced Instruments",
        description: "Using updated equipment for accurate diagnosis",
        imgSrc: "/assets/images/icons/with-icon1.svg",
        bg: "/assets/images/icons/with-pttn1.svg",
        bgColor: "#F9E8EA",
    },
    {
        title: "Affordable Test Pricing",
        description: "Get tests at an affordable price",
        imgSrc: "/assets/images/icons/with-icon2.svg",
        bg: "/assets/images/icons/with-pttn2.svg",
        bgColor: "#D7E8F9",
    },
    {
        title: "High-Standard Quality Checks",
        description: "Maintain high-standard quality protocols for error-free reports",
        imgSrc: "/assets/images/icons/with-icon3.svg",
        bg: "/assets/images/icons/with-pttn3.svg",
        bgColor: "#D6D2F9",
    },
    {
        title: "Fastest Report Delivery",
        description: "Receive faster, accurate reports, avoiding waiting time",
        imgSrc: "/assets/images/icons/with-icon4.svg",
        bg: "/assets/images/icons/with-pttn4.svg",
        bgColor: "#EEF2CC",
    },
    {
        title: "NABL - Accredited Lab",
        description: "Trusted healthcare backed by NABL accreditation & stringent quality protocols",
        imgSrc: "/assets/images/icons/with-icon5.svg",
        bg: "/assets/images/icons/with-pttn5.svg",
        bgColor: "#EEE4F9",
    },
    {
        title: "Convenient Home Sample Collection",
        description: "Forget waiting in a queue to get tests & diagnosis",
        imgSrc: "/assets/images/icons/with-icon6.svg",
        bg: "/assets/images/icons/with-pttn6.svg",
        bgColor: "#F4D7C1",
    },
    {
        title: "Skilled Phlebotomists",
        description: "Ensuring patient comfort & safety with painless sample collection",
        imgSrc: "/assets/images/icons/with-icon7.svg",
        bg: "/assets/images/icons/with-pttn7.svg",
        bgColor: "#E3FCF4",
    },
];

function BookWith() {
    const { slidesToShow: defaultSlides, centerPadding } = useResponsiveSlider({ desktop: 4, mediumLaptop: 2, smallLaptop: 2, tablet: 2, smallTablet: 1, mobile: 1, padding: { mobile: "0", }, });
    const [slidesToShow, setSlidesToShow] = useState(defaultSlides);

    useEffect(() => {
        const updateSlides = () => {
            const width = window.innerWidth;
            if (width >= 1700) {
                setSlidesToShow(4);
            } else if (width >= 1366) {
                setSlidesToShow(3);
            } else if (width >= 1200) {
                setSlidesToShow(3);
            } else {
                setSlidesToShow(defaultSlides);
            }
        };
        updateSlides();
        window.addEventListener("resize", updateSlides);
        return () => window.removeEventListener("resize", updateSlides);
    }, [defaultSlides]);

    const slideConfig = {
        dots: true,
        arrows: false,
        infinite: slides.length > slidesToShow,
        autoplay: false,
        speed: 500,
        slidesToShow,
        slidesToScroll: 1,
        // centerMode: true,
        // centerPadding,
    };

    return (
        <>
            <div className={styles.with_us}>
                <div className="container">
                    <div className="top-title">
                        <div className="left-pnl">
                            <h2>Why To Book a Blood Test With Us</h2>
                            <p>Experience accurate, advanced testing and faster report delivery with the best healthcare practices</p>
                        </div>
                        <button className="expand-btn">
                            <span className="icon">
                                <img src="/assets/images/exp-btn.svg" alt="" />
                            </span>
                            <span className="btn-text">View More</span>
                        </button>
                    </div>
                    {/* <div className="cmn-right-align"> */}
                        <Slider {...slideConfig} className='is_slick_dot' key={`${slidesToShow}-${centerPadding}`}>
                            {slides.map((slide, index) => (
                                <div className={styles.slide} key={index}>
                                    <div
                                        className={`${styles.box} cmn_margin`}
                                        style={{ backgroundColor: slide.bgColor }}
                                    >
                                        <img className={`${styles.img_icon} ${styles[`img_icon${index + 1}`]}`} src={slide.imgSrc} alt={slide.title} />
                                        <img className={styles.img_pttn} src={slide.bg} alt={slide.title} />

                                        <div className={styles["text-block"]}>
                                            <h5>{slide.title}</h5>
                                            <p>{slide.description}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </Slider>
                    {/* </div> */}
                    <div className="text-center is-exp-btn">
                        <button className="exp-btn">
                            Explore More <img src="/assets/images/exp-btn.svg" alt="" />
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default BookWith