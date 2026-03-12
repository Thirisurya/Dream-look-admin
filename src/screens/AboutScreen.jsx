import React from 'react';
import Meta from '../components/Meta';
import './AboutScreen.css';

const AboutScreen = () => {
    return (
        <div className="about-container">
            <Meta title="About Us - Dream Look" />
            <div className="about-hero">
                <h1>About Dream Look</h1>
                <p>Redefining Men's Fashion with Style and Elegance</p>
            </div>
            <div className="about-content">
                <div className="about-section">
                    <h2>Our Story</h2>
                    <p>
                        Dream Look started with a simple vision: to empower men to look and feel their best.
                        We believe that fashion is not just about clothes; it's about expression, confidence, and identity.
                        From humble beginnings, we have curated a collection that speaks to the modern man—sophisticated,
                        dynamic, and timeless.
                    </p>
                </div>
                <div className="about-section">
                    <h2>Our Mission</h2>
                    <p>
                        Our mission is to provide high-quality, stylish apparel that fits every occasion.
                        Whether you are dressing for a boardroom meeting, a casual weekend, or a special evening,
                        Dream Look has something for you. We prioritize quality fabrics, impeccable fits, and designs that endure.
                    </p>
                </div>
                <div className="about-values">
                    <div className="value-card">
                        <h3>Quality</h3>
                        <p>We never compromise on the materials and craftsmanship of our products.</p>
                    </div>
                    <div className="value-card">
                        <h3>Style</h3>
                        <p>We stay ahead of trends while honoring classic aesthetics.</p>
                    </div>
                    <div className="value-card">
                        <h3>Customer First</h3>
                        <p>Your satisfaction is our top priority. We are here to serve you.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutScreen;
