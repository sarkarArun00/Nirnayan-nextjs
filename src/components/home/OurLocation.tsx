'use client';
import React, { useState } from 'react';
import Slider from 'react-slick';
import styles from './OurLocation.module.css';
import useResponsiveSlider from '@/hooks/useResponsiveSlider';

function OurLocation() {
    const locations = [
        {
            id: 'kolkata',
            city: 'Kolkata',
            address: '145, Rajarhat Rd, Jyangra, North 24 Parganas, Kolkata 700059, WB, India',
            map: 'https://maps.google.com/',
            color: '#F5A623',
        },
        {
            id: 'patna',
            city: 'Patna',
            address: '145, Rajarhat Rd, Jyangra, North 24 Parganas, Patna, India',
            map: 'https://maps.google.com/',
            color: '#7B61FF',
        },
        {
            id: 'bhubaneswar',
            city: 'Bhubaneswar',
            address: 'Nirnayan Diagnostic Center, Bhubaneswar, Odisha, India',
            map: 'https://maps.google.com/',
            color: '#00A651',
        },
        {
            id: 'durgapur',
            city: 'Durgapur',
            address: 'Nirnayan Diagnostic Center, Durgapur, West Bengal, India',
            map: 'https://maps.google.com/',
            color: '#FF5C5C',
        },
    ];

    const [activeLocation, setActiveLocation] = useState(locations[0]);
    const [cityAnimating, setCityAnimating] = useState(false);

    const handleAfterChange = (currentSlideIndex: number) => {
        const index = currentSlideIndex % locations.length;

        setActiveLocation(locations[index]);

        setCityAnimating(false);

        requestAnimationFrame(() => {
            setCityAnimating(true);
        });
    };

    const handleViewMap = (item: any) => {
        window.open(item.map, '_blank', 'noopener,noreferrer');
    };

    const { slidesToShow, centerPadding } = useResponsiveSlider({
        desktop: 1, mediumLaptop: 1, smallLaptop: 1, tablet: 1, mobile: 1, padding: {
            desktop: "100px",
            mediumLaptop: "80px",
            smallLaptop: "60px",
            tablet: "40px",
            smallTablet: "20px",
            mobile: "20px",
        },
    });
    const locationSlideConfig = {
        dots: true,
        arrows: false,
        infinite: locations.length > slidesToShow,
        autoplay: true,
        speed: 500,
        slidesToShow,
        slidesToScroll: 1,
        centerMode: true,
        centerPadding,
        afterChange: handleAfterChange,
    };

    const logoSlideConfig = {
        slidesToShow: 1,
        slidesToScroll: 1,
        dots: true,
        arrows: false,
        infinite: true,
        autoplay: true,
        speed: 500,
        cssEase: 'ease',
    };

    return (
        <>
            <div className={styles.find_us}>
                <div className="container">
                    <div className={styles.top_block}>
                        <h2>Uniting Forces for Growth</h2>
                        <Slider {...logoSlideConfig} className={`is_slick_dot d-block d-md-none ${styles.carousel}`}>
                            <div className="item w-100 text-center">
                                <img className='m-auto' src="/assets/images/med-logo.png" alt="" />
                            </div>
                            <div className="item w-100 text-center">
                                <img className='m-auto' src="/assets/images/exi-logo.png" alt="" />
                            </div>
                            <div className="item w-100 text-center">
                                <img className='m-auto' src="/assets/images/health-logo.png" alt="" />
                            </div>
                        </Slider>
                        <ul className='d-none d-md-flex'>
                            <li><img src="/assets/images/med-logo.png" alt="" /></li>
                            <li><img src="/assets/images/exi-logo.png" alt="" /></li>
                            <li><img src="/assets/images/health-logo.png" alt="" /></li>
                        </ul>
                        <p>Nirnayan turns its vision to the larger than reality. We are committed to being a trusted partner to achieve
                            business growth and goals. Ensure the highest quality standard Nirnayan extends its sphere to worldwide with
                            continuous improvement and development.</p>
                    </div>
                    <div className={styles.btm_block}>
                        <div className="row align-items-center">
                            <div className="col-xl-6 col-lg-12 col-md-12 col-sm-12">
                                <div className={`d-block d-xl-none text-center ${styles.title_text}`}>
                                    <h2>
                                        Find Nirnayan{' '}
                                        <span className={cityAnimating ? styles.citySlideUp : ''}>
                                            {activeLocation?.city}
                                        </span>
                                    </h2>
                                </div>
                                <div className={styles.img_block}>
                                    <img src="/assets/images/route.png" alt="" />
                                </div>
                            </div>
                            <div className="col-xl-6 col-lg-12 col-md-12 col-sm-12">
                                <div className={`d-none d-xl-block ${styles.title_text}`}>
                                    <h2>
                                        Find Nirnayan{' '}
                                        <span className={cityAnimating ? styles.citySlideUp : ''}>
                                            {activeLocation?.city}
                                        </span>
                                    </h2>
                                </div>
                                <div className={styles.location_stats}>
                                    <div className={styles.stat_card}>
                                        <div className={styles.icon}>
                                            <i className="fa-solid fa-location-dot"></i>
                                        </div>
                                        <div className={styles.text}>
                                            <h2>3+</h2>
                                            <p>States</p>
                                        </div>
                                    </div>
                                    <div className={styles.stat_card}>
                                        <div className={styles.icon}>
                                            <i className="fa-solid fa-building"></i>
                                        </div>
                                        <div className={styles.text}>
                                            <h2>6+</h2>
                                            <p>Diagnostic Center</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="sliderWrapper">
                                    <Slider {...locationSlideConfig} className={`is_slick_dot ${styles.carousel}`} key={`${slidesToShow}-${centerPadding}`}>
                                        {locations.map((item) => (
                                            <div key={item.id} className="slide">
                                                <div className="cmn_margin">
                                                    <div
                                                        className={styles.location_card}
                                                        style={{ borderLeft: `3px solid ${item.color}` }}
                                                    >
                                                        <div className={styles.location_content}>
                                                            <h5><i className="fa-solid fa-location-dot"></i> {item.city}</h5>
                                                            <p>{item.address}</p>
                                                        </div>
                                                        <button className={`arrow-btn ${styles.arrow_btn}`} onClick={() => handleViewMap(item)}>
                                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                                <line x1="7" y1="17" x2="17" y2="7"></line>
                                                                <polyline points="7 7 17 7 17 17"></polyline>
                                                            </svg>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </Slider>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default OurLocation