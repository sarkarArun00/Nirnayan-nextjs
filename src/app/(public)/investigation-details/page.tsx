"use client";
import React, { Suspense, useState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { usePatientSelection } from "@/components/common/PatientSelectionModal/PatientSelectionProvider";

import Link from "next/link";
import Slider from "react-slick";
import "./TestDetail.css";
import Faq from "@/components/home/Faq";
import BookWith from "@/components/home/BookWith";
import Testimonial from "@/components/home/Testimonial";
import Blog from "@/components/home/Blog";

import useResponsiveSlider from "@/hooks/useResponsiveSlider";
import {
  getInvestigationById,
  getRelatedInvestigations,
  type InvestigationDetail,
  type RelatedInvestigation,
} from "@/services/investigation.service";
import DOMPurify from "dompurify";

type DetailLoadState = {
  requestKey: string;
  detail: InvestigationDetail | null;
  locationName: string;
  error: string;
};

function formatTat(
  tat: { value: string; isHour: boolean } | undefined,
): string {
  if (!tat?.value?.trim()) return "Not specified";
  const unit = tat.isHour ? "Hour" : "Day";
  return `${tat.value} ${unit}${Number(tat.value) === 1 ? "" : "s"}`;
}

function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(value);
}

type InvestigationB2CContent = {
  id: number;
  overview: string | null;
  about: string | null;
  faqs: {
    question: string;
    answer: string;
  }[];
};


