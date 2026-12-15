"use client";
import React from 'react'
import styles from './BookWith.module.css';
import Slider from 'react-slick';
import useResponsiveSlider from '@/hooks/useResponsiveSlider';

const slides = [
    {
        title: "Advanced Instruments",
        description: "Using updated equipment for accurate diagnosis",
        imgSrc: "/assets/images/icons/with-icon1.png",
        bgColor: "#ECF3FE",
    },
    {
        title: "Affordable Test Pricing",
        description: "Get tests at an affordable price",
        imgSrc: "/assets/images/icons/with-icon2.png",
        bgColor: "#D9F3E5",
    },
    {
        title: "High-Standard Quality Checks",
        description: "Maintain high-standard quality protocols for error-free reports",
        imgSrc: "/assets/images/icons/with-icon3.png",
        bgColor: "#F2F2F2",
    },
    {
        title: "Fastest Report Delivery",
        description: "Receive faster, accurate reports, avoiding waiting time",
        imgSrc: "/assets/images/icons/with-icon4.png",
        bgColor: "#EDE6F3",
    },
    {
        title: "NABL - Accredited Lab",
        description: "Trusted healthcare backed by NABL accreditation & stringent quality protocols",
        imgSrc: "/assets/images/icons/with-icon5.png",
        bgColor: "#FFFAE6",
    },
    {
        title: "Convenient Home Sample Collection",
        description: "Forget waiting in a queue to get tests & diagnosis",
        imgSrc: "/assets/images/icons/with-icon6.png",
        bgColor: "#FFE6E6",
    },
    {
        title: "Skilled Phlebotomists",
        description: "Ensuring patient comfort & safety with painless sample collection",
        imgSrc: "/assets/images/icons/with-icon7.png",
        bgColor: "#EDE6F3",
    },
];

function BookWith() {
    const { slidesToShow, centerPadding } = useResponsiveSlider({ desktop:4, mediumLaptop:3, smallLaptop:2, tablet:1, smallTablet: 1, mobile:1, padding: { mobile: "0", },});

    const slideConfig = {
        dots: true,
        arrows: false,
        infinite: slides.length > slidesToShow,
        autoplay: false,
        speed: 500,
        slidesToShow,
        slidesToScroll: 1,
        centerMode: true,
        centerPadding,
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
                    <div className="cmn-right-align">
                        <Slider {...slideConfig} className='is_slick_dot' key={`${slidesToShow}-${centerPadding}`}>
                            {slides.map((slide, index) => (
                                <div className={styles.slide} key={index}>
                                    <div
                                        className={`${styles.box} cmn_margin`}
                                        style={{ backgroundColor: slide.bgColor }}
                                    >
                                        <img src={slide.imgSrc} alt={slide.title} />

                                        <div className={styles["text-block"]}>
                                            <h5>{slide.title}</h5>
                                            <p>{slide.description}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </Slider>
                    </div>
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