"use client";
import { useState } from 'react';
import Link from 'next/link';
import Faq from '@/components/home/Faq';
import Slider from 'react-slick';
import useResponsiveSlider from '@/hooks/useResponsiveSlider';
import './page.css';

const presenceData = [
    {
        id: 1,
        title: "Central Lab Unit 1",
        address: "145, Rajarhat Road Jyangra, 24 Paraganas North, Kolkata - 700059, West Bengal, India"
    },
    {
        id: 2,
        title: "Central Lab Unit 2",
        address: "145, Rajarhat Road Jyangra, 24 Paraganas North, Kolkata - 700059, West Bengal, India"
    },
    {
        id: 3,
        title: "Siliguri Lab",
        address: "145, Rajarhat Road Jyangra, 24 Paraganas North, Kolkata - 700059, West Bengal, India"
    },
    {
        id: 4,
        title: "Patna Lab",
        address: "B-127 Anjali Tower, Kankarbagh, Lohiya Nagar, Housing Colony, Patna - 800020"
    },
    {
        id: 5,
        title: "Berhampore Lab",
        address: "Vill- Sriniketan, Chuanpur, Berhampore City, West Bengal 742407"
    },
    {
        id: 6,
        title: "Durgapur Lab",
        address: "26/16 Bengal Ambuja, City Centre, Near Jora Hat More, Durgapur, West Bengal 713216"
    },
    {
        id: 7,
        title: "Durgapur Lab 2",
        address: "26/16 Bengal Ambuja, City Centre, Near Jora Hat More, Durgapur, West Bengal 713216"
    }
];

function page() {
    const [showMoreText, setShowMoreText] = useState(false);
    const { slidesToShow } = useResponsiveSlider({ desktop: 5, mediumLaptop: 4, smallLaptop: 3, tablet: 2, smallTablet: 1, mobile: 1, });

    const settings = {
        dots: true,
        arrows: false,
        infinite: presenceData.length > slidesToShow,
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
                                Contact Us
                            </li>
                        </ol>
                    </nav>
                </div>
            </div>

            <div className="in-banner">
                <div className="container">
                    <div className="inn">
                        <img src="/assets/images/contact-banner.jpg" alt="" />
                        <div className="text-block">
                            <h1><span>Find Us</span> Contact Us</h1>
                            <p className={showMoreText ? "expanded" : ""}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer sapien felis, consequat in turpis ut, sagittis varius elit. Morbi eleifend egestas sollicitudin.</p>
                            <button
                                type="button"
                                className="read-more-btn"
                                onClick={() => setShowMoreText(!showMoreText)}
                            >
                                {showMoreText ? "See Less" : "See More"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="lets-talk">
                <div className="container">
                    <div className="top-pnl">
                        <div className="row">
                            <div className="col-lg-6 col-md-12 col-sm-12">
                                <div className="text-block">
                                    <h2>Let’s Talk</h2>
                                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer sapien felis, consequat in turpis ut, sagittis varius elit. Morbi eleifend egestas sollicitudin. Pellentesque vulputate varius convallis.</p>
                                    <a href="mailto:nhcpl@nirnayan.com" className='mail-txt'>nhcpl@nirnayan.com</a>
                                    <label>Phone Number</label>
                                    <ul className='ph-pnl'>
                                        <li><Link href="#">(033) 25700070</Link></li>
                                        <li><Link href="#">(+91) 8100726252</Link></li>
                                        <li><Link href="#">(+91) 8100726259</Link></li>
                                    </ul>
                                    <label>Let’s Connect</label>
                                    <ul className='social-pnl'>
                                        <li>
                                            <Link href="https://www.facebook.com/nirnayan.healthcare/" target="_blank" rel="noreferrer">
                                                <i className="fa-brands fa-facebook-f"></i>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="https://www.instagram.com/nirnayan.healthcare/" target="_blank" rel="noreferrer">
                                                <i className="fa-brands fa-instagram"></i>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="https://in.linkedin.com/company/nirnayan-health-care" target="_blank" rel="noreferrer">
                                                <i className="fa-brands fa-linkedin-in"></i>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="#">
                                                <i className="fa-brands fa-youtube"></i>
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-12 col-sm-12">
                                <div className="contact-form mt-3 ">
                                    <h4>Stay Connected With Us</h4>
                                    <form action="#" method="post">
                                        <div className="row">
                                            <div className="col-md-6 col-12">
                                                <div className="form-group">
                                                    <label>First Name</label>
                                                    <input type="text" id="firstName" name="firstName" className="form-control" placeholder="Ex. John" />
                                                </div>
                                            </div>
                                            <div className="col-md-6 col-12">
                                                <div className="form-group">
                                                    <label>Email ID</label>
                                                    <input type="email" id="email" name="email" className="form-control" placeholder="your@email.com" />
                                                </div>
                                            </div>
                                            <div className="col-md-6 col-12">
                                                <div className="form-group">
                                                    <label>Mobile No.</label>
                                                    <input type="tel" id="mobile" name="mobile" className="form-control" placeholder="Enter 10 Digit Mobile Number" />
                                                </div>
                                            </div>
                                            <div className="col-md-6 col-12">
                                                <div className="form-group">
                                                    <label>Location</label>
                                                    <div className="select-wrap">
                                                        <select id="location" name="location" className='form-control form-select'>
                                                            <option selected disabled>Select</option>
                                                            <option value="Durgapur">Durgapur</option>
                                                            <option value="Kolkata">Kolkata</option>
                                                            <option value="Asansol">Asansol</option>
                                                            <option value="Burdwan">Burdwan</option>
                                                        </select>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-12">
                                                <div className="form-group">
                                                    <label>Enquiry</label>
                                                    <textarea id="enquiry" name="enquiry" className="form-control" placeholder="Any Text Message Here"></textarea>
                                                </div>
                                            </div>
                                            <div className="col-12">
                                                <div className="form-footer text-end">
                                                    <button type="submit" className="cmn_btn">Submit</button>
                                                </div>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="presence-pnl">
                        <h2>Our Presence</h2>
                        <Slider {...settings} className="is_slick_dot" key={`${slidesToShow}`}>
                            {presenceData.map((item) => (
                                <div key={item.id} className="cmn_padding">
                                    <div className="presence-card">
                                        <h6>{item.title}</h6>
                                        <p>{item.address}</p>
                                    </div>
                                </div>
                            ))}
                        </Slider>
                    </div>
                </div>
            </div>

            <Faq />
        </>
    )
}

export default page