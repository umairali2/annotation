import React from 'react';
import { Card } from 'react-bootstrap';

const VideoPlayer = ({ videoUrl }) => {
    // Fix for local videos if served by backend
    const src = videoUrl.startsWith('/') ? `http://localhost:5000${videoUrl}` : videoUrl;

    return (
        <Card className="mb-3">
            <Card.Header>Event Video</Card.Header>
            <Card.Body className="p-0">
                <video
                    width="100%"
                    height="auto"
                    controls
                    autoPlay
                    loop
                    src={src}
                >
                    Your browser does not support the video tag.
                </video>
            </Card.Body>
        </Card>
    );
};

export default VideoPlayer;
