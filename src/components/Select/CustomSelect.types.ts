export interface SelectOption {
    value: string | number;
    label: string;
}

export interface CustomSelectProps {
    label?: string;
    value?: string | number;
    defaultValue?: string | number;
    options: SelectOption[];
    onChange?: (event: any) => void;
    disabled?: boolean;
    required?: boolean;
    fullWidth?: boolean;
    error?: boolean;
    helperText?: string;
    className?: string;
}
