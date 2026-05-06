import { useState } from 'react';
import { Alert, Button, Card, Col, Container, Form, Row } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', address: '' });

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    try {
      await register(form);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <Container className="auth-page">
      <Row className="justify-content-center">
        <Col lg={6}>
          <Card className="auth-card">
            <Card.Body>
              <h2>Create account</h2>
              <p className="text-muted">Fast checkout, saved details, and order history.</p>
              {error && <Alert variant="danger">{error}</Alert>}
              <Form onSubmit={submit}>
                {['name', 'email', 'phone', 'address'].map((field) => (
                  <Form.Group className="mb-3" key={field}>
                    <Form.Label className="text-capitalize">{field}</Form.Label>
                    <Form.Control
                      type={field === 'email' ? 'email' : 'text'}
                      required={field !== 'phone'}
                      value={form[field]}
                      onChange={(event) => setForm({ ...form, [field]: event.target.value })}
                    />
                  </Form.Group>
                ))}
                <Form.Group className="mb-4">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    required
                    minLength={6}
                    value={form.password}
                    onChange={(event) => setForm({ ...form, password: event.target.value })}
                  />
                </Form.Group>
                <Button type="submit" variant="danger" className="w-100">
                  Register
                </Button>
              </Form>
              <p className="mt-3 mb-0 small">
                Already registered? <Link to="/login">Login</Link>
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Register;
