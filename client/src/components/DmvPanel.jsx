import React, { useState } from 'react';
import { Card, Form, Button, Row, Col, Table } from 'react-bootstrap';
import { lookupPlate } from '../services/api';

const DmvPanel = ({ onDmvData }) => {
    const [plateNumber, setPlateNumber] = useState('');
    const [loading, setLoading] = useState(false);
    const [dmvInfo, setDmvInfo] = useState(null);

    const handleLookup = async () => {
        if (!plateNumber) return;
        setLoading(true);
        try {
            const data = await lookupPlate(plateNumber);
            setDmvInfo(data);
            onDmvData(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card className="mb-3">
            <Card.Header>DMV Verification</Card.Header>
            <Card.Body>
                <Row className="mb-3">
                    <Col>
                        <Form.Control
                            type="text"
                            placeholder="Enter License Plate"
                            value={plateNumber}
                            onChange={(e) => setPlateNumber(e.target.value)}
                        />
                    </Col>
                    <Col xs="auto">
                        <Button onClick={handleLookup} disabled={loading}>
                            {loading ? 'Checking...' : 'Check DMV'}
                        </Button>
                    </Col>
                </Row>

                {dmvInfo && (
                    <Table striped bordered size="sm">
                        <tbody>
                            <tr>
                                <td>Make</td>
                                <td>{dmvInfo.make}</td>
                            </tr>
                            <tr>
                                <td>Model</td>
                                <td>{dmvInfo.model}</td>
                            </tr>
                            <tr>
                                <td>Color</td>
                                <td>{dmvInfo.color}</td>
                            </tr>
                        </tbody>
                    </Table>
                )}
            </Card.Body>
        </Card>
    );
};

export default DmvPanel;
