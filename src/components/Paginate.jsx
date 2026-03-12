import React from 'react';
import { Link } from 'react-router-dom';
import './Paginate.css';

const Paginate = ({ pages, page, isAdmin = false, keyword = '' }) => {
    return (
        pages > 1 && (
            <ul className="pagination">
                {[...Array(pages).keys()].map((x) => (
                    <li key={x + 1} className={`page-item ${x + 1 === page ? 'active' : ''}`}>
                        <Link
                            className="page-link"
                            to={
                                !isAdmin
                                    ? keyword
                                        ? `/search/${keyword}/page/${x + 1}`
                                        : `/page/${x + 1}`
                                    : `/admin/productlist/${x + 1}`
                            }
                        >
                            {x + 1}
                        </Link>
                    </li>
                ))}
            </ul>
        )
    );
};

export default Paginate;
