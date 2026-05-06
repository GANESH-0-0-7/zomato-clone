import { useState } from 'react';
import { Alert, Button, Card, Col, Container, Form, ListGroup, Row } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { user } = useAuth();
  const { items, subtotal, updateQuantity, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ deliveryAddress: user?.address || '', phone: user?.phone || '' });
  const [error, setError] = useState('');
  const deliveryFee = subtotal > 499 || subtotal === 0 ? 0 : 39;

  const placeOrder = async (event) => {
    event.preventDefault();
    if (!user) return navigate('/login');
    setError('');
    try {
      await api.post('/orders', { ...form, items, paymentMethod: 'cod' });
      clearCart();
      navigate('/orders');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to place order');
    }
  };

  return (
    <Container className="py-5">
      <h1 className="page-title">Cart</h1>
      {error && <Alert variant="danger">{error}</Alert>}
      <Row className="g-4">
        <Col lg={8}>
          <ListGroup className="cart-list">
            {items.length === 0 && <ListGroup.Item>Your cart is empty.</ListGroup.Item>}
            {items.map((item) => (
              <ListGroup.Item key={item.foodId} className="d-flex align-items-center gap-3">
                <img src={item.image} alt={item.name} />
                <div className="flex-grow-1">
                  <strong>{item.name}</strong>
                  <p className="small text-muted mb-0">{item.restaurantName}</p>
                </div>
                <Form.Control
                  type="number"
                  min="0"
                  value={item.quantity}
                  onChange={(event) => updateQuantity(item.foodId, Number(event.target.value))}
                  className="qty-input"
                />
                <strong>Rs. {item.price * item.quantity}</strong>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Col>
        <Col lg={4}>
          <Card className="checkout-card">
            <Card.Body>
              <h4>Checkout</h4>
              <Form onSubmit={placeOrder}>
                <Form.Group className="mb-3">
                  <Form.Label>Delivery address</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    required
                    value={form.deliveryAddress}
                    onChange={(event) => setForm({ ...form, deliveryAddress: event.target.value })}
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Phone</Form.Label>
                  <Form.Control
                    required
                    value={form.phone}
                    onChange={(event) => setForm({ ...form, phone: event.target.value })}
                  />
                </Form.Group>
                <div className="summary-line"><span>Subtotal</span><span>Rs. {subtotal}</span></div>
                <div className="summary-line"><span>Delivery</span><span>Rs. {deliveryFee}</span></div>
                <div className="summary-line total"><span>Total</span><span>Rs. {subtotal + deliveryFee}</span></div>
                <Button type="submit" variant="danger" className="w-100 mt-3" disabled={!items.length}>
                  Place order
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Cart;
