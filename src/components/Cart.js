import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const Cart = ({ onNavigate }) => {
    const { cartState, removeFromCart, total } = useContext(CartContext);

    const formatPrice = (price) => {
        return price.toLocaleString('vi-VN') + ' VNĐ';
    };

    const totalQuantity = cartState.cartItems.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <div className="cart">
            <h2>Giỏ Hàng của Bạn</h2>
            {cartState.cartItems.length === 0 ? (
                <p>Giỏ hàng trống. Hãy thêm sản phẩm để mua sắm.</p>
            ) : (
                <>
                    <div className="cart-items">
                        {cartState.cartItems.map(item => (
                            <div key={item.id} className="cart-item">
                                <img src={item.image} alt={item.name} width="50" height="50" />
                                <div className="item-details">
                                    <h4>{item.name}</h4>
                                    <p>Giá: {formatPrice(item.price)}</p>
                                    <p>Số lượng: **{item.quantity}**</p>
                                    <p>Thành tiền: {formatPrice(item.price * item.quantity)}</p>
                                </div>
                                <button className="remove-button" onClick={() => removeFromCart(item.id)}>Remove</button>
                            </div>
                        ))}
                    </div>
                    <div className="cart-summary">
                        <h3>Tổng số lượng sản phẩm: **{totalQuantity}**</h3>
                        <h3>Tổng giá trị đơn hàng: **{formatPrice(total)}**</h3>
                        <button className="checkout-button" onClick={() => onNavigate('checkout')}>
                            Tiến hành Thanh toán
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default Cart;