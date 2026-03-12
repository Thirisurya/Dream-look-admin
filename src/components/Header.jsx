import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { FaShoppingCart, FaUser, FaSignOutAlt } from 'react-icons/fa';
import { logout } from '../slices/authSlice';
import SearchBox from './SearchBox';
import './Header.css';

const Header = () => {
    const { cartItems } = useSelector((state) => state.cart);
    const { userInfo } = useSelector((state) => state.auth);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const logoutHandler = () => {
        dispatch(logout());
        navigate('/login');
    };

    return (
        <header className="header">
            <div className="container header-container">
                <div className="logo">
                    <Link to="/">DREAM LOOK</Link>
                </div>

                <nav className="main-nav">
                    <Link to="/" className="nav-link">Home</Link>
                    <Link to="/collection" className="nav-link">Collection</Link>
                    <Link to="/about" className="nav-link">About</Link>
                    <Link to="/contact" className="nav-link">Contact</Link>
                </nav>

                <SearchBox />

                <nav className="user-nav">
                    <ul className="nav-list">
                        <li className="nav-item">
                            <Link to="/cart" className="nav-link">
                                <FaShoppingCart />
                                {cartItems.length > 0 && (
                                    <span className="cart-badge">
                                        {cartItems.reduce((a, c) => a + c.qty, 0)}
                                    </span>
                                )}
                            </Link>
                        </li>
                        {userInfo ? (
                            <>
                                <li className="nav-item">
                                    <div className="dropdown">
                                        <span className="nav-link dropdown-toggle">{userInfo.name} <FaUser /></span>
                                        <div className="dropdown-menu">
                                            <Link to="/profile" className="dropdown-item">Profile</Link>
                                            <div className="dropdown-item" onClick={logoutHandler} style={{ cursor: 'pointer' }}>Logout</div>
                                        </div>
                                    </div>
                                </li>

                                {userInfo.isAdmin && (
                                    <li className="nav-item dropdown">
                                        <span className="nav-link dropdown-toggle">Admin</span>
                                        <div className="dropdown-menu">
                                            <Link to="/admin/dashboard" className="dropdown-item">Dashboard</Link>
                                            <Link to="/admin/userlist" className="dropdown-item">Users</Link>
                                            <Link to="/admin/productlist" className="dropdown-item">Products</Link>
                                            <Link to="/admin/orderlist" className="dropdown-item">Orders</Link>
                                        </div>
                                    </li>
                                )}
                            </>
                        ) : (
                            <li className="nav-item">
                                <Link to="/login" className="nav-link">
                                    <FaUser /> Sign In
                                </Link>
                            </li>
                        )}
                    </ul>
                </nav>
            </div>
        </header >
    );
};

export default Header;
