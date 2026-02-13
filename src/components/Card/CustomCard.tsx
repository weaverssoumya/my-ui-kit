import React from 'react';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import { CustomCardProps } from './CustomCard.types';

export const CustomCard: React.FC<CustomCardProps> = ({
    title,
    content,
    image,
    imageAlt = 'Card image',
    actions,
    elevation = 2,
    className = '',
}) => {
    return (
        <Card elevation={elevation} className={className}>
            {image && (
                <CardMedia
                    component="img"
                    height="200"
                    image={image}
                    alt={imageAlt}
                />
            )}
            <CardContent>
                {title && (
                    <Typography gutterBottom variant="h5" component="div">
                        {title}
                    </Typography>
                )}
                {content && (
                    <Typography variant="body2" color="text.secondary">
                        {content}
                    </Typography>
                )}
            </CardContent>
            {actions && (
                <CardActions>
                    {actions}
                </CardActions>
            )}
        </Card>
    );
};
