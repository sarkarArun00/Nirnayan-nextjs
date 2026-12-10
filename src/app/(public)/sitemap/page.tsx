"use client";
import Link from "next/link";
import './page.css';

const menuData = [
    {
        id: "company",
        label: "Company",
        icon: "fa-building",
        description: "Discover our journey, people, career opportunities, and how to connect with us.",
        content: [
            { label: "About Us", link: "/about-us" },
            { label: "Our Team", link: "/our-team" },
            { label: "Careers With Us", link: "/career", badge: "Hiring" },
            { label: "Contact Us", link: "/contact-us" },
        ],
    },
    {
        id: "laboratory",
        label: "Laboratory",
        icon: "fa-microscope",
        description: "Explore our laboratory departments, accreditations, and quality standards.",
        content: [
            { label: "Department", link: "/departments" },
            { label: "Accreditation", link: "/accreditation", badge: "Certified" },
            { label: "Quality Control", link: "/quality-control" },
            { label: "Associations", link: "/associations" },
        ],
    },
    {
        id: "quick-link",
        label: "Quick Links",
        icon: "fa-link",
        description: "Quick access to essential services and helpful information.",
        content: [
            { label: "Book Appointment", link: "/" },
            { label: "Download Reports", link: "/" },
            { label: "FAQs", link: "/faq" },
            { label: "Our Media", link: "/our-media" },
        ],
    },
    {
        id: "patients",
        label: "Patients",
        icon: "fa-heart-pulse",
        description: "Book tests, find nearby centres, and explore our diagnostic services.",
        content: [
            { label: "Find a Centre", link: "/find-center", badge: "Locator" },
            // { label: "Test Reference", link: "/test-reference" },
            { label: "Test List", link: "/test-list" },
            { label: "Packages List", link: "/our-package", badge: "Popular" },
        ],
    },
    {
    id: "legal",
    label: "Legal",
    icon: "fa-scale-balanced",
    description: "Read our policies, terms, and important information about using Nirnayan Healthcare services.",
    content: [
        { label: "Terms and Conditions", link: "/terms-condition" },
        { label: "Privacy Policy", link: "/privacy-policy" },
        { label: "Disclaimer & Cookie Policy", link: "/disclaimer-cookie" },
        { label: "Refund and Cancellation", link: "/refund-cancellation" },
    ],
},
];

export default function page() {
    const totalPages = menuData.reduce(
        (total, section) => total + section.content.length,
        0
    );

    return (
        <section className="sitemap-section">
            <div className="container">
                <div className="sitemap-intro">
                    <h6>Explore Nirnayan</h6>
                    <h1>Find Your Way Around Nirnayan</h1>
                    <p>
                        Find everything you need in one place. Explore our company,
                        laboratory services, patient resources, and useful links to
                        quickly access the information you're looking for.
                    </p>
                </div>
                {/* Sitemap Root */}
                <div className="sitemap-root-wrap">
                    <div className="sitemap-root">
                        <span className="root-logo">NH</span>
                        <div className="root-content">
                            <h3>Nirnayan Healthcare</h3>
                            <p>{menuData.length} Primary Sections <span>•</span> {totalPages} Total Pages</p>
                        </div>
                    </div>
                    <span className="root-connector"></span>
                </div>

                {/* Section Heading */}
                <div className="sitemap-heading">
                    <h2>CORE DIRECTORIES &amp; HUBS</h2>
                    <p>Click any link to navigate</p>
                </div>

                {/* Sitemap Cards */}
                <div className="row g-4 sitemap-row">
                    {menuData.map((section) => (
                        <div className="col-xl-4 col-md-6 col-12" key={section.id}>
                            <div className="sitemap-card">
                                <div className="sitemap-card-head">
                                    <span className="sitemap-icon">
                                        <i className={`fa-solid ${section.icon}`}></i>
                                    </span>
                                    <div className="sitemap-card-title">
                                        <h3>{section.label}</h3>
                                        <span>{section.content.length} sub-pages</span>
                                    </div>
                                </div>
                                <p className="sitemap-description">
                                    {section.description}
                                </p>
                                <div className="sitemap-divider"></div>
                                <ul className="sitemap-links">
                                    {section.content.map((item) => (
                                        <li key={item.label}>
                                            <Link href={item.link}>
                                                <span className="sitemap-link-name">
                                                    {item.label}
                                                </span>
                                                {item.badge && (
                                                    <span className="sitemap-badge">
                                                        {item.badge}
                                                    </span>
                                                )}
                                                <i className="fa-solid fa-arrow-up-right-from-square sitemap-link-arrow"></i>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
