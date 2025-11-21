import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const ProductItem = ({ product }) => {
    const { addToCart } = useContext(CartContext);

    const formatPrice = (price) => {
        return price.toLocaleString('vi-VN') + ' VNĐ';
    };

    return (
        <div className="product-item">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p className="price">{formatPrice(product.price)}</p>
            <button onClick={() => addToCart(product)}>Thêm vào Giỏ hàng</button>
        </div>
    );
};

export default ProductItem;