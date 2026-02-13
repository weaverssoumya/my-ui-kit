import React from 'react';
import TextField from '@mui/material/TextField';
import { CustomInputProps } from './CustomInput.types';

export const CustomInput: React.FC<CustomInputProps> = ({
    label,
    placeholder,
    type = 'text',
    value,
    defaultValue,
    disabled = false,
    required = false,
    fullWidth = true,
    multiline = false,
    rows = 1,
    error = false,
    helperText,
    onChange,
    onBlur,
    className = '',
}) => {
    return (
        <TextField
            label={label}
            placeholder={placeholder}
            type={type}
            value={value}
            defaultValue={defaultValue}
            disabled={disabled}
            required={required}
            fullWidth={fullWidth}
            multiline={multiline}
            rows={multiline ? rows : undefined}
            error={error}
            helperText={helperText}
            onChange={onChange}
            onBlur={onBlur}
            className={className}
            variant="outlined"
        />
    );
};
