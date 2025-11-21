import React, { useState, useEffect, useContext } from 'react';
import ProductItem from './ProductItem';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        fetch('/products.json')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(data => {
                setProducts(data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Fetch error:", error);
                setError("Không thể tải danh sách sản phẩm.");
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <h2 style={{ textAlign: 'center' }}>Đang tải sản phẩm...</h2>;
    }

    if (error) {
        return <h2 style={{ textAlign: 'center', color: 'red' }}>{error}</h2>;
    }

    return (
        <div className="product-list">
            {products.map(product => (
                <ProductItem key={product.id} product={product} />
            ))}
        </div>
    );
};

export default ProductList;