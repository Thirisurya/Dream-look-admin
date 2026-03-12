import React from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import FormField from '../components/ui/FormField';
import Button from '../components/ui/Button';
import { useToast } from '../components/ui/Toast';
import './ContactScreen.css';

const ContactSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
    email: Yup.string().email('Invalid email').required('Email is required'),
    message: Yup.string().required('Message is required'),
});

const ContactScreen = () => {
    const { addToast } = useToast();

    const submitHandler = (values, { resetForm }) => {
        // Mock submission
        setTimeout(() => {
            addToast('Message sent successfully! We will get back to you soon.', 'success');
            resetForm();
        }, 1000);
    };

    return (
        <div className="contact-container">
            <h1>Contact Us</h1>
            <p className="contact-description">Have questions? We'd love to hear from you.</p>

            <div className="contact-form-wrapper">
                <Formik
                    initialValues={{ name: '', email: '', message: '' }}
                    validationSchema={ContactSchema}
                    onSubmit={submitHandler}
                >
                    {({ isSubmitting }) => (
                        <Form>
                            <FormField
                                label="Name"
                                name="name"
                                placeholder="Enter your name"
                            />
                            <FormField
                                label="Email Address"
                                name="email"
                                type="email"
                                placeholder="Enter your email"
                            />
                            <FormField
                                label="Message"
                                name="message"
                                multiline
                                rows={5}
                                placeholder="Enter your message"
                            />
                            <Button
                                type="submit"
                                fullWidth
                                loading={isSubmitting}
                                disabled={isSubmitting}
                            >
                                Send Message
                            </Button>
                        </Form>
                    )}
                </Formik>
            </div>
        </div>
    );
};

export default ContactScreen;
