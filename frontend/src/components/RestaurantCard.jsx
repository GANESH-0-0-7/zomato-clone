import { Badge, Card } from 'react-bootstrap';
import { FaClock, FaStar } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const RestaurantCard = ({ restaurant }) => (
  <Card as={Link} to={`/restaurants/${restaurant._id}`} className="restaurant-card text-decoration-none h-100">
    <Card.Img src={restaurant.image} alt={restaurant.name} />
    <Card.Body>
      <div className="d-flex justify-content-between align-items-start gap-2">
        <div>
          <Card.Title className="text-dark mb-1">{restaurant.name}</Card.Title>
          <Card.Text className="text-muted small mb-2">{restaurant.cuisine.join(', ')}</Card.Text>
        </div>
        <Badge bg="success" className="rating-badge">
          {restaurant.rating} <FaStar />
        </Badge>
      </div>
      <div className="d-flex justify-content-between text-muted small">
        <span>
          <FaClock className="me-1" />
          {restaurant.deliveryTime}
        </span>
        <span>Rs. {restaurant.costForTwo} for two</span>
      </div>
    </Card.Body>
  </Card>
);

export default RestaurantCard;
