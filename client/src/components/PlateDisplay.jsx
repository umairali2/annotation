import React from 'react';
import { Card, Image } from 'react-bootstrap';

const PlateDisplay = ({ imageUrl }) => {
    // Fix for local images if served by backend
    const src = imageUrl.startsWith('/') ? `http://localhost:5000${imageUrl}` : imageUrl;

    return (
        <Card className="mb-3">
            <Card.Header>License Plate Image</Card.Header>
            <Card.Body className="text-center">
                <Image src={src} fluid thumbnail style={{ maxHeight: '200px' }} />
            </Card.Body>
        </Card>
    );
};

export default PlateDisplay;
