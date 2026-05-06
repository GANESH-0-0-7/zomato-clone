import { useEffect, useState } from 'react';
import { Alert, Badge, Button, Card, Col, Container, Form, Row, Table } from 'react-bootstrap';
import api from '../api/axios';

const initialRestaurant = {
  name: '',
  cuisine: '',
  location: '',
  rating: 4.2,
  deliveryTime: '30 min',
  costForTwo: 600,
  image: ''
};

const AdminDashboard = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(initialRestaurant);
  const [message, setMessage] = useState('');

  const loadData = async () => {
    const [restaurantRes, orderRes] = await Promise.all([api.get('/restaurants'), api.get('/orders')]);
    setRestaurants(restaurantRes.data);
    setOrders(orderRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const createRestaurant = async (event) => {
    event.preventDefault();
    await api.post('/restaurants', { ...form, cuisine: form.cuisine.split(',').map((item) => item.trim()) });
    setForm(initialRestaurant);
    setMessage('Restaurant created successfully');
    loadData();
  };

  const updateStatus = async (id, status) => {
    await api.patch(`/orders/${id}/status`, { status });
    loadData();
  };

  return (
    <Container className="py-5">
      <h1 className="page-title">Admin dashboard</h1>
      {message && <Alert variant="success">{message}</Alert>}
      <Row className="g-4">
        <Col lg={5}>
          <Card className="admin-card">
            <Card.Body>
              <h4>Add restaurant</h4>
              <Form onSubmit={createRestaurant}>
                {Object.keys(initialRestaurant).map((field) => (
                  <Form.Group className="mb-3" key={field}>
                    <Form.Label className="text-capitalize">{field}</Form.Label>
                    <Form.Control
                      required
                      type={['rating', 'costForTwo'].includes(field) ? 'number' : 'text'}
                      value={form[field]}
                      onChange={(event) => setForm({ ...form, [field]: event.target.value })}
                    />
                  </Form.Group>
                ))}
                <Button type="submit" variant="danger">Create</Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={7}>
          <Card className="admin-card mb-4">
            <Card.Body>
              <h4>Restaurants</h4>
              <Table responsive hover>
                <tbody>
                  {restaurants.map((restaurant) => (
                    <tr key={restaurant._id}>
                      <td>{restaurant.name}</td>
                      <td>{restaurant.location}</td>
                      <td><Badge bg="success">{restaurant.rating}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
          <Card className="admin-card">
            <Card.Body>
              <h4>Orders</h4>
              <Table responsive hover>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order._id}>
                      <td>{order.user?.name || 'Customer'}</td>
                      <td>Rs. {order.total}</td>
                      <td>
                        <Form.Select value={order.status} onChange={(event) => updateStatus(order._id, event.target.value)}>
                          {['placed', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'].map((status) => (
                            <option value={status} key={status}>{status.replaceAll('_', ' ')}</option>
                          ))}
                        </Form.Select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminDashboard;
