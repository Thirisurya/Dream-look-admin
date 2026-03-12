import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useToast } from '../components/ui/Toast';
import CheckoutSteps from '../components/CheckoutSteps';
import { useCreateOrderMutation } from '../slices/ordersApiSlice';
import { clearCartItems } from '../slices/cartSlice';
import Button from '../components/ui/Button';
import './PlaceOrderScreen.css';

const PlaceOrderScreen = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const cart = useSelector((state) => state.cart);
    const { addToast } = useToast();

    const [createOrder, { isLoading, error }] = useCreateOrderMutation();

    useEffect(() => {
        if (!cart.shippingAddress.address) {
            navigate('/shipping');
        } else if (!cart.paymentMethod) {
            navigate('/payment');
        }
    }, [cart.paymentMethod, cart.shippingAddress.address, navigate]);

    const placeOrderHandler = async () => {
        try {
            const res = await createOrder({
                orderItems: cart.cartItems.map((item) => ({
                    ...item,
                    product: item._id,
                    _id: undefined
                })),
                shippingAddress: cart.shippingAddress,
                paymentMethod: cart.paymentMethod,
                itemsPrice: cart.itemsPrice,
                shippingPrice: cart.shippingPrice,
                taxPrice: cart.taxPrice,
                totalPrice: cart.totalPrice,
            }).unwrap();

            dispatch(clearCartItems());
            navigate(`/order/${res._id}`);
            addToast('Order placed successfully', 'success');
        } catch (err) {
            addToast(err?.data?.message || err.error, 'error');
        }
    };

    return (
        <div className="placeorder-container">
            <CheckoutSteps step1 step2 step3 step4 />
            <div className="placeorder-content">
                <div className="placeorder-main">
                    <div className="list-group-item">
                        <h2>Shipping</h2>
                        <p>
                            <strong>Address: </strong>
                            {cart.shippingAddress.address}, {cart.shippingAddress.city}{' '}
                            {cart.shippingAddress.postalCode}, {cart.shippingAddress.country}
                        </p>
                    </div>

                    <div className="list-group-item">
                        <h2>Payment Method</h2>
                        <strong>Method: </strong>
                        {cart.paymentMethod}
                    </div>

                    <div className="list-group-item">
                        <h2>Order Items</h2>
                        {cart.cartItems.length === 0 ? (
                            <p>Your cart is empty</p>
                        ) : (
                            <div className="order-items-list">
                                {cart.cartItems.map((item, index) => (
                                    <div key={index} className="order-item">
                                        <div className="item-image">
                                            <img src={item.image} alt={item.name} />
                                        </div>
                                        <div className="item-name">
                                            <Link to={`/product/${item._id}`}>
                                                {item.name}
                                            </Link>
                                        </div>
                                        <div className="item-calc">
                                            {item.qty} x ₹{item.price} = ₹{(item.qty * item.price).toFixed(2)}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <div className="placeorder-summary">
                    <div className="card summary-card">
                        <h2>Order Summary</h2>
                        <div className="summary-row">
                            <span>Items</span>
                            <span>₹{cart.itemsPrice}</span>
                        </div>
                        <div className="summary-row">
                            <span>Shipping</span>
                            <span>₹{cart.shippingPrice}</span>
                        </div>
                        <div className="summary-row">
                            <span>Tax</span>
                            <span>₹{cart.taxPrice}</span>
                        </div>
                        <div className="summary-row total">
                            <span>Total</span>
                            <span>₹{cart.totalPrice}</span>
                        </div>

                        {error && <div className="error-message">{error?.data?.message || error.error}</div>}

                        <div className="summary-action">
                            <Button
                                fullWidth
                                disabled={cart.cartItems.length === 0}
                                onClick={placeOrderHandler}
                                loading={isLoading}
                            >
                                Place Order
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlaceOrderScreen;
