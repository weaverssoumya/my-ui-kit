export interface CustomInputProps {
    label?: string;
    placeholder?: string;
    type?: 'text' | 'password' | 'email' | 'number' | 'tel' | 'url';
    value?: string;
    defaultValue?: string;
    disabled?: boolean;
    required?: boolean;
    fullWidth?: boolean;
    multiline?: boolean;
    rows?: number;
    error?: boolean;
    helperText?: string;
    onChange?: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    onBlur?: (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    className?: string;
}
