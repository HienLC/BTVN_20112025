import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const Header = ({ onNavigate }) => {
    const { cartState } = useContext(CartContext);
    const cartItemCount = cartState.cartItems.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <header className="header">
            <h1 onClick={() => onNavigate('products')}>React E-commerce</h1>
            <nav>
                <button onClick={() => onNavigate('products')}>Sản Phẩm</button>
                <button onClick={() => onNavigate('cart')}>
                    Giỏ Hàng ({cartItemCount})
                </button>
            </nav>
        </header>
    );
};

export default Header;