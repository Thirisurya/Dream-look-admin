import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { saveShippingAddress } from '../slices/cartSlice';
import CheckoutSteps from '../components/CheckoutSteps';
import FormField from '../components/ui/FormField';
import Button from '../components/ui/Button';
import './FormScreen.css';

const ShippingSchema = Yup.object().shape({
    address: Yup.string().required('Address is required'),
    city: Yup.string().required('City is required'),
    postalCode: Yup.string().required('Postal Code is required'),
    country: Yup.string().required('Country is required'),
});

const ShippingScreen = () => {
    const cart = useSelector((state) => state.cart);
    const { shippingAddress } = cart;

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const submitHandler = (values) => {
        dispatch(saveShippingAddress(values));
        navigate('/payment');
    };

    const initialValues = {
        address: shippingAddress?.address || '',
        city: shippingAddress?.city || '',
        postalCode: shippingAddress?.postalCode || '',
        country: shippingAddress?.country || '',
    };

    return (
        <div className="form-container">
            <CheckoutSteps step1 step2 />
            <h1>Shipping</h1>
            <Formik
                initialValues={initialValues}
                validationSchema={ShippingSchema}
                onSubmit={submitHandler}
            >
                {({ isValid, dirty }) => (
                    <Form>
                        <FormField
                            label="Address"
                            name="address"
                            placeholder="Enter address"
                        />
                        <FormField
                            label="City"
                            name="city"
                            placeholder="Enter city"
                        />
                        <FormField
                            label="Postal Code"
                            name="postalCode"
                            placeholder="Enter postal code"
                        />
                        <FormField
                            label="Country"
                            name="country"
                            placeholder="Enter country"
                        />

                        <Button type="submit" fullWidth>
                            Continue
                        </Button>
                    </Form>
                )}
            </Formik>
        </div>
    );
};

export default ShippingScreen;
