"use client";

import { useState } from 'react';
import Link from 'next/link';
import './about.css';

function page() {
  const [showMoreText, setShowMoreText] = useState(false);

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
                About Us
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="in-banner">
        <div className="container">
          <div className="inn">
            <img src="/assets/images/about-banner.jpg" alt="" />
            <div className="text-block">
              <h1><span>About</span> Nirnayan</h1>
              <p className={showMoreText ? "expanded" : ""}>Welcome to our association, a hub for a dynamic community committed to enhancing health and wellness. Our platform bridges healthcare professionals, patients, and health enthusiasts, united in the mission to elevate pathology standards</p>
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

      <div className="our-journey-about">
        <div className="container">
          <div className="row g-xl-5 align-items-start align-items-xl-center">
            <div className="col-lg-6 col-md-12 col-sm-12">
              <div className="img-block">
                <img src="/assets/images/about-img.jpg" alt="" />
              </div>
            </div>
            <div className="col-lg-6 col-md-12 col-sm-12">
              <div className="text-block">
                <h2>About Nirnayan</h2>
                <p>Accurate diagnoses are made here swiftly, providing timely interventions and treatments, Nirnayan presents its footsteps into the world of pathology with 200 sq. ft. to now 15000 Sq. ft. premises in Kolkata headquarters. Nirnayan, the leading pathology lab in Kolkata deals with 35000+ tests per day with our huge setup of different well-equipped departments. In 2020, Nirnayan gathered an impressive reputation by achieving its first Best Startup Award 2020 recognition. It was just the start of its success story. Now Nirnayan in 2024 has achieved so many prestigious awards for Best Pathology Lab in India with its excellent pathology services.</p>
                <p>Our management is instructed by our respected directors: Dr. ASHIS KUMAR SAHA and his two sons Mr. SUBHRA KANTI SAHA & Mr. ABHRA KANTI SAHA. Nirnayan is NABL certified lab. With capable of dealing with around 4000+ testing parameters Nirnayan has set up the best pathology Center in Kolkata with advanced instruments to provide accurate on-time reports to the patients. Significant constant investments have made Nirnayan pathology to ensure the utilization of up-to-date science and technologies. We work as a team to provide uninterrupted pathology services in Kolkata with the highest patient-centric management. We must strategically plan for both expansions with numerous pathology lab centers across West Bengal and sustainability while ensuring effective execution. It is crucial to closely monitor the markets we operate in, consistently assess opportunities and risks, and take decisive action accordingly. So to book a blood test first choice always will be Nirnayan.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="our-journey">
        <img className='w-100' src="/assets/images/journey.jpg" alt="" />
      </div>

      <div className="our-journey-about">
        <div className="container">
          <div className="row g-xl-5">
            <div className="col-lg-6 col-md-12 col-sm-12">
              <div className="img-block">
                <img src="/assets/images/about-img1.jpg" alt="" />
              </div>
            </div>
            <div className="col-lg-6 col-md-12 col-sm-12">
              <div className="text-block">
                <h4>Who We Are</h4>
                <h2>About Nirnayan</h2>
                <p>Nirnayan Pathology is dedicated to delivering top-notch pathology services to stand as the Leading pathology lab in Kolkata. Committed to accuracy and excellence, we offer trouble-free blood collection from home. From routine to specialized tests, our state-of-the-art pathology ensures quality services near you with easy access. Discover reliable and trusted results with Nirnayan and secure your health for tomorrow.</p>
              </div>
              <div className="grid-box">
                <div className="box">
                  <div className="icon">
                    <img src="/assets/images/department-icon1.svg" alt="" />
                  </div>
                  <h3>Mission</h3>
                  <p>Our commitment is to be the best pathology center in Kolkata by offering a meticulously structured and fully managed pathology service with diverse technology. Nirnayan is renowned for its adept management and specialized knowledge across various clinical environments. We offer the convenience to book a blood test and receive reliable results without any hassle.</p>
                </div>
                <div className="box">
                  <div className="icon">
                    <img src="/assets/images/department-icon1.svg" alt="" />
                  </div>
                  <h3>Future Envision</h3>
                  <p>Our vision lies in being the trusted name in the leading pathology lab across West Bengal with continued commitment, dedication, and cutting-edge innovations. We aim to set the standard of accuracy, excellence, and care to lead the pathology world with innovative research and excellence.We aim to set the standard of accuracy, excellence, and care to lead the pathology world with innovative research and excellence.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default page