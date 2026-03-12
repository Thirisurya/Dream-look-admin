import React, { useState } from 'react';
import './ProductGallery.css';

const ProductGallery = ({ images, name }) => {
    const [selectedImage, setSelectedImage] = useState(images[0]);

    return (
        <div className="product-gallery">
            <div className="main-image">
                <img src={selectedImage} alt={name} />
            </div>
            {images.length > 1 && (
                <div className="thumbnail-list">
                    {images.map((img, index) => (
                        <div
                            key={index}
                            className={`thumbnail-item ${selectedImage === img ? 'active' : ''}`}
                            onClick={() => setSelectedImage(img)}
                        >
                            <img src={img} alt={`${name} ${index + 1}`} />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProductGallery;
