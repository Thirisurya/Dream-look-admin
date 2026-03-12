import React from 'react';
import { useField } from 'formik';
import Input from './Input';

const FormField = ({ label, ...props }) => {
    const [field, meta] = useField(props);

    // Convert Formik error state to our Input component's API
    const errorText = meta.touched && meta.error ? meta.error : null;

    return (
        <Input
            label={label}
            error={errorText}
            {...field}
            {...props}
        />
    );
};

export default FormField;