function TestDetail() {
  const [isRequestCallOpen, setIsRequestCallOpen] = useState(false);
  const handleCloseRequestCall = () => {
    setIsRequestCallOpen(false);
  };
  const searchParams = useSearchParams();
  const itemId = Number(
    searchParams?.get("item_id") ?? searchParams?.get("id"),
  );
  const [retryKey, setRetryKey] = useState(0);
  const [showAllParameters, setShowAllParameters] = useState(false);
  const requestKey = `${itemId}:${retryKey}`;
  const [loadState, setLoadState] = useState<DetailLoadState | null>(null);
  const current = loadState?.requestKey === requestKey ? loadState : null;
  const details = current?.detail ?? null;
  const productType = details?.product_type;
  const groupParam = Number(searchParams?.get("group"));
  const relatedGroup =
    Number.isSafeInteger(groupParam) && groupParam > 0 ? groupParam : 39;

  const relatedKey = `${requestKey}:${relatedGroup}:${productType}`;
  const [relatedState, setRelatedState] = useState<{
    key: string;
    items: RelatedInvestigation[];
    error: string;
  } | null>(null);

  const related: any = relatedState?.key === relatedKey ? relatedState : null;

  const [b2cState, setB2cState] = useState<{
    key: string;
    data: InvestigationB2CContent | null;
    error: string;
  } | null>(null);

  const currentB2C = b2cState?.key === requestKey ? b2cState : null;

  const b2c = currentB2C?.data;
  const b2cLoading = currentB2C === null;
  const b2cError = currentB2C?.error || "";

  useEffect(() => {
    const controller = new AbortController();

    const loadB2CContent = async () => {
      try {
        if (!Number.isSafeInteger(itemId) || itemId <= 0) {
          throw new Error("Invalid investigation ID.");
        }

        const baseUrl = process.env.NEXT_PUBLIC_LIMS_API_BASE_URL?.trim();

        if (!baseUrl) {
          throw new Error("API base URL is not configured.");
        }

        const response = await fetch(
          `${baseUrl.replace(/\/+$/, "")}/global/investigation/getInvestigationB2CDetailsById/${itemId}`,
          {
            method: "GET",
            headers: { Accept: "application/json" },
            cache: "no-store",
            signal: controller.signal,
          },
        );

        const result: {
          status: number;
          success: boolean;
          message?: string;
          data?: InvestigationB2CContent[];
        } | null = await response.json().catch(() => null);

        if (
          !response.ok ||
          Number(result?.status) !== 1 ||
          result?.success !== true
        ) {
          throw new Error(
            result?.message || "Unable to load test information.",
          );
        }

        const content = Array.isArray(result.data)
          ? result.data.find((item) => Number(item.id) === itemId)
          : undefined;

        if (!content) {
          throw new Error("Test information is not available.");
        }

        const sanitizedContent: InvestigationB2CContent = {
          ...content,
          about: DOMPurify.sanitize(content.about || "", {
            USE_PROFILES: { html: true },
          }),
          faqs: Array.isArray(content.faqs)
            ? content.faqs.map((faq) => ({
              question: faq.question,
              answer: DOMPurify.sanitize(faq.answer || "", {
                USE_PROFILES: { html: true },
              }),
            }))
            : [],
        };

        if (controller.signal.aborted) return;

        setB2cState({
          key: requestKey,
          data: sanitizedContent,
          error: "",
        });
      } catch (error: unknown) {
        if (controller.signal.aborted) return;

        setB2cState({
          key: requestKey,
          data: null,
          error:
            error instanceof Error
              ? error.message
              : "Unable to load test information.",
        });
      }
    };

    void loadB2CContent();

    return () => controller.abort();
  }, [itemId, requestKey]);

  useEffect(() => {
    if (productType !== "test" && productType !== "package") return;

    const controller = new AbortController();

    getRelatedInvestigations(relatedGroup, productType, controller.signal)
      .then((items) => {
        if (controller.signal.aborted) return;

        setRelatedState({
          key: relatedKey,
          items: items.filter(
            (item) =>
              Number(item.id) !== itemId &&
              (!item.product_type || item.product_type === productType),
          ),
          error: "",
        });
      })
      .catch(() => {
        if (controller.signal.aborted) return;

        setRelatedState({
          key: relatedKey,
          items: [],
          error: `Could not load related ${productType === "package" ? "packages" : "tests"}.`,
        });
      });

    return () => controller.abort();
  }, [itemId, productType, relatedGroup, relatedKey]);
  const { openPatientModal } = usePatientSelection();

  const { slidesToShow } = useResponsiveSlider({ desktop: 4, mediumLaptop: 3, smallLaptop: 2, tablet: 2, smallTablet: 1, mobile: 1, });
  const popular_slider = {
    dots: true,
    arrows: false,
    infinite: (related?.length ?? 0) > slidesToShow,
    autoplay: false,
    speed: 500,
    slidesToShow,
  };

  useEffect(() => {
    const controller = new AbortController();
    const loadDetails = async () => {
      try {
        const saved = JSON.parse(
          localStorage.getItem("nirnayan_selected_state") || "null",
        );
        const stateId = Number(saved?.id);
        if (!Number.isSafeInteger(stateId) || stateId <= 0) {
          throw new Error(
            "Please select a location from the header to view details.",
          );
        }
        const detail = await getInvestigationById(
          { id: itemId, state_id: stateId },
          controller.signal,
        );
        if (controller.signal.aborted) return;
        setLoadState({
          requestKey,
          detail,
          error: "",
          locationName:
            typeof saved?.name === "string" ? saved.name : "Selected location",
        });
      } catch (error: unknown) {
        if (controller.signal.aborted) return;
        setLoadState({
          requestKey,
          detail: null,
          locationName: "",
          error:
            error instanceof SyntaxError
              ? "Please select your location again from the header."
              : error instanceof Error
                ? error.message
                : "Unable to load investigation details.",
        });
      }
    };
    void loadDetails();
    return () => controller.abort();
  }, [itemId, requestKey]);

  // Sticky Header
  const sectionIds = [
    "overview",
    "city-pricing",
    productType === "package" ? "related-pkg" : "related-test",
    "blog",
    "feedback",
  ];
  useEffect(() => {
    let observer: ResizeObserver | null = null;
    let animationFrame = 0;
    const handleScroll = () => {
      const section = document.querySelector(".our-section");
      const header = document.querySelector("header");
      if (!section || !header) return;
      const headerRect = header.getBoundingClientRect();
      const sectionRect = section.getBoundingClientRect();
      const headerBottom = headerRect.bottom;
      document.documentElement.style.setProperty(
        "--profile-sticky-top",
        `${headerBottom}px`
      );
      const isActive = sectionRect.top <= headerBottom;
      document.body.classList.toggle("active", isActive);
    };
    const updatePosition = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(handleScroll);
    };
    // Initial check
    updatePosition();
    window.addEventListener("scroll", updatePosition, { passive: true });
    window.addEventListener("resize", updatePosition);
    observer = new ResizeObserver(updatePosition);
    const header = document.querySelector("header");
    if (header) observer.observe(header);
    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
      observer?.disconnect();
      document.body.classList.remove("active");
      document.documentElement.style.removeProperty("--profile-sticky-top");
    };
  }, []);
  // for ul li click thing Start
  const [activeSection, setActiveSection] = useState("overview");
  const stickyBarRef = useRef<HTMLDivElement>(null);
  const handleStickyNavigation = (id: string) => {
    const section = document.getElementById(id);
    console.log("Clicked section:", id);
    console.log("Found section:", section);
    if (!section) return;
    setActiveSection(id);
    const stickyHeight =
      stickyBarRef.current?.getBoundingClientRect().height ?? 0;
    const headerHeight = document.querySelector("header")?.getBoundingClientRect().height ?? 0;
    const top =
      window.scrollY +
      section.getBoundingClientRect().top -
      stickyHeight -
      (document.body.classList.contains("active") ? headerHeight : 0) -
      10;
    window.scrollTo({
      top,
      behavior: "smooth",
    });
  };
  // for ul li click thing End
  // Sticky

  const wpSlider = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    draggable: true,
    swipe: true,
    touchMove: true,
  };
  const [isExpanded, setIsExpanded] = useState(false);
  const fullText =
    details?.description?.trim() || "Description is not available.";
  const characterLimit = 90;

  const toggleReadMore = () => {
    setIsExpanded((prev) => !prev);
  };

  const [activeTab, setActiveTab] = useState(0);
  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  if (!current) {
    return (
      <div className="container py-5" role="status" aria-live="polite">
        Loading investigation details…
      </div>
    );
  }
  if (!details) {
    return (
      <div className="container py-5">
        <p role="alert">
          {current.error || "Investigation details were not found."}
        </p>
        <button
          type="button"
          className="cmn_btn"
          onClick={() => setRetryKey((key) => key + 1)}
        >
          Try Again
        </button>
      </div>
    );
  }

  const isPackage = details.product_type === "package";
  const productLabel = isPackage ? "Health Package" : "Test";
  const mrp = Number(details.mrpAmount);
  const price = Number(
    details.finalAmount ?? details.offerAmount ?? details.mrpAmount,
  );
  const hasDiscount = Number.isFinite(mrp) && mrp > price;
  const discountPercent = hasDiscount
    ? Math.round(((mrp - price) / mrp) * 100)
    : 0;
  const aliases = Array.isArray(details.alias_names)
    ? details.alias_names.filter(
      (name): name is string =>
        typeof name === "string" && name.trim().length > 0,
    )
    : [];
  const sampleNames = (details.sampleTypes ?? [])
    .map((sample) => sample.sampleName)
    .filter(Boolean);
  const genderLabel =
    ({ 1: "Male", 2: "Female", 3: "Male & Female" } as Record<number, string>)[
    Number(details.gender)
    ] || "Not specified";
  const collectionLabel = details.homeCollection
    ? "Home sample collection available"
    : "Home sample collection unavailable";
  const testNames = Array.isArray(details.testNames)
    ? details.testNames.filter((name) => typeof name === "string")
    : [];
  const groupNames = Array.isArray(details.groupNames)
    ? details.groupNames.filter((name) => typeof name === "string")
    : [];
  const testCount = details.testCount ?? testNames.length;
  const handleAddToCart = () => {
    openPatientModal({
      id: details.id,
      name: details.test_name,
      productType: details.product_type,
      price: String(price),
    });
  };




  const parameters = Array.isArray(details?.parameters)
    ? details.parameters
    : [];

  const visibleParameters = showAllParameters
    ? parameters
    : parameters.slice(0, 6);

  return (
    <div className="main-block">
      <div className="sticky-bar" ref={stickyBarRef}>
        <div className="container">
          <div className="top-wrap">
            <div className="lt-side">
              <div className="icon">
                <img src="/assets/images/tube.png" alt="" />
              </div>
              <div className="text">
                <div className="most-block d-flex align-items-center">
                  <div className="popular-badge position-relative top-0 end-0 d-inline-flex">
                    <h6>{productLabel}</h6>
                  </div>
                </div>
                <h3>{details.test_name}</h3>
              </div>
            </div>

            <div className="rt-side">
              <div className="price-wrap">
                <span className="price">
                  {formatPrice(price)}{" "}
                  {hasDiscount && <del>{formatPrice(mrp)}</del>}
                </span>
                {hasDiscount && (
                  <span className="is-discount">{discountPercent}% off</span>
                )}
              </div>
              <button
                type="button"
                className="cmn_btn"
                onClick={handleAddToCart}
              >
                Add to Cart
              </button>
            </div>
          </div>
          <ul>
            <li className={activeSection === "overview" ? "active" : ""}>
              <button onClick={() => handleStickyNavigation("overview")}>
                Overview
              </button>
            </li>
            <li className={activeSection === "city-pricing" ? "active" : ""}>
              <button onClick={() => handleStickyNavigation("city-pricing")}>
                City Wise Pricing
              </button>
            </li>
            {/* <li data-section="related-test">
              <button href="#related-test">Related Test</button>
            </li>
            <li data-section="related-pkg">
              <button href="#related-pkg">Related Package</button>
            </li> */}
            {isPackage ? (
              <li className={activeSection === "related-pkg" ? "active" : ""}>
                <button onClick={() => handleStickyNavigation("related-pkg")}>
                  Popular Packages
                </button>
              </li>
            ) : (
              <li className={activeSection === "related-test" ? "active" : ""}>
                <button onClick={() => handleStickyNavigation("related-test")}>
                  Popular Tests
                </button>
              </li>
            )}
            <li className={activeSection === "blog" ? "active" : ""}>
              <button onClick={() => handleStickyNavigation("blog")}>
                Blog
              </button>
            </li>
            <li className={activeSection === "feedback" ? "active" : ""}>
              <button onClick={() => handleStickyNavigation("feedback")}>
                Feedback
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="test-dtl">
        <div className="container">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link href="/">Home</Link>
              </li>
              <li className="breadcrumb-item">
                <Link href={isPackage ? "/packages" : "/tests"}>
                  {isPackage ? "Packages" : "Tests"}
                </Link>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                {details.test_name}
              </li>
            </ol>
          </nav>
          <div className="row">
            <div className="col-lg-8">
              <div className="tst-bann">
                <img
                  className="hexa-bg"
                  src="/assets/images/hexa-bg.png"
                  alt=""
                />
                <img
                  className="yellow-bg"
                  src="/assets/images/yeallow-bg.png"
                  alt=""
                />

                <div className="text-block">
                  <div className="popular-badge position-relative top-0 end-0 d-inline-flex">
                    <h6>{productLabel}</h6>
                  </div>
                  <h2>{details.test_name}</h2>
                  <p style={{ whiteSpace: "pre-line" }}>
                    {isExpanded || fullText.length <= characterLimit
                      ? fullText
                      : `${fullText.substring(0, characterLimit)}… `}
                    {fullText.length > characterLimit && (
                      <button
                        type="button"
                        onClick={toggleReadMore}
                        aria-expanded={isExpanded}
                      >
                        {isExpanded ? "Read Less" : "Read More"}
                      </button>
                    )}
                  </p>
                  {aliases.length > 0 && (
                    <ul>
                      <li>Also referred as</li>
                      {aliases.map((name, index) => (
                        <li key={`${name}-${index}`}>{name}</li>
                      ))}
                    </ul>
                  )}
                  <div className="deliver">
                    <div className="box">
                      <div className="icon">
                        <img src="/assets/images/test-dtl1.svg" alt="" />
                      </div>
                      <div className="text">
                        <h6>
                          Sample Type{" "}
                          <span>
                            {sampleNames.join(", ") || "Not specified"}
                          </span>
                        </h6>
                      </div>
                    </div>
                    <div className="box">
                      <div className="icon">
                        <img src="/assets/images/test-dtl2.svg" alt="" />
                      </div>
                      <div className="text">
                        <h6>
                          Report within{" "}
                          <span>{formatTat(details.tat?.normalTat)}</span>
                        </h6>
                      </div>
                    </div>
                    <div className="box">
                      <div className="icon">
                        <img src="/assets/images/test-dtl3.svg" alt="" />
                      </div>
                      <div className="text">
                        <h6>
                          Gender <span>{genderLabel}</span>
                        </h6>
                      </div>
                    </div>
                    <div className="box">
                      <div className="icon">
                        <img src="/assets/images/test-dtl2.svg" alt="" />
                      </div>
                      <div className="text">
                        <h6>
                          Preparation{" "}
                          <span>
                            {details.prerequisites?.trim() || "Not specified"}
                          </span>
                        </h6>
                      </div>
                    </div>
                  </div>
                  <h6 className="is-ava">
                    <img src="/assets/images/verify.svg" alt="" />{" "}
                    {collectionLabel}
                  </h6>
                </div>
                <div className="img-block">
                  <img src="/assets/images/blood-samp.svg" alt="" />
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="product-view">
                {hasDiscount && (
                  <span className="discount-badge">
                    {discountPercent}% <br />
                    OFF
                  </span>
                )}
                <h4>{details.test_name}</h4>
                <p>{collectionLabel}</p>
                <div className="inn">
                  <div className="price">
                    <span>
                      {formatPrice(price)}{" "}
                      {hasDiscount && <del>{formatPrice(mrp)}</del>}
                    </span>
                    <h6>Quick Summary</h6>
                  </div>
                  <button
                    type="button"
                    className="cmn_btn"
                    onClick={handleAddToCart}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>

              <Slider
                {...wpSlider}
                className="wp-slider is_slick_dot is-dtl-page"
              >
                <div className="item">
                  <Link href="https://wa.me/919147173465" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="d-block">
                    <div className="text-block">
                      <div className="lt">
                        <img src="/assets/images/dtl-icon2.svg" alt="" />
                      </div>
                      <div className="rt">
                        <div className="inn">
                          <h4>WhatsApp to Book Tests</h4>
                          <p>
                            explore Lab Tests, and schedule home <br />
                            sample collection through WhatsApp.
                          </p>
                        </div>
                        <button className="arrow-btn">
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <line x1="7" y1="17" x2="17" y2="7"></line>
                            <polyline points="7 7 17 7 17 17"></polyline>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </Link>
                </div>
                <div className="item">
                  <Link href="tel:+919147173465" className="d-block">
                    <div className="text-block">
                      <div className="lt">
                        <img src="/assets/images/dtl-icon3.svg" alt="" />
                      </div>
                      <div className="rt">
                        <div className="inn">
                          <h4>Call Us</h4>
                          <p>
                            Speak directly with our customer care <br />
                            team.
                          </p>
                        </div>
                        <button className="arrow-btn">
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <line x1="7" y1="17" x2="17" y2="7"></line>
                            <polyline points="7 7 17 7 17 17"></polyline>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </Link>
                </div>
                <div className="item">
                  <div className="text-block" onClick={() => setIsRequestCallOpen(true)}>
                    <div className="lt">
                      <img src="/assets/images/dtl-icon1.svg" alt="" />
                    </div>
                    <div className="rt">
                      <div className="inn">
                        <h4>Request a Callback</h4>
                        <p>
                          Share your number and we'll call you back <br />
                          shortly.
                        </p>
                      </div>
                      <button className="arrow-btn">
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <line x1="7" y1="17" x2="17" y2="7"></line>
                          <polyline points="7 7 17 7 17 17"></polyline>
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </Slider>
            </div>
          </div>
        </div>
      </div>

      <section id="our-section" className="our-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div id="overview" className="overview">
                <div className="test-tabs">
                  <div className="tab-list">
                    <button
                      className={activeTab === 0 ? "active" : ""}
                      onClick={() => setActiveTab(0)}
                    >
                      {isPackage ? "Package Overview" : "Test Overview"}
                    </button>

                    <button
                      className={activeTab === 1 ? "active" : ""}
                      onClick={() => setActiveTab(1)}
                    >
                      {isPackage ? "About this package" : "About this test"}
                    </button>

                    <button
                      className={activeTab === 5 ? "active" : ""}
                      onClick={() => setActiveTab(5)}
                    >
                      What’s Include
                    </button>

                    <button
                      className={activeTab === 3 ? "active" : ""}
                      onClick={() => setActiveTab(3)}
                    >
                      How does home sample collection work?
                    </button>

                    <button
                      className={activeTab === 4 ? "active" : ""}
                      onClick={() => setActiveTab(4)}
                    >
                      FAQ
                    </button>
                  </div>

                  <div className="tab-content">
                    {/* Test / Package Overview */}
                    {activeTab === 0 && (
                      <div>
                        <h3>
                          {isPackage ? "Package Overview" : "Test Overview"}
                        </h3>

                        {b2cLoading ? (
                          <p role="status">Loading overview...</p>
                        ) : b2cError ? (
                          <p className="text-danger" role="alert">
                            {b2cError}
                          </p>
                        ) : b2c?.overview?.trim() ? (
                          <div
                            className="ck-content investigation-overview"
                            style={{ overflowX: "auto" }}
                            dangerouslySetInnerHTML={{
                              __html: DOMPurify.sanitize(b2c.overview, {
                                USE_PROFILES: { html: true },
                              }),
                            }}
                          />
                        ) : (
                          <p>Overview is not available.</p>
                        )}
                      </div>
                    )}

                    {/* About this Test / Package */}
                    {activeTab === 1 && (
                      <div>
                        {/* <h3>
                          {isPackage ? "About this package" : "About this test"}
                        </h3> */}

                        {b2cLoading ? (
                          <p role="status">Loading information...</p>
                        ) : b2cError ? (
                          <p className="text-danger" role="alert">
                            {b2cError}
                          </p>
                        ) : b2c?.about?.trim() ? (
                          <div
                            className="investigation-about"
                            style={{ overflowX: "auto" }}
                            dangerouslySetInnerHTML={{ __html: b2c.about }}
                          />
                        ) : (
                          <p>Information is not available.</p>
                        )}
                      </div>
                    )}

                    {activeTab === 5 && (
                      <div className="parameters-section">
                        {parameters.length > 0 ? (
                          <>
                            <h3 className="parameters-heading">
                              {parameters.length} Test(s) Parameters
                            </h3>

                            <p className="parameters-subtitle">
                              {details.test_name} includes {parameters.length}{" "}
                              parameters
                            </p>

                            <div className="parameters-grid">
                              {visibleParameters.map((parameter) => (
                                <details
                                  className="parameter-card"
                                  key={parameter.id}
                                >
                                  <summary className="parameter-header">
                                    <span className="parameter-icon">
                                      <img
                                        src="/assets/images/heart.png"
                                        alt=""
                                      />
                                    </span>

                                    <span className="parameter-name">
                                      {parameter.parameter_name}
                                    </span>

                                    <span
                                      className="parameter-arrow"
                                      aria-hidden="true"
                                    >
                                      <i className="fa-solid fa-chevron-down" />
                                    </span>
                                  </summary>

                                  <p className="parameter-description">
                                    {parameter.description?.trim() ||
                                      "Additional details are not available."}
                                  </p>
                                </details>
                              ))}
                            </div>

                            {parameters.length > 6 && (
                              <div className="parameters-action">
                                <button
                                  type="button"
                                  className="cmn_btn"
                                  aria-expanded={showAllParameters}
                                  onClick={() =>
                                    setShowAllParameters((value) => !value)
                                  }
                                >
                                  {showAllParameters
                                    ? "View Less Parameters"
                                    : `View All ${parameters.length} Parameters`}
                                </button>
                              </div>
                            )}
                          </>
                        ) : (
                          <p>No parameters available.</p>
                        )}
                      </div>
                    )}

                    {activeTab === 2 && (
                      <div className="include">
                        <h3>
                          {isPackage
                            ? `${testCount} Included ${testCount === 1 ? "Test" : "Tests"}`
                            : "Test Details"}
                        </h3>
                        {isPackage ? (
                          <>
                            {testNames.length > 0 ? (
                              <div className="accordion p-0">
                                {testNames.map((name, index) => (
                                  <div
                                    className="accordion-item"
                                    key={`${name}-${index}`}
                                  >
                                    <div className="accordion-body">{name}</div>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <p>Individual test names are not available.</p>
                            )}
                            {groupNames.length > 0 && (
                              <>
                                <h4 className="mt-3">Groups</h4>
                                <ul>
                                  {groupNames.map((name, index) => (
                                    <li key={`${name}-${index}`}>{name}</li>
                                  ))}
                                </ul>
                              </>
                            )}
                          </>
                        ) : (
                          <>
                            <p>{details.test_name}</p>
                            <p>
                              <strong>Code:</strong>{" "}
                              {details.test_code || "Not specified"}
                            </p>
                            <p>
                              <strong>Sample:</strong>{" "}
                              {sampleNames.join(", ") || "Not specified"}
                            </p>
                            <p>
                              <strong>Preparation:</strong>{" "}
                              {details.prerequisites?.trim() || "Not specified"}
                            </p>
                          </>
                        )}
                      </div>
                    )}

                    {activeTab === 3 && (
                      <div>
                        <h3>How Home Sample Collection Works</h3>
                        <p>
                          {collectionLabel}. Select an available address and
                          collection slot during checkout.
                        </p>
                        <Slider {...settings} className="is_slick_dot is-step">
                          <div className="item">
                            <div className="box cmn_margin">
                              <div className="img-block">
                                <div className="num">
                                  <span>01</span>
                                </div>
                                <img
                                  src="/assets/images/step-img1.png"
                                  alt=""
                                />
                                <div className="text-block">
                                  <h3>Choose Date & Time</h3>
                                  <p>
                                    Choose your preferred collection date and
                                    time at checkout.
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="item">
                            <div className="box cmn_margin">
                              <div className="img-block">
                                <div className="num">
                                  <span>02</span>
                                </div>
                                <img
                                  src="/assets/images/step-img2.png"
                                  alt=""
                                />
                                <div className="text-block">
                                  <h3>Our Phlebotomy Visit</h3>
                                  <p>
                                    Our phlebotomist visits your selected
                                    collection address.
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="item">
                            <div className="box cmn_margin">
                              <div className="img-block">
                                <div className="num">
                                  <span>03</span>
                                </div>
                                <img
                                  src="/assets/images/step-img3.png"
                                  alt=""
                                />
                                <div className="text-block">
                                  <h3>Sample Collection</h3>
                                  <p>
                                    Your sample is collected for the booked
                                    investigations.
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="item">
                            <div className="box cmn_margin">
                              <div className="img-block">
                                <div className="num">
                                  <span>04</span>
                                </div>
                                <img
                                  src="/assets/images/step-img4.png"
                                  alt=""
                                />
                                <div className="text-block">
                                  <h3>Lab Testing</h3>
                                  <p>
                                    Your sample is processed at the laboratory.
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="item">
                            <div className="box cmn_margin">
                              <div className="img-block">
                                <div className="num">
                                  <span>05</span>
                                </div>
                                <img
                                  src="/assets/images/step-img5.png"
                                  alt=""
                                />
                                <div className="text-block">
                                  <h3>Get Your Report</h3>
                                  <p>View your report when it is ready.</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </Slider>
                      </div>
                    )}

                    {activeTab === 4 && (
                      <div>
                        {b2cLoading ? (
                          <p role="status">Loading FAQs...</p>
                        ) : b2cError ? (
                          <p className="text-danger" role="alert">
                            {b2cError}
                          </p>
                        ) : b2c?.faqs?.length ? (
                          <div
                            key={requestKey}
                            className="accordion p-0"
                            id={`b2c-faq-${itemId}`}
                          >
                            {b2c.faqs.map((faq, index) => {
                              const headingId = `b2c-heading-${itemId}-${index}`;
                              const collapseId = `b2c-collapse-${itemId}-${index}`;

                              return (
                                <div
                                  className="accordion-item"
                                  key={collapseId}
                                >
                                  <h2
                                    className="accordion-header"
                                    id={headingId}
                                  >
                                    <button
                                      type="button"
                                      className={`accordion-button ${index === 0 ? "" : "collapsed"
                                        }`}
                                      data-bs-toggle="collapse"
                                      data-bs-target={`#${collapseId}`}
                                      aria-expanded={index === 0}
                                      aria-controls={collapseId}
                                    >
                                      {faq.question}
                                    </button>
                                  </h2>

                                  <div
                                    id={collapseId}
                                    className={`accordion-collapse collapse ${index === 0 ? "show" : ""
                                      }`}
                                    aria-labelledby={headingId}
                                    data-bs-parent={`#b2c-faq-${itemId}`}
                                  >
                                    <div
                                      className="accordion-body"
                                      dangerouslySetInnerHTML={{
                                        __html: faq.answer,
                                      }}
                                    />
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        ) : (
                          <p>No FAQs available.</p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div id="city-pricing" className="city-pricing">
                <h3>{details.test_name} Pricing</h3>
                <div className="table-reponsive text-nowrap">
                  <div className="city-price-table">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>City Name</th>
                          <th>Price (₹)</th>
                        </tr>
                      </thead>

                      <tbody>
                        <tr>
                          <td>
                            {details.test_name} in{" "}
                            <span>{current.locationName}</span>
                          </td>
                          <td>{formatPrice(price)}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                {/* <div className="city-box">
                  <div className="city-box-inn">
                    <h5>Price In</h5>
                  </div>
                  <div className="city-box-inn">
                    <h5>{current.locationName}</h5>
                  </div>
                  <div className="city-box-inn">
                    <h5>{formatPrice(price)}</h5>
                  </div>
                </div> */}
              </div>
            </div>
            <div className="col-lg-4">
              <div className="most-book">
                <h3>Most Frequently Book Test</h3>
                <div className="test-list">
                  <div className="test-card active">
                    <span className="test-name">{details.test_name}</span>
                    <div className="test-action">
                      <div className="price-group">
                        <span className="current-price">
                          {formatPrice(price)}{" "}
                          {hasDiscount && <del>{formatPrice(mrp)}</del>}
                        </span>
                      </div>
                      <button
                        type="button"
                        className="cart-btn"
                        aria-label={`Add ${details.test_name} to cart`}
                        onClick={handleAddToCart}
                      >
                        <i
                          className="fa-solid fa-cart-shopping"
                          aria-hidden="true"
                        ></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="side-img">
                <img src="/assets/images/sidebar-img.png" alt="" />
              </div>
              <div className="privacy">
                <h3>Privacy Policy</h3>
                <ul>
                  <li>We do not accept cash payments</li>
                  <li>All modes of online payment are accepted</li>
                  <li>
                    Refunds will be credited back to the source of payment
                    within 5-7 working days of order cancellation.
                  </li>
                  <li>All modes of online payment are accepted</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* <div id="related-test" className="related-test">
          <PopularTest section={2} />
        </div>
        <div id="related-pkg" className="related-pkg">
          <PopularPackage />
        </div> */}
        {(related?.items?.length ?? 0) > 0 && (
          <>
            <section
              id={isPackage ? "related-pkg" : "related-test"}
              className={`related-test${isPackage ? " ri-section--packages" : ""}`}
              aria-busy={!related}
            >
              <div className="container">
                <div className="top-title">
                  <div className="left-pnl">
                    <h2>{isPackage ? "Related Packages" : "Related Tests"}</h2>
                    <p>
                      Contact us for routine tests to specialized blood tests
                      and make your tomorrow healthy
                    </p>
                  </div>
                  <button className="expand-btn">
                    <span className="icon">
                      <img src="/assets/images/exp-btn.svg" alt="" />
                    </span>
                    <span className="btn-text">View More</span>
                  </button>
                </div>

                {!related ? (
                  <p role="status">Loading…</p>
                ) : related.error ? (
                  <p role="alert">{related.error}</p>
                ) : related.items.length === 0 ? (
                  <p>No related {isPackage ? "packages" : "tests"} found.</p>
                ) : (
                  <Slider
                    {...popular_slider}
                    className="is_slick_dot"
                    key={`${slidesToShow}`}
                  // slidesToShow={Math.min(isPackage ? 4 : 4, related.items.length)}
                  >
                    {related.items.map((item: any) => {
                      const rawPrice =
                        item.finalAmount ?? item.offerAmount ?? item.mrpAmount;
                      const amount =
                        rawPrice == null || String(rawPrice).trim() === ""
                          ? null
                          : Number(rawPrice);
                      const hasPrice =
                        amount !== null &&
                        Number.isFinite(amount) &&
                        amount >= 0;
                      const mrp = Number(item.mrpAmount);
                      const discount =
                        hasPrice && Number.isFinite(mrp) && mrp > amount
                          ? Math.round((1 - amount / mrp) * 100)
                          : 0;

                      const groups = Array.isArray(item.groupNames)
                        ? item.groupNames
                        : [];
                      const href = {
                        pathname: "/investigation-details",
                        query: {
                          item_id: String(item.id),
                          product_type: isPackage ? "package" : "test",
                          group: String(relatedGroup),
                        },
                      };

                      return (
                        <div className="cmn_padding" key={item.id}>
                          {isPackage ? (
                            <>
                              <article
                                className={`ri-card ${isPackage ? "pack-card" : "test-box"}`}
                              >
                                {isPackage ? (
                                  <Link
                                    href={href}
                                    className="image-section"
                                    aria-label={`View ${item.test_name}`}
                                  >
                                    <div className="img">
                                      <img
                                        src="/assets/images/pack-img.png"
                                        alt=""
                                        loading="lazy"
                                      />
                                      {item.test_code && (
                                        <div className="img-lbl">
                                          {item.test_code}
                                        </div>
                                      )}
                                    </div>
                                    <div className="popular-badge">
                                      <img
                                        alt=""
                                        src="/assets/images/fire.svg"
                                      />
                                      <h6>Most Popular</h6>
                                    </div>
                                  </Link>
                                ) : (
                                  <div className="ri-banner">Related Test</div>
                                )}

                                <div className="ri-body">
                                  <h2 className="title">
                                    <Link href={href}>
                                      <span>{item.test_name}</span>
                                    </Link>
                                  </h2>

                                  {isPackage ? (
                                    <>
                                      <div className="contains-row">
                                        <h6>Contains</h6>
                                        <div className="test-count">
                                          <img
                                            alt=""
                                            src="/assets/images/laboratory.svg"
                                          />
                                          <p>
                                            {item.testCount == null
                                              ? "Not specified"
                                              : `${item.testCount} ${item.testCount === 1 ? "Test" : "Tests"}`}
                                          </p>
                                        </div>
                                      </div>
                                      {groups.length > 0 && (
                                        <div className="tags">
                                          {groups
                                            .slice(0, 3)
                                            .map((group: any, index: any) => (
                                              <span
                                                className="tag"
                                                key={`${group}-${index}`}
                                              >
                                                {group}
                                              </span>
                                            ))}
                                          {groups.length > 3 && (
                                            <span className="tag">
                                              +{groups.length - 3} more
                                            </span>
                                          )}
                                        </div>
                                      )}
                                    </>
                                  ) : (
                                    item.description && (
                                      <p className="ri-description">
                                        {item.description}
                                      </p>
                                    )
                                  )}

                                  <div className="info-section">
                                    <div className="info-box">
                                      <span className="info-icon">
                                        <img
                                          src="/assets/images/microscope.svg"
                                          alt=""
                                        />
                                      </span>
                                      <div className="info-text">
                                        <h6>
                                          Home Collection
                                          <span>
                                            {item.homeCollection === true
                                              ? "Available"
                                              : item.homeCollection === false
                                                ? "Unavailable"
                                                : "Not specified"}
                                          </span>
                                        </h6>
                                      </div>
                                    </div>
                                    <div className="info-box">
                                      <span className="info-icon">
                                        <img
                                          src="/assets/images/calender.svg"
                                          alt=""
                                        />
                                      </span>
                                      <div className="info-text">
                                        <h6>
                                          Report
                                          <span>
                                            {formatTat(item.tat?.normalTat)}
                                          </span>
                                        </h6>
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                <div className="price-section">
                                  <div className="flex-wrap">
                                    <div className="pr-sec">
                                      <h5 className="price">
                                        {hasPrice
                                          ? formatPrice(amount)
                                          : "See price"}
                                      </h5>
                                    </div>
                                    {discount > 0 && (
                                      <span className="discount">
                                        Save {discount}%
                                      </span>
                                    )}
                                  </div>
                                  <Link href={href} className="cmn_btn">
                                    View Details
                                  </Link>
                                </div>
                              </article>
                            </>
                          ) : (
                            item.description && (
                              <>
                                <div className="item" key={item.id}>
                                  <div className="test-box">
                                    <div className="top-pnl">
                                      <img
                                        src="/assets/images/fire.svg"
                                        alt=""
                                      />
                                      <h6>
                                        By Lungs Organs
                                        {/* {filterType === "mostpopular"
                                ? "Most Popular"
                                : selectedOrgan?.name || "Test"} */}
                                      </h6>
                                    </div>

                                    <div className="wh-block">
                                      <Link
                                        href={{
                                          pathname: "/investigation-details",
                                          query: {
                                            product_type: "test",
                                            item_id: String(item.id),
                                          },
                                        }}
                                        // className="inn-pnl"
                                        style={{
                                          display: "block",
                                          color: "inherit",
                                          textDecoration: "none",
                                        }}
                                      >
                                        <div className="inn-pnl">
                                          <h2>
                                            <span>{item.test_name}</span>
                                          </h2>

                                          <p>
                                            {item.description ||
                                              "No description available"}
                                          </p>

                                          {/* Report TAT */}
                                          <div className="info">
                                            <div className="left">
                                              <img
                                                src="/assets/images/report.svg"
                                                alt=""
                                              />

                                              <h6>Report Available</h6>
                                            </div>

                                            <div className="right">
                                              <span className="days">
                                                {formatTat(item.tat?.normalTat)}
                                              </span>
                                            </div>
                                          </div>

                                          {/* Availability */}
                                          <div className="info">
                                            <div className="left">
                                              <img
                                                src="/assets/images/ava.svg"
                                                alt=""
                                              />

                                              <h6>Available</h6>
                                            </div>

                                            <div className="right">
                                              {item.homeCollection && (
                                                <span className="lab">
                                                  <img
                                                    src="/assets/images/home.svg"
                                                    alt=""
                                                  />
                                                  Home
                                                </span>
                                              )}
                                            </div>
                                          </div>
                                        </div>

                                        <div className="btm-pnl">
                                          {/* <div className="d-flex align-items-center gap-2">
                                <span className="price">
                                  ₹{Number(test.mrpAmount || 0).toFixed(2)}
                                </span>
                              </div> */}
                                          <div className="d-flex align-items-center gap-2">
                                            {item.offerAmount ? (
                                              <>
                                                <span
                                                  className="price"
                                                  style={{
                                                    color: "#111",
                                                    fontWeight: 700,
                                                  }}
                                                >
                                                  ₹
                                                  {Number(
                                                    item.offerAmount,
                                                  ).toFixed(2)}{" "}
                                                  <del>
                                                    ₹
                                                    {Number(
                                                      item.mrpAmount || 0,
                                                    ).toFixed(2)}
                                                  </del>
                                                </span>

                                                {/* <span
                                      style={{
                                        color: "#e53935",
                                        textDecoration: "line-through",
                                        fontSize: "14px",
                                      }}
                                    >
                                      ₹{Number(test.mrpAmount || 0).toFixed(2)}
                                    </span> */}
                                              </>
                                            ) : (
                                              <span className="price">
                                                ₹
                                                {Number(
                                                  item.mrpAmount || 0,
                                                ).toFixed(2)}
                                              </span>
                                            )}
                                          </div>

                                          {/* <button type="button" className="cmn_btn">
                                Add to Cart
                              </button> */}
                                          <button
                                            type="button"
                                            className="cmn_btn"
                                            onClick={() =>
                                              openPatientModal({
                                                id: item.id,
                                                name: item.test_name,
                                                productType: "test",
                                                // price: item.mrpAmount,
                                              })
                                            }
                                          >
                                            Add to Cart
                                          </button>
                                        </div>
                                      </Link>
                                    </div>
                                  </div>
                                </div>
                              </>
                            )
                          )}
                        </div>
                      );
                    })}
                  </Slider>
                )}
              </div>
            </section>
          </>
        )}

        <div id="blog" className="blog">
          <Blog />
        </div>
        <div id="feedback" className="feedback">
          <Testimonial />
        </div>
        <div className="test-book">
          <BookWith />
        </div>
        <Faq />
      </section>

      {/* Request Call Back Content */}
      <div
        className={`cmn-backdrop request-call-back ${isRequestCallOpen ? "active" : ""}`}
        onClick={handleCloseRequestCall}
      >
        <div className="inn" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className="closeBtn"
            onClick={handleCloseRequestCall}
            aria-label="Close"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
          <div className="header">
            <h4>Request a Callback</h4>
            <p>Our health advisors will connect to understand your needs.</p>
          </div>
          <form>
            <label>Enter Name</label>
            <input type="text" placeholder="Enter Your Name" className="form-control mb-3" />
            <label>Mobile Number</label>
            <input type="text" placeholder="Enter 10 digit mobile number" className="form-control mb-3" />
          </form>
          <button className="cmn_btn w-100">Get a Callback</button>
        </div>
      </div>
      {/* Request Call Back Content */}

    </div>
  );
}

export default function InvestigationDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="container py-5" role="status">
          Loading investigation details…
        </div>
      }
    >
      <TestDetail />
    </Suspense>
  );
}
