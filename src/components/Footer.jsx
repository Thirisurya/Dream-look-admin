import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-links">
                    <Link to="/">Home</Link>
                    <Link to="/collection">Collection</Link>
                    <Link to="/about">About</Link>
                    <Link to="/contact">Contact</Link>
                </div>
                <p>Copyright &copy; {new Date().getFullYear()} Dream Look Men Stylish Hub</p>
            </div>
        </footer>
    );
};

export default Footer;
