import React from 'react';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormHelperText from '@mui/material/FormHelperText';
import { CustomSelectProps } from './CustomSelect.types';

export const CustomSelect: React.FC<CustomSelectProps> = ({
    label,
    value,
    defaultValue,
    options,
    onChange,
    disabled = false,
    required = false,
    fullWidth = true,
    error = false,
    helperText,
    className = '',
}) => {
    return (
        <FormControl
            fullWidth={fullWidth}
            error={error}
            required={required}
            disabled={disabled}
            className={className}
        >
            {label && <InputLabel>{label}</InputLabel>}
            <Select
                value={value}
                defaultValue={defaultValue}
                label={label}
                onChange={onChange}
            >
                {options.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                        {option.label}
                    </MenuItem>
                ))}
            </Select>
            {helperText && <FormHelperText>{helperText}</FormHelperText>}
        </FormControl>
    );
};
