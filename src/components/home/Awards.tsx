"use client";
import { useEffect, useRef, useState } from "react";
import styles from './Awards.module.css';
import Slider from 'react-slick';
import {
  getAllAwards,
  getAwardImageUrl,
  type AwardItem,
} from "@/services/master.service";
import useResponsiveSlider from "@/hooks/useResponsiveSlider";
const lines = [
  "We offer comprehensive tests like Urine Culture tests,",
  "routine blood tests, Gene Sequencing analysis, TSH,",
  "Blood Sugar Panel Tests, and packages with the",
  "shortest TAT for timely and better patient treatment",
];

type AwardsProps = {
  section?: "all" | 1 | 2 | 3;
  pageClass?: string;
};

function Awards({ section = "all", pageClass = "" }: AwardsProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  const [awards, setAwards] = useState<AwardItem[]>([]);
  const [loadingAwards, setLoadingAwards] = useState(true);
  const [awardsError, setAwardsError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadAwards = async () => {
      try {
        setLoadingAwards(true);
        setAwardsError("");

        const response = await getAllAwards();

        if (cancelled) return;

        setAwards(
          response.data.filter(
            (award) => award.status === true && award.delete_status !== true,
          ),
        );
      } catch (error: unknown) {
        if (cancelled) return;

        setAwards([]);
        setAwardsError(
          error instanceof Error ? error.message : "Unable to load awards.",
        );
      } finally {
        if (!cancelled) {
          setLoadingAwards(false);
        }
      }
    };

    void loadAwards();

    return () => {
      cancelled = true;
    };
  }, []);

  const totalWords = lines.join(" ").split(" ").length;
  const { slidesToShow, centerPadding } = useResponsiveSlider({
    desktop: 1,
    mediumLaptop: 1,
    smallLaptop: 1,
    tablet: 1,
    smallTablet: 1,
    mobile: 1,
    padding: {
      desktop: "25%",
      mediumLaptop: "20%",
      smallLaptop: "15%",
      tablet: "0%",
      smallTablet: "0%",
      mobile: "0%",
    },
  });
  const awardsConfig = {
    dots: true,
    arrows: false,
    infinite: awards.length > slidesToShow,
    autoplay: true,
    speed: 500,
    slidesToShow,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding,
  };

  const showSection1 = section === "all" || section === 1;
  const showSection2 = section === "all" || section === 2;
  const showSection3 = section === "all" || section === 3;

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const start = window.innerHeight * 0.8;
      const end = window.innerHeight * 0.3;
      const total = rect.height + start - end;
      const current = start - rect.top;
      const value = Math.min(1, Math.max(0, current / total));
      setProgress(value);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <>
      {showSection1 && (
        <div className={`accolades ${styles.accolades}`}>
          <div className="container">
            <div className={styles.title}>
              <h2>Awards, Achievements, & Recognition</h2>
              <p>
                Appreciating outstanding talent, dedication and professional accomplishments
              </p>
            </div>
            {loadingAwards ? (
              <p className="text-center py-4" role="status">
                Loading awards...
              </p>
            ) : awardsError ? (
              <p className="text-center text-danger py-4" role="alert">
                {awardsError}
              </p>
            ) : awards.length === 0 ? (
              <p className="text-center py-4">
                No awards available at the moment.
              </p>
            ) : (
              <Slider {...awardsConfig} className="carousel is_slick_dot is-award" key={`${slidesToShow}-${centerPadding}`}>
                {awards.map((award) => (
                  <div className="item" key={award.id}>
                    <div className={`award_item ${styles.award_item}`}>
                      <div className={`img_block ${styles.img_block}`}>
                        <img
                          src={getAwardImageUrl(award.awardImage)}
                          alt={award.awardTitle}
                          loading="lazy"
                          onError={(event) => {
                            const image = event.currentTarget;
                            const fallback = "/assets/images/awards.png";

                            if (image.getAttribute("src") !== fallback) {
                              image.src = fallback;
                            }
                          }}
                        />
                      </div>

                      <div className={`text_block ${styles.text_block}`}>
                        <p>
                          <strong>{award.awardTitle}</strong>

                          {award.awardDesc && (
                            <>
                              <br />
                              {award.awardDesc}
                            </>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </Slider>
            )}
          </div>
        </div>
      )}

      {showSection2 && (
        <section className={`${styles.help_box} ${pageClass}`}>
          <div className="container">
            <div className={styles.help_inn}>
              <div className={styles.banner_wrap}>
                <div className={styles.text_block}>
                  <div className={styles.flex_block}>
                    <div className={styles.lt_side}>
                      <img src="/assets/images/wp.png" alt="" />
                    </div>
                    <div className={styles.rt_side}>
                      <h2>
                        Skip the Ring, Just Ping!
                      </h2>
                      <p>From test bookings to health package queries, we're just a WhatsApp away</p>
                    </div>
                  </div>
                  <button className="cmn_btn">Book Now</button>
                </div>
                <div className={styles.img_block}>
                  <img src="/assets/images/mobile-image.png" alt="" />
                </div>
              </div>
              <div className={styles.shape1}></div>
              <div className={styles.shape2}></div>
              <div className={styles.shape3}></div>
            </div>
          </div>
        </section>
      )}
      {showSection3 && (
        <div className={styles.path_lab}>
          <video width={640} height={360} autoPlay muted loop playsInline>
            <source src="/assets/images/dna.webm" type="video/webm" />
            <source src="/assets/images/dna.mp4" type="video/mp4" />
          </video>
          <div className="container">
            <div className="position-relative z-3">
              <div className="text-center">
                <h2>
                  Nirnayan is the best lab chain <br />across Kolkata
                </h2>
                <section ref={sectionRef} className={styles.textSection}>
                  <div className={styles.text}>
                    {lines.map((line, lineIndex) => {
                      const previousWords = lines
                        .slice(0, lineIndex)
                        .join(" ")
                        .split(" ")
                        .filter(Boolean).length;

                      return (
                        <div className={styles.line} key={lineIndex}>
                          {line.split(" ").map((word, index) => {
                            const wordIndex = previousWords + index;
                            const wordProgress = wordIndex / totalWords;
                            const active = progress >= wordProgress;

                            return (
                              <span
                                key={index}
                                className={`${styles.word} ${active ? styles.active : ""
                                  }`}
                              >
                                {word}{" "}
                              </span>
                            );
                          })}
                        </div>
                      );
                    })}
                  </div>
                </section>
                <a href="#" className="cmn_btn">
                  Know More
                </a>
              </div>
              <div className={styles.exp_block}>
                <div className="row">
                  <div className="col-xl-3 col-lg-6 col-sm-6 col-12">
                    <div className={styles.feature_card}>
                      <div className={styles.feature_icon}>
                        <img src="/assets/images/stethoscope.png" alt="" />
                      </div>
                      <div className={styles.feature_text}>
                        <h5>
                          Experienced Doctors <span>Pathologists</span>
                        </h5>
                      </div>
                    </div>
                  </div>

                  <div className="col-xl-3 col-lg-6 col-sm-6 col-12">
                    <div className={styles.feature_card}>
                      <div className={styles.feature_icon}>
                        <img src="/assets/images/stethoscope1.png" alt="" />
                      </div>
                      <div className={styles.feature_text}>
                        <h5>
                          Fastest & Accurate <span>Report Delivery</span>
                        </h5>
                      </div>
                    </div>
                  </div>
                  <div className="col-xl-3 col-lg-6 col-sm-6 col-12">
                    <div className={styles.feature_card}>
                      <div className={styles.feature_icon}>
                        <img src="/assets/images/nabl.png" alt="" />
                      </div>
                      <div className={styles.feature_text}>
                        <h5>NABL- Accredited lab</h5>
                      </div>
                    </div>
                  </div>

                  <div className="col-xl-3 col-lg-6 col-sm-6 col-12">
                    <div className={styles.feature_card}>
                      <div className={styles.feature_icon}>
                        <img src="/assets/images/shield.png" alt="" />
                      </div>
                      <div className={styles.feature_text}>
                        <h5>
                          8 Years of <span>Unwavering Trust</span>
                        </h5>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Awards