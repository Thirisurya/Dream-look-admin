import React from 'react';
import { Link } from 'react-router-dom';
import { useGetProductsQuery } from '../slices/productsApiSlice';
import { FaEdit, FaExclamationTriangle, FaCheckCircle } from 'react-icons/fa';
import './AdminScreen.css';

const InventoryScreen = () => {
    // Using page 1 for general inventory check. Backend search/pagination can be expanded here later
    const { data, isLoading, error } = useGetProductsQuery({ pageNumber: 1 });

    if (isLoading) return <div className="loading-spinner">Loading inventory...</div>;
    if (error) return <div className="error-message">Error loading inventory</div>;

    // Filter to show low stock at top
    const sortedProducts = [...data.products].sort((a, b) => a.countInStock - b.countInStock);

    return (
        <div className="admin-container">
            <div className="header-actions">
                <div>
                    <h1>Inventory Management</h1>
                    <p style={{ color: '#64748b', margin: '0.25rem 0 0 0', fontSize: '0.95rem' }}>Track stock movements and warehouse levels. Low stock items are highlighted.</p>
                </div>
            </div>

            <div className="table-card table-responsive" style={{ marginTop: '2rem' }}>
                <table className="table" style={{ minWidth: '800px' }}>
                    <thead>
                        <tr>
                            <th>Product Name</th>
                            <th>Stock Status</th>
                            <th>Quantity</th>
                            <th>Category</th>
                            <th>Update</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sortedProducts.map((product) => (
                            <tr key={product._id}>
                                <td style={{ fontWeight: '500', color: '#0f172a' }}>{product.name}</td>
                                <td>
                                    {product.countInStock <= 5 ? (
                                        <span className="badge badge-danger" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                            <FaExclamationTriangle /> Low Stock
                                        </span>
                                    ) : (
                                        <span className="badge badge-success" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                            <FaCheckCircle /> Healthy
                                        </span>
                                    )}
                                </td>
                                <td>
                                    <span style={{ 
                                        fontWeight: 'bold', 
                                        color: product.countInStock <= 5 ? '#ef4444' : '#10b981' 
                                    }}>
                                        {product.countInStock} Units
                                    </span>
                                </td>
                                <td>{product.category}</td>
                                <td>
                                    <Link to={`/admin/product/${product._id}/edit`} className="icon-btn icon-btn-view" title="Update Stock">
                                        <FaEdit />
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default InventoryScreen;
