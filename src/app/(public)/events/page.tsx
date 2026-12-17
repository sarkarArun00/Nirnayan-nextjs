
"use client";

import React, { useEffect, useState } from "react";
import useResponsiveSlider from "@/hooks/useResponsiveSlider";
import Link from "next/link";
import Slider from "react-slick";
import "./page.css";

const upcomingSlides = [
    {
        id: 1,
        image: "/assets/images/eve-img1.jpg",
        date: "Sat, 28 Nov • 06:30 PM",
        title: "Mr. & Ms. India Natural 2024",
        description: "India's biggest natural bodybuilding and fitness championship.",
        location: "Arambagh, Hooghly, West Bengal",
    },
    {
        id: 2,
        image: "/assets/images/eve-img2.jpg",
        date: "Sat, 28 Nov • 06:30 PM",
        title: "Kolkata Tattoo Festival",
        description: "Enjoy your tattoo festival experience with trusted artists.",
        location: "Kolkata, 700059",
    },
    {
        id: 3,
        image: "/assets/images/eve-img3.jpg",
        date: "Sat, 28 Nov • 06:30 PM",
        title: "Mr. India Natural 2023",
        description: "1st ALL INDIA Natural Bodybuilding and Fitness Championship.",
        location: "Bardhaman, West Bengal",
    },
    {
        id: 4,
        image: "/assets/images/eve-img3.jpg",
        date: "Sat, 28 Nov • 06:30 PM",
        title: "Mr. India Natural 2023",
        description: "1st ALL INDIA Natural Bodybuilding and Fitness Championship.",
        location: "Bardhaman, West Bengal",
    },
];

// Add your former event data here
const formerSlides = [
    {
        id: 4,
        image: "/assets/images/eve-img3.jpg",
        date: "Sat, 28 Nov • 06:30 PM",
        title: "Former Event Title",
        description: "Former event description.",
        location: "Kolkata, West Bengal",
    },
];

