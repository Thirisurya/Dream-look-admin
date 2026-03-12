import React, { useState } from 'react';
import { FaEdit, FaTrash, FaPlus, FaSearch } from 'react-icons/fa';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useGetProductsQuery, useDeleteProductMutation } from '../slices/productsApiSlice';
import Paginate from '../components/Paginate';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import { useToast } from '../components/ui/Toast';
import './AdminScreen.css';

const ProductListScreen = () => {
    const { pageNumber } = useParams();
    const navigate = useNavigate();
    const { addToast } = useToast();
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [productToDelete, setProductToDelete] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');
    const [sortFilter, setSortFilter] = useState('latest');

    const { data, isLoading, error, refetch } = useGetProductsQuery({ 
        pageNumber, 
        keyword: searchTerm, 
        category: categoryFilter, 
        sort: sortFilter 
    });

    const [deleteProduct, { isLoading: loadingDelete }] = useDeleteProductMutation();

    const openDeleteModal = (product) => {
        setProductToDelete(product);
        setDeleteModalOpen(true);
    };

    const confirmDelete = async () => {
        if (productToDelete) {
            try {
                await deleteProduct(productToDelete._id).unwrap();
                addToast('Product deleted successfully', 'success');
                refetch();
                setDeleteModalOpen(false);
            } catch (err) {
                addToast(err?.data?.message || err.error, 'error');
            }
        }
    };

    const createProductHandler = () => {
        navigate('/admin/product/create');
    };

    // Client-side sort fallback if backend doesn't support 'sort'
    let filteredProducts = data?.products || [];
    filteredProducts = [...filteredProducts].sort((a, b) => {
        if (sortFilter === 'price_asc') return a.price - b.price;
        if (sortFilter === 'price_desc') return b.price - a.price;
        return new Date(b.createdAt) - new Date(a.createdAt); // latest by default
    });

    return (
        <div className="admin-container">
            <div className="header-actions">
                <div>
                    <h1>Product Management</h1>
                    <p style={{ color: '#64748b', margin: '0.25rem 0 0 0', fontSize: '0.95rem' }}>Manage your store inventory and catalogs</p>
                </div>
                <Button variant="primary" onClick={createProductHandler}>
                    <FaPlus /> Create Product
                </Button>
            </div>



            <div className="filter-bar">
                <div style={{ position: 'relative', flex: 1, maxWidth: '300px' }}>
                    <FaSearch style={{ position: 'absolute', left: '12px', top: '10px', color: '#94a3b8' }} />
                    <input 
                        type="text" 
                        placeholder="Search products..." 
                        className="search-input" 
                        style={{ paddingLeft: '2.5rem', width: '100%', boxSizing: 'border-box' }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <select className="filter-select" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                    <option value="">All Categories</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Clothing">Clothing</option>
                </select>
                <select className="filter-select" value={sortFilter} onChange={(e) => setSortFilter(e.target.value)}>
                    <option value="latest">Sort: Latest</option>
                    <option value="price_asc">Price: Low to High</option>
                    <option value="price_desc">Price: High to Low</option>
                </select>
            </div>

            {isLoading ? (
                <div className="loading-spinner">Loading products...</div>
            ) : error ? (
                <div className="error-message">{error?.data?.message || error.error}</div>
            ) : (
                <>
                    <div className="table-card table-responsive">
                        <div className="table-card-header">
                            <h2>All Products</h2>
                            <span style={{ fontSize: '0.85rem', color: '#64748b' }}>{filteredProducts.length} Items</span>
                        </div>
                        <table className="table" style={{ minWidth: '800px' }}>
                            <thead>
                                <tr>
                                    <th style={{ width: '40%' }}>Product</th>
                                    <th>Price</th>
                                    <th>Status</th>
                                    <th>Category</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredProducts.map((product) => (
                                    <tr key={product._id}>
                                        <td className="td-product">
                                            <img src={product.image} alt={product.name} className="product-thumbnail" />
                                            <div>
                                                <div className="product-name-bold">{product.name}</div>
                                                <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{product.brand}</div>
                                            </div>
                                        </td>
                                        <td className="product-revenue">₹{product.price.toFixed(2)}</td>
                                        <td>
                                            {product.countInStock > 0 ? (
                                                <span className="badge badge-success">In Stock ({product.countInStock})</span>
                                            ) : (
                                                <span className="badge badge-danger">Out of Stock</span>
                                            )}
                                        </td>
                                        <td>{product.category}</td>
                                        <td>
                                            <div className="table-actions">
                                                <Link to={`/admin/product/${product._id}/edit`} className="icon-btn icon-btn-view" title="Edit Product">
                                                    <FaEdit />
                                                </Link>
                                                <button
                                                    className="icon-btn icon-btn-delete"
                                                    title="Delete Product"
                                                    onClick={() => openDeleteModal(product)}
                                                >
                                                    <FaTrash />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {/* Only show pagination if not filtering client-side */}
                    {!searchTerm && <Paginate pages={data.pages} page={data.page} isAdmin={true} />}
                </>
            )}

            <Modal
                isOpen={deleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                title="Delete Product"
                footer={
                    <>
                        <Button variant="secondary" onClick={() => setDeleteModalOpen(false)}>Cancel</Button>
                        <Button variant="accent" onClick={confirmDelete} loading={loadingDelete}>Delete</Button>
                    </>
                }
            >
                <p>Are you sure you want to delete <strong>{productToDelete?.name}</strong>? This action cannot be undone.</p>
            </Modal>
        </div>
    );
};

export default ProductListScreen;
