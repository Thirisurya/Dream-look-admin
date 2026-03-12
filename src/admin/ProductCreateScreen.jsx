import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCreateProductMutation } from '../slices/productsApiSlice';
import { useToast } from '../components/ui/Toast';
import { useSelector } from 'react-redux';
import { FaPlus, FaCloudUploadAlt } from 'react-icons/fa';
import { BASE_URL } from '../constants';
import './ProductCreateScreen.css';

const UPLOAD_URL = `${BASE_URL}/api/upload`;

const ProductCreateScreen = () => {
    const navigate = useNavigate();
    const { addToast } = useToast();
    const { userInfo } = useSelector((state) => state.auth);

    const [createProduct, { isLoading }] = useCreateProductMutation();

    const [images, setImages] = useState([null, null, null, null]);
    const [uploadingObj, setUploadingObj] = useState({});

    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('');
    const [subCategory, setSubCategory] = useState('');
    const [price, setPrice] = useState('');
    const [discount, setDiscount] = useState('');
    const [brand, setBrand] = useState('Dream Look');
    const [color, setColor] = useState('');
    const [countInStock, setCountInStock] = useState('100');
    const [sizes, setSizes] = useState([]);
    const [isBestseller, setIsBestseller] = useState(false);

    const availableSizes = ['S', 'M', 'L', 'XL', 'XXL'];

    const toggleSize = (size) => {
        if (sizes.includes(size)) {
            setSizes(sizes.filter((s) => s !== size));
        } else {
            setSizes([...sizes, size]);
        }
    };

    const uploadFileHandler = async (e, index) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('image', file);

        setUploadingObj(prev => ({ ...prev, [index]: true }));
        try {
            const res = await fetch(UPLOAD_URL, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${userInfo.token}`,
                },
                body: formData,
            });

            if (!res.ok) throw new Error('Upload failed');

            const data = await res.json();
            
            const newImages = [...images];
            newImages[index] = data.image; // Assume data.image contains URL
            setImages(newImages);

            addToast('Image uploaded successfully!', 'success');
        } catch (err) {
            addToast(err.message || 'Image upload failed', 'error');
        } finally {
            setUploadingObj(prev => ({ ...prev, [index]: false }));
        }
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        
        // Validation
        if (!name || !description || !category || !subCategory || !price) {
            addToast('Please fill all required fields', 'error');
            return;
        }

        const validImages = images.filter(img => img !== null);
        if (validImages.length === 0) {
            addToast('Please upload at least one image', 'error');
            return;
        }

        // Construct product data
        const productData = {
            name,
            description,
            category,
            type: subCategory, // using 'type' field from schema for subcategory
            price: Number(price),
            discount: Number(discount) || 0,
            color,
            sizes,
            image: validImages[0], // first image as main
            images: validImages, // all images
            brand,
            countInStock: Number(countInStock) || 0,
            badges: isBestseller ? ['Bestseller'] : [],
        };

        try {
            await createProduct(productData).unwrap();
            addToast('Product Created Successfully', 'success');
            navigate('/admin/productlist');
        } catch (err) {
            addToast(err?.data?.message || err.error || 'Failed to create product', 'error');
        }
    };

    const resetHandler = () => {
        setName('');
        setDescription('');
        setCategory('');
        setSubCategory('');
        setPrice('');
        setDiscount('');
        setColor('');
        setBrand('Dream Look');
        setCountInStock('100');
        setSizes([]);
        setIsBestseller(false);
        setImages([null, null, null, null]);
    };

    return (
        <div className="admin-container add-product-container">
            <div className="add-product-header">
                <h2>ADD NEW PRODUCT</h2>
                <span className="inventory-label">Dream Look Inventory</span>
            </div>

            <form onSubmit={submitHandler} className="add-product-form">
                <div className="form-section">
                    <h3 className="section-title">1. UPLOAD PRODUCT IMAGES</h3>
                    <div className="image-upload-grid">
                        {[0, 1, 2, 3].map((index) => (
                            <div key={index} className="image-upload-box">
                                {images[index] ? (
                                    <div className="uploaded-image-preview">
                                        <img src={images[index]} alt={`preview-${index}`} />
                                        <button 
                                            type="button" 
                                            className="remove-img-btn"
                                            onClick={() => {
                                                const newImgs = [...images];
                                                newImgs[index] = null;
                                                setImages(newImgs);
                                            }}
                                        >
                                            &times;
                                        </button>
                                    </div>
                                ) : (
                                    <>
                                        <input
                                            type="file"
                                            id={`image-upload-${index}`}
                                            onChange={(e) => uploadFileHandler(e, index)}
                                            accept="image/png, image/jpeg"
                                            className="file-input"
                                            disabled={uploadingObj[index]}
                                        />
                                        <label htmlFor={`image-upload-${index}`} className="upload-label">
                                            {uploadingObj[index] ? (
                                                <div className="upload-loader"></div>
                                            ) : (
                                                <>
                                                    <FaCloudUploadAlt className="upload-icon" />
                                                    <span>Upload</span>
                                                </>
                                            )}
                                        </label>
                                    </>
                                )}
                            </div>
                        ))}
                    </div>
                    <p className="upload-hint">Supported formats: JPG, PNG. Recommended size: 500x500px.</p>
                </div>

                <div className="divider" />

                <div className="form-section">
                    <h3 className="section-title">2. PRODUCT INFORMATION</h3>
                    
                    <div className="form-group">
                        <label>Product Name</label>
                        <input
                            type="text"
                            placeholder="e.g. Men's Cotton T-Shirt"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="form-control"
                        />
                    </div>

                    <div className="form-group">
                        <label>Description</label>
                        <textarea
                            placeholder="Describe the product material, fit, and style..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="form-control"
                            rows="4"
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Brand</label>
                            <input
                                type="text"
                                placeholder="e.g. Dream Look"
                                value={brand}
                                onChange={(e) => setBrand(e.target.value)}
                                className="form-control"
                            />
                        </div>
                        <div className="form-group">
                            <label>Count In Stock</label>
                            <input
                                type="number"
                                placeholder="0"
                                value={countInStock}
                                onChange={(e) => setCountInStock(e.target.value)}
                                className="form-control"
                                min="0"
                            />
                        </div>
                        <div className="form-group">
                            <label>Base Color</label>
                            <input
                                type="text"
                                placeholder="e.g. Navy Blue"
                                value={color}
                                onChange={(e) => setColor(e.target.value)}
                                className="form-control"
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Category</label>
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="form-control select-control"
                            >
                                <option value="">Select Category</option>
                                <option value="Men">Men</option>
                                <option value="Women">Women</option>
                                <option value="Kids">Kids</option>
                                <option value="Accessories">Accessories</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Sub Category</label>
                            <select
                                value={subCategory}
                                onChange={(e) => setSubCategory(e.target.value)}
                                className="form-control select-control border-accent"
                            >
                                <option value="">Select Type</option>
                                <option value="T-Shirts">T-Shirts</option>
                                <option value="Shirts">Shirts</option>
                                <option value="Jeans">Jeans</option>
                                <option value="Jackets">Jackets</option>
                                <option value="Dresses">Dresses</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Price</label>
                            <div className="price-input-wrapper">
                                <span className="currency-symbol">$</span>
                                <input
                                    type="number"
                                    placeholder="0.00"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    className="form-control price-control"
                                    step="0.01"
                                    min="0"
                                />
                            </div>
                        </div>
                        <div className="form-group">
                            <label>Discount (%)</label>
                            <div className="price-input-wrapper">
                                <span className="currency-symbol">%</span>
                                <input
                                    type="number"
                                    placeholder="0"
                                    value={discount}
                                    onChange={(e) => setDiscount(e.target.value)}
                                    className="form-control price-control"
                                    min="0"
                                    max="100"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Available Sizes</label>
                        <div className="sizes-container">
                            {availableSizes.map((size) => (
                                <button
                                    key={size}
                                    type="button"
                                    className={`size-btn ${sizes.includes(size) ? 'active' : ''}`}
                                    onClick={() => toggleSize(size)}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="form-group checkbox-group">
                        <label className="checkbox-label">
                            <input
                                type="checkbox"
                                checked={isBestseller}
                                onChange={(e) => setIsBestseller(e.target.checked)}
                            />
                            <span>Add to <strong>Bestseller</strong> Collection</span>
                        </label>
                    </div>

                    <div className="form-actions">
                        <button type="button" className="btn-reset" onClick={resetHandler}>
                            Reset
                        </button>
                        <button type="submit" className="btn-submit" disabled={isLoading}>
                            {isLoading ? 'CREATING...' : <><span className="plus-icon">&oplus;</span> ADD PRODUCT</>}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default ProductCreateScreen;