function Page() {
    const [showMoreText, setShowMoreText] = useState(false);
    const [activeTab, setActiveTab] = useState<"upcoming" | "former">("upcoming");
    const activeSlides = activeTab === "upcoming" ? upcomingSlides : formerSlides;
    const [selectedEvent, setSelectedEvent] = useState<(typeof upcomingSlides)[number] | null>(null);
    const { slidesToShow, centerPadding } = useResponsiveSlider({
        desktop: 3,
        mediumLaptop: 3,
        smallLaptop: 2,
        tablet: 2,
        smallTablet: 1,
        mobile: 1,
    });

    const slideConfig = {
        dots: true,
        arrows: false,
        infinite: activeSlides.length > slidesToShow,
        autoplay: true,
        autoplaySpeed: 3000,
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
                            <li className="breadcrumb-item active">
                                Events
                            </li>
                        </ol>
                    </nav>
                </div>
            </div>

            {/* Events Banner */}
            <div className="in-banner">
                <div className="container">
                    <div className="inn">
                        <img src="/assets/images/events-banner.jpg" alt="" />
                        <div className="text-block">
                            <h1><span>Events with </span>Nirnayan</h1>
                            <p className={showMoreText ? "expanded" : ""}>
                                Explore our latest events, health camps, awareness
                                programmes, and special activities. Together, we
                                promote health awareness and build a healthier community.
                            </p>
                            <button type="button" className="read-more-btn" onClick={() => setShowMoreText(!showMoreText)}>
                                {showMoreText ? "See Less" : "See More"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* About Events */}
            <div className="eve-avout">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 col-md-12 col-sm-12">
                            <div className="img-block">
                                <img src="/assets/images/events-img.png" alt="" />
                            </div>
                        </div>

                        <div className="col-lg-6 col-md-12 col-sm-12">
                            <div className="text-block">
                                <h2>Events with Nirnayan</h2>
                                <p>
                                    Step into the Nirnayan’s event center, a beacon
                                    of innovation and inspiration in the ever-evolving
                                    medical science and wellness world. We are thrilled
                                    to unveil a series of groundbreaking events and
                                    programs meticulously crafted to elevate your
                                    experience to unprecedented heights. Our center
                                    stands as a testament to the relentless pursuit
                                    of excellence in healthcare, offering a diverse
                                    array of cutting-edge seminars, workshops, and
                                    conferences that promise to revolutionize your
                                    understanding of modern medicine and holistic
                                    well-being.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Events Section */}
            <div className="our-eve">
                <div className="container">
                    <div className="text-block text-center">
                        <h2>Our Events & Activities</h2>
                        <p>
                            Step into the Nirnayan’s event center, a beacon of
                            innovation and inspiration in the ever-evolving medical
                            science and wellness world. We are thrilled to unveil
                            a series of groundbreaking events and programs meticulously.
                        </p>
                    </div>

                    {/* Upcoming / Former Tabs */}
                    <div className="events-tabs">
                        <div className="tabs">
                            <button
                                type="button"
                                className={activeTab === "upcoming" ? "active" : ""}
                                onClick={() => setActiveTab("upcoming")}
                            >
                                Upcoming Events
                            </button>
                            <button
                                type="button"
                                className={activeTab === "former" ? "active" : ""}
                                onClick={() => setActiveTab("former")}
                            >
                                Former Events
                            </button>
                        </div>
                    </div>

                    {/* Events Slider */}
                    {activeSlides.length > 0 ? (
                        <Slider
                            {...slideConfig}
                            className="is_slick_dot"
                            key={`${activeTab}-${slidesToShow}-${centerPadding}`}
                        >
                            {activeSlides.map((item) => (
                                <div key={item.id}>
                                    <div className="item cmn_margin">
                                        <div className="eve-card">
                                            <div className="eve-img">
                                                <img src={item.image} alt={item.title} />
                                            </div>
                                            <div className="eve-content">
                                                <h6 className="eve-date">{item.date}</h6>
                                                <h3>{item.title}</h3>
                                                <p className="eve-description">
                                                    {item.description}
                                                </p>
                                                <div className="eve-footer d-flex align-items-center justify-content-between">
                                                    <div className="eve-loc d-flex gap-2 align-items-center pe-2">
                                                        <i className="fa-solid fa-location-dot"></i>
                                                        <h6 className="m-0">{item.location}</h6>
                                                    </div>
                                                    <button className="sec_btn border-0" onClick={() => setSelectedEvent(item)}>
                                                        Insights
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </Slider>
                    ) : (
                        <div className="empty-state">
                            <h4>No Events Found!</h4>
                            <p className="m-0 text-center">No {activeTab === "upcoming" ? "upcoming" : "former"} events available right now.</p>
                        </div>
                    )}
                </div>
            </div>

            <div
                className={`cmn-backdrop ${selectedEvent ? "active" : ""}`}
                onClick={() => setSelectedEvent(null)}
            >
                <div className="inn is-wide" onClick={(e) => e.stopPropagation()}>
                    <button type="button" className="closeBtn" onClick={() => setSelectedEvent(null)}><i className="fa-solid fa-xmark"></i></button>
                    <div className="header">
                        <h4 className="m-0">Mr. & Ms. India Natural 2024</h4>
                    </div>
                    {/* <div className="content-area"> */}
                    <img className="eve-dtl-img" src="/assets/images/eve-img1.jpg" alt="" />
                    <div className="evee-content">
                        <div className="row">
                            <div className="col-lg-7 col-md-12 col-sm-12">
                                <h3>Mr. & Ms. India Natural 2024</h3>
                                <h6>About the event</h6>
                                <p>Enjoy your tattoo festival experience with Nirnayan, your trusted health partner, ensuring wellness in every ink and artistry. Enjoy music, dance, and entertainment that will keep your spirits high throughout the festival from 13th to 15th October.</p>
                            </div>
                            <div className="col-lg-5 col-md-12 col-sm-12">
                                <div className="event-info-card">
                                    <div className="event-info-top">
                                        <div className="event-date">
                                            <i className="fa-solid fa-calendar-days"></i>
                                            <span>21 Dec 2026 - 25 Dec 2026</span>
                                        </div>
                                        <span className="event-duration">2 Hours</span>
                                        <h3>06:30 PM - 09:30 PM</h3>
                                        <div className="event-date m-0">
                                            <i className="fa-solid fa-location-dot"></i>
                                            <span>Arambagh, Hooghly, West Bengal</span>
                                        </div>
                                    </div>
                                    <div className="event-info-bottom">
                                        <p>Presented By: <span>Purba Bardhaman District Police</span></p>
                                        <p>Supported By: <span>Kolkata Police & West Bengal Police</span></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mul-eve">
                        <h3>Multiple Event & Conference</h3>
                        <p>Unique platform of Nirnayan to connect, collaborate, and innovate</p>
                        <Slider
                            {...slideConfig}
                            className="is_slick_dot"
                            key={`${activeTab}-${slidesToShow}-${centerPadding}`}
                        >
                            {activeSlides.map((item) => (
                                <div key={item.id}>
                                    <div className="item cmn_margin">
                                        <div className="eve-card">
                                            <div className="eve-img">
                                                <img src={item.image} alt={item.title} />
                                            </div>
                                            <div className="eve-content">
                                                <h6 className="eve-date">{item.date}</h6>
                                                <h3>{item.title}</h3>
                                                <p className="eve-description">
                                                    {item.description}
                                                </p>
                                                <div className="eve-footer d-flex align-items-center justify-content-between">
                                                    <div className="eve-loc d-flex gap-2 align-items-center">
                                                        <i className="fa-solid fa-location-dot"></i>
                                                        <h6 className="m-0">{item.location}</h6>
                                                    </div>
                                                    {/* <button className="sec_btn border-0">
                                                        Insights
                                                    </button> */}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </Slider>
                    </div>
                    {/* </div> */}
                </div>
            </div>
        </>
    );
}

export default Page;
