import { useEffect, useState } from 'react';
import { Badge, Card, Container } from 'react-bootstrap';
import api from '../api/axios';

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get('/orders/my-orders').then(({ data }) => setOrders(data));
  }, []);

  return (
    <Container className="py-5">
      <h1 className="page-title">My orders</h1>
      <div className="d-grid gap-3">
        {orders.length === 0 && <Card><Card.Body>No orders yet.</Card.Body></Card>}
        {orders.map((order) => (
          <Card key={order._id} className="order-card">
            <Card.Body>
              <div className="d-flex justify-content-between gap-3 flex-wrap">
                <div>
                  <h5>Order #{order._id.slice(-6).toUpperCase()}</h5>
                  <p className="text-muted mb-2">{new Date(order.createdAt).toLocaleString()}</p>
                </div>
                <Badge bg="danger" className="status-badge">{order.status.replaceAll('_', ' ')}</Badge>
              </div>
              <p className="mb-2">{order.items.map((item) => `${item.quantity}x ${item.name}`).join(', ')}</p>
              <strong>Rs. {order.total}</strong>
            </Card.Body>
          </Card>
        ))}
      </div>
    </Container>
  );
};

export default Orders;
