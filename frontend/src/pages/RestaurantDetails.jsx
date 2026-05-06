import { useEffect, useState } from 'react';
import { Badge, Button, Col, Container, Row } from 'react-bootstrap';
import { FaLeaf, FaPlus, FaStar } from 'react-icons/fa';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import { useCart } from '../context/CartContext';

const RestaurantDetails = () => {
  const { id } = useParams();
  const { addItem } = useCart();
  const [restaurant, setRestaurant] = useState(null);

  useEffect(() => {
    api.get(`/restaurants/${id}`).then(({ data }) => setRestaurant(data));
  }, [id]);

  if (!restaurant) return <Container className="py-5">Loading restaurant...</Container>;

  return (
    <Container className="py-5">
      <div className="details-hero mb-4" style={{ backgroundImage: `url(${restaurant.image})` }}>
        <div>
          <h1>{restaurant.name}</h1>
          <p>{restaurant.cuisine.join(', ')} · {restaurant.location}</p>
          <Badge bg="success">
            {restaurant.rating} <FaStar />
          </Badge>
        </div>
      </div>
      <Row className="g-4">
        {restaurant.foods.map((food) => (
          <Col md={6} key={food._id}>
            <div className="menu-item">
              <img src={food.image || restaurant.image} alt={food.name} />
              <div className="flex-grow-1">
                <div className="d-flex justify-content-between gap-2">
                  <h5>{food.name}</h5>
                  {food.isVeg && <FaLeaf className="text-success" />}
                </div>
                <p>{food.description}</p>
                <div className="d-flex justify-content-between align-items-center">
                  <strong>Rs. {food.price}</strong>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() =>
                      addItem({
                        foodId: food._id,
                        restaurantId: restaurant._id,
                        restaurantName: restaurant.name,
                        name: food.name,
                        price: food.price,
                        image: food.image || restaurant.image
                      })
                    }
                  >
                    <FaPlus className="me-1" /> Add
                  </Button>
                </div>
              </div>
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default RestaurantDetails;
