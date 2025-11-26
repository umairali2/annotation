import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Alert, Spinner, Button, ProgressBar, Form } from 'react-bootstrap';
import VideoPlayer from './VideoPlayer';
import PlateDisplay from './PlateDisplay';
import DmvPanel from './DmvPanel';
import { getNextEvent, submitDecision } from '../services/api';

const AnnotationTool = ({ user }) => {
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [step, setStep] = useState(1);
  const [dmvData, setDmvData] = useState(null);
  const [selectedIssue, setSelectedIssue] = useState('');

  const issues = [
    'False Positive Event',
    'Main Camera Issue',
    'License Plate Issue',
    'DMV Information Issue'
  ];

  const fetchEvent = async () => {
    setLoading(true);
    setError('');
    setStep(1);
    setDmvData(null);
    setSelectedIssue('');
    try {
      const data = await getNextEvent();
      setEvent(data);
    } catch (err) {
      setError('Failed to load event. No pending events?');
      setEvent(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvent();
  }, []);

  const handleReject = async () => {
    if (!selectedIssue) {
      alert('Please select an issue reason before rejecting.');
      return;
    }
    if (!event) return;
    try {
      await submitDecision(event._id, {
        status: 'rejected',
        rejectionReason: selectedIssue,
        annotatedBy: user.username
      });
      fetchEvent(); // Load next event
    } catch (err) {
      alert('Failed to submit decision');
    }
  };

  const handleAccept = async () => {
    if (!event) return;
    try {
      await submitDecision(event._id, {
        status: 'accepted',
        annotatedBy: user.username
      });
      fetchEvent(); // Load next event
    } catch (err) {
      alert('Failed to submit decision');
    }
  };

  if (loading) {
    return (
      <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
        <Spinner animation="border" />
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="mt-5">
        <Alert variant="info">{error}</Alert>
      </Container>
    );
  }

  if (!event) return null;

  return (
    <Container className="py-4" style={{ maxWidth: '1200px' }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="mb-0">Traffic Event Annotation</h3>
        <div style={{ width: '200px' }}>
          <small className="text-muted">Step {step} of 3</small>
          <ProgressBar now={(step / 3) * 100} variant="info" style={{ height: '5px' }} />
        </div>
      </div>

      <Row className="justify-content-center">
        <Col lg={10} xl={9}>

          {/* Step 1: Video Review */}
          {step === 1 && (
            <div className="fade-in">
              <h5 className="mb-3 text-center">Step 1: Review Video</h5>
              <VideoPlayer videoUrl={event.videoId} />

              <div className="mt-4">
                <Form.Group className="mb-3">
                  <Form.Label>If rejecting, select issue:</Form.Label>
                  <Form.Select
                    value={selectedIssue}
                    onChange={(e) => setSelectedIssue(e.target.value)}
                  >
                    <option value="">-- Select Issue (Optional) --</option>
                    {issues.map((issue) => (
                      <option key={issue} value={issue}>{issue}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </div>

              <div className="d-flex gap-3 justify-content-center">
                <Button variant="success" size="lg" style={{ minWidth: '200px' }} onClick={() => setStep(2)}>
                  Valid Event (Next)
                </Button>
                <Button variant="danger" size="lg" style={{ minWidth: '200px' }} onClick={handleReject}>
                  Reject Event
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Plate Verification */}
          {step === 2 && (
            <div className="fade-in">
              <h5 className="mb-3 text-center">Step 2: Verify License Plate</h5>
              <div className="d-flex justify-content-center mb-4">
                <div style={{ maxWidth: '600px', width: '100%' }}>
                  <PlateDisplay imageUrl={event.plateImageId} />
                </div>
              </div>

              <div className="mt-4">
                <Form.Group className="mb-3">
                  <Form.Label>If rejecting, select issue:</Form.Label>
                  <Form.Select
                    value={selectedIssue}
                    onChange={(e) => setSelectedIssue(e.target.value)}
                  >
                    <option value="">-- Select Issue (Optional) --</option>
                    {issues.map((issue) => (
                      <option key={issue} value={issue}>{issue}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </div>

              <div className="d-flex gap-3 justify-content-center flex-wrap">
                <Button variant="success" size="lg" style={{ minWidth: '200px' }} onClick={() => setStep(3)}>
                  Plate Clear (Next)
                </Button>
                <Button variant="secondary" size="lg" style={{ minWidth: '120px' }} onClick={() => setStep(1)}>
                  Back
                </Button>
                <Button variant="danger" size="lg" style={{ minWidth: '200px' }} onClick={handleReject}>
                  Reject Event
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: DMV Lookup */}
          {step === 3 && (
            <div className="fade-in">
              <h5 className="mb-4 text-center">Step 3: DMV Verification</h5>
              <Row className="justify-content-center">
                <Col md={6} className="mb-3">
                  <PlateDisplay imageUrl={event.plateImageId} />
                </Col>
                <Col md={6} className="mb-3">
                  <DmvPanel onDmvData={setDmvData} />
                </Col>
              </Row>

              <div className="mt-4">
                <Form.Group className="mb-3">
                  <Form.Label>If rejecting, select issue:</Form.Label>
                  <Form.Select
                    value={selectedIssue}
                    onChange={(e) => setSelectedIssue(e.target.value)}
                  >
                    <option value="">-- Select Issue (Optional) --</option>
                    {issues.map((issue) => (
                      <option key={issue} value={issue}>{issue}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </div>

              <div className="d-flex gap-3 mt-4 justify-content-center flex-wrap">
                <Button variant="success" size="lg" style={{ minWidth: '200px' }} onClick={handleAccept} disabled={!dmvData}>
                  Accept Event
                </Button>
                <Button variant="secondary" size="lg" style={{ minWidth: '120px' }} onClick={() => setStep(2)}>
                  Back
                </Button>
                <Button variant="danger" size="lg" style={{ minWidth: '200px' }} onClick={handleReject}>
                  Reject Event
                </Button>
              </div>
              {!dmvData && <small className="text-muted d-block text-center mt-3">Please perform DMV lookup to proceed with acceptance.</small>}
            </div>
          )}

        </Col>
      </Row>

      <div className="mt-5 text-center text-muted">
        <small>Event ID: {event._id}</small>
      </div>
    </Container>
  );
};

export default AnnotationTool;
