import React, { useState, useContext } from 'react';
import { CartContext } from '../context/CartContext';

const CheckoutForm = ({ onNavigate }) => {
    const { cartState, total, clearCart } = useContext(CartContext);
    const [customerInfo, setCustomerInfo] = useState({
        name: '',
        phone: '',
        paymentMethod: 'Cash on Delivery'
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e) => {
        setCustomerInfo({ ...customerInfo, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (cartState.cartItems.length === 0) {
            alert("Giỏ hàng trống, không thể đặt hàng.");
            return;
        }

        console.log('Thông tin đặt hàng:', customerInfo);
        console.log('Đơn hàng:', cartState.cartItems);

        setIsSubmitted(true);
        clearCart();
    };

    if (isSubmitted) {
        return (
            <div className="checkout-success">
                <p>Đơn hàng của bạn đã được xác nhận.</p>
                <p>Phương thức thanh toán: **{customerInfo.paymentMethod}**</p>
                <button onClick={() => onNavigate('products')}>Tiếp tục mua sắm</button>
            </div>
        );
    }

    if (cartState.cartItems.length === 0 && !isSubmitted) {
        return (
            <div className="checkout-empty">
                <h2>Giỏ Hàng Trống</h2>
                <p>Vui lòng thêm sản phẩm vào giỏ hàng trước khi thanh toán.</p>
                <button onClick={() => onNavigate('products')}>Trở lại Sản Phẩm</button>
            </div>
        );
    }

    return (
        <div className="checkout-form">
            <h2>Thanh Toán</h2>
            <p>Tổng giá trị: **{total.toLocaleString('vi-VN')} VNĐ**</p>
            <form onSubmit={handleSubmit}>
                <label>
                    Tên khách hàng:
                    <input type="text" name="name" value={customerInfo.name} onChange={handleChange} required />
                </label>
                <label>
                    Số điện thoại:
                    <input type="tel" name="phone" value={customerInfo.phone} onChange={handleChange} required />
                </label>
                <label>
                    Phương thức thanh toán:
                    <select name="paymentMethod" value={customerInfo.paymentMethod} onChange={handleChange}>
                        <option value="Cash on Delivery">Cash on Delivery (Thanh toán khi nhận hàng)</option>
                        <option value="Online Payment">Online Payment (Thanh toán trực tuyến)</option>
                    </select>
                </label>
                <button type="submit">Submit</button>
            </form>
        </div>
    );
};

export default CheckoutForm;