import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Product from '../components/Product';
import Paginate from '../components/Paginate';
import Meta from '../components/Meta';
import FilterSidebar from '../components/FilterSidebar';
import { useGetProductsQuery } from '../slices/productsApiSlice';
import './CollectionScreen.css';

const CollectionScreen = () => {
    const { keyword, pageNumber } = useParams();
    const [filters, setFilters] = useState({});

    // Construct query parameters
    const queryParams = {
        keyword,
        pageNumber,
        ...filters
    };

    // Convert array filters to comma-separated strings for the backend
    Object.keys(queryParams).forEach(key => {
        if (Array.isArray(queryParams[key]) && queryParams[key].length > 0) {
            queryParams[key] = queryParams[key].join(',');
        } else if (Array.isArray(queryParams[key]) && queryParams[key].length === 0) {
            delete queryParams[key]; // Remove empty arrays
        }
    });

    const { data, isLoading, error } = useGetProductsQuery(queryParams);

    return (
        <div className="collection-page">
            <FilterSidebar filters={filters} setFilters={setFilters} />

            <div className="collection-content">
                <div className="collection-header">
                    <h1 className="collection-title">
                        {keyword ? `Search Results: "${keyword}"` : 'Our Collection'}
                        {data && <span>{data.products.length} Products Found</span>}
                        {/* data.products.length might be page length, data.count would be better if API returned total count */}
                    </h1>
                </div>

                {isLoading ? (
                    <h2>Loading...</h2>
                ) : error ? (
                    <div style={{ color: 'red' }}>{error?.data?.message || error.error}</div>
                ) : (
                    <>
                        <Meta title="Collection - Dream Look" />
                        {data.products.length === 0 ? (
                            <div className="no-products">
                                <h3>No products found matching these filters.</h3>
                                <Link to="/collection" onClick={() => setFilters({})}>Clear Filters</Link>
                            </div>
                        ) : (
                            <div className="products-grid">
                                {data.products.map((product) => (
                                    <div key={product._id} className="product-item">
                                        <Product product={product} />
                                    </div>
                                ))}
                            </div>
                        )}
                        <Paginate pages={data.pages} page={data.page} keyword={keyword ? keyword : ''} isAdmin={false} />
                    </>
                )}
            </div>
        </div>
    );
};

export default CollectionScreen;
