"use client";
import { useState } from "react";
import Link from 'next/link';
import Slider from 'react-slick';
import useResponsiveSlider from "@/hooks/useResponsiveSlider";
import './page.css';

const accordionData = [
    {
        title: "Best Workplace Culture",
        description: "Nirnayan Presents A Premier Environment For Employee Satisfaction And Better Productivity By Valuing Patient Needs At Every Diagnostic Step To Convert Our Workplace Into The Best",
        icon: "/assets/images/offering-icon1.svg",
    },
    {
        title: "Integrated Pathology Services",
        description: "We provide integrated pathology services with reliable testing, quality reporting and patient-focused diagnostic solutions.",
        icon: "/assets/images/offering-icon2.svg",
    },
    {
        title: "Implementation of Advanced Technologies",
        description: "We use advanced diagnostic technologies to improve accuracy, efficiency and the overall patient experience.",
        icon: "/assets/images/offering-icon3.svg",
    },
    {
        title: "Trends in Pathology Learning and Development",
        description: "We continuously focus on learning, development and innovation to maintain excellence in pathology services.",
        icon: "/assets/images/offering-icon4.svg",
    },
];

const statsData = [
    {
        number: "50+",
        title: "Located Across Multiple Cities",
        description:
            "Nirnayan Is Spreading Its Wings With Years Of Experience And Excellence To Deliver Reliable And Accessible Pathology Services Across The Cities.",
    },
    {
        number: "4000+",
        title: "Pathological Test & Packages",
        description:
            "Nirnayan Is Spreading Its Wings With Years Of Experience And Excellence To Deliver Reliable And Accessible Pathology Services To Everyone.",
    },
    {
        number: "5000+",
        title: "Sample Collection",
        description:
            "Providing convenient and reliable sample collection services with a focus on quality and patient satisfaction.",
    },
    {
        number: "100+",
        title: "Experienced Doctors",
        description:
            "Our experienced medical professionals are committed to delivering trusted diagnostic care and support.",
    },
];

