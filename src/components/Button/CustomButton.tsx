import React from 'react';
import Button from '@mui/material/Button';
import { CustomButtonProps } from './CustomButton.types';
import styles from './CustomButton.module.css';

export const CustomButton: React.FC<CustomButtonProps> = ({
    label,
    variant = 'contained',
    color = 'primary',
    size = 'medium',
    startIcon,
    endIcon,
    disabled = false,
    fullWidth = false,
    onClick,
    className = '',
}) => {
    return (
        <Button
            variant={variant}
            color={color}
            size={size}
            startIcon={startIcon}
            endIcon={endIcon}
            disabled={disabled}
            fullWidth={fullWidth}
            onClick={onClick}
            className={`${styles.customButton} ${className}`}
        >
            {label}
        </Button>
    );
};