function page() {
    const [showMoreText, setShowMoreText] = useState(false);
    const [activeIndex, setActiveIndex] = useState<number>(0);
    const { slidesToShow, centerPadding } = useResponsiveSlider({ desktop: 2, mediumLaptop: 2, smallLaptop: 2, tablet: 2, mobile: 1, });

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
    const slideConfig = {
        dots: true,
        arrows: false,
        infinite: statsData.length > slidesToShow,
        autoplay: true,
        speed: 500,
        slidesToShow,
        slidesToScroll: 1,
    };
    return (
        <>
            <div className="breadcrumb-wrap">
                <div className="container">
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb">
                            <li className="breadcrumb-item">
                                <Link href="/">Home</Link>
                            </li>
                            <li className="breadcrumb-item active" aria-current="page">
                                Association
                            </li>
                        </ol>
                    </nav>
                </div>
            </div>

            <div className="in-banner">
                <div className="container">
                    <div className="inn">
                        <img src="/assets/images/association-banner.jpg" alt="" />
                        <div className="text-block">
                            <h1>Associations</h1>
                            <p className={showMoreText ? "expanded" : ""}>Welcome to our association, a hub for a dynamic community committed to enhancing health and wellness. Our platform bridges healthcare professionals, patients, and health enthusiasts, united in the mission to elevate pathology standards</p>
                            <button type="button" className="read-more-btn" onClick={() => setShowMoreText(!showMoreText)}>
                                {showMoreText ? "See Less" : "See More"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="asso-page">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 col-md-12 col-sm-12">
                            <div className="img-block">
                                <img src="/assets/images/asso-img.png" alt="" />
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12 col-sm-12">
                            <div className="text-block">
                                <h2>Our Offering</h2>
                                <p>Our vision is to make healthcare seamless for consumers in their homes by enabling doctors to treat their patients in real-time.</p>
                                <div className="ch-list">
                                    {accordionData.map((item, index) => {
                                        const Icon = item.icon;
                                        const isActive = activeIndex === index;
                                        return (
                                            <div
                                                className={`ch-item ${isActive ? "active" : ""}`}
                                                key={index}
                                            >
                                                <button
                                                    type="button"
                                                    className="ch-header"
                                                    onClick={() =>
                                                        setActiveIndex(isActive ? -1 : index)
                                                    }
                                                    aria-expanded={isActive}
                                                >
                                                    <span className="ch-icon">
                                                        <img src={item.icon} alt={item.title} />
                                                    </span>

                                                    <span className="why-choose-content">
                                                        <h4 className="why-choose-title">
                                                            {item.title}
                                                        </h4>

                                                        {isActive && (
                                                            <p className="ch-description">
                                                                {item.description}
                                                            </p>
                                                        )}
                                                    </span>
                                                    <span className="ch-arrow">
                                                        <i className={`fa-solid ${isActive ? "fa-chevron-up" : "fa-chevron-down"}`}></i>
                                                    </span>
                                                </button>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="btm-block">
                        <h2>Uniting Forces for Growth</h2>
                        <div className="is-aso-pg-slider">
                            <Slider {...logoSlideConfig} className="is_slick_dot d-block d-md-none">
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
                        </div>
                        <ul className='d-none d-md-flex'>
                            <li><img src="/assets/images/med-logo.png" alt="" /></li>
                            <li><img src="/assets/images/exi-logo.png" alt="" /></li>
                            <li><img src="/assets/images/health-logo.png" alt="" /></li>
                        </ul>
                        <p>Nirnayan turns its vision to the larger than reality. We are committed to being a trusted partner to achieve
                            business growth and goals. Ensure the highest quality standard Nirnayan extends its sphere to worldwide with
                            continuous improvement and development.</p>
                    </div>
                </div>
            </div>

            <div className="asso-choose">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 col-md-12 col-sm-12">
                            <div className="text-block">
                                <div className="top-pnl">
                                    <h2>Why Choose <span>Nirnayan</span></h2>
                                    <p>Nirnayan is spreading its wings with years of experience and excellence to deliver reliable and accessible pathology services across the cities. We have built a strong reputation for providing trustworthy and efficient pathology solutions all over the country</p>
                                </div>
                                <div className="slider-section">
                                    <Slider
                                        key={`${slidesToShow}`}
                                        {...slideConfig}
                                        className="is_slick_dot"
                                    >
                                        {statsData.map((item, index) => (
                                            <div className="stats-slide cmn_padding" key={index}>
                                                <div className="stats-card">
                                                    <h1>{item.number}</h1>
                                                    <h2>{item.title}</h2>
                                                    <p>{item.description}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </Slider>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12 col-sm-12">
                            <section className="connect-section">
                                <div className="connect-form-wrap">
                                    <h4>Stay Connected With Us</h4>
                                    <form>
                                        <div className="row">
                                            <div className="col-12">
                                                <div className="connect-field">
                                                    <label>Full Name</label>
                                                    <input type="text" placeholder="Ex. John" className="form-control" />
                                                </div>
                                            </div>
                                            <div className="col-md-6 col-12">
                                                <div className="connect-field">
                                                    <label>Email ID</label>
                                                    <input type="email" placeholder="your@email.com" className="form-control" />
                                                </div>
                                            </div>
                                            <div className="col-md-6 col-12">
                                                <div className="connect-field">
                                                    <label>Mobile Number</label>
                                                    <div className="mobile-input">
                                                        <input type="tel" placeholder="Enter Your 10 Digit Mobile Number" className="form-control" maxLength={10} />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-12">
                                                <div className="connect-field">
                                                    <label>Address</label>
                                                    <input type="text" placeholder="House No, Road, Landmark, Area, Pincode" className="form-control" />
                                                </div>
                                            </div>
                                            <div className="col-12">
                                                <div className="connect-field">
                                                    <label>Enquiry</label>
                                                    <textarea placeholder="Any Text Message Here" className="form-control"></textarea>
                                                </div>
                                            </div>
                                            <div className="col-12">
                                                <div className="text-end">
                                                    <button type="submit" className="cmn_btn">Submit</button>
                                                </div>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </section>
                        </div>
                    </div>
                </div>
            </div>

            <div className="asso-asse">
                <div className="container">
                    <div className="top-title">
                        <div className="left-pnl">
                            <h2 className="m-0">Strategic Partnerships with Us</h2>
                        </div>
                    </div>
                    <div className="grid_box">
                        <div className="box">
                            <div className="icon">
                                <img src="/assets/images/department-icon1.svg" alt="" />
                            </div>
                            <h4>Access to Cutting-edge Technology and Expertise</h4>
                            <p>raesent efficitur tellus a purus blandit euismod. Nullam convallis vehicula eros, at sollicitudin ligula molestie et. Vestibulum ante ipsum primis in faucibus orci</p>
                        </div>
                        <div className="box">
                            <div className="icon">
                                <img src="/assets/images/department-icon1.svg" alt="" />
                            </div>
                            <h4>Collaborative Research and Developmentb Opportunities</h4>
                            <p>raesent efficitur tellus a purus blandit euismod. Nullam convallis vehicula eros, at sollicitudin ligula molestie et. Vestibulum ante ipsum primis in faucibus orci</p>
                        </div>
                        <div className="box">
                            <div className="icon">
                                <img src="/assets/images/department-icon1.svg" alt="" />
                            </div>
                            <h4>Customized Partnership Solutions</h4>
                            <p>raesent efficitur tellus a purus blandit euismod. Nullam convallis vehicula eros, at sollicitudin ligula molestie et. Vestibulum ante ipsum primis in faucibus orci</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default page