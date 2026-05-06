import { useEffect, useState } from 'react';
import { Alert, Col, Container, Row } from 'react-bootstrap';
import api from '../api/axios';
import Hero from '../components/Hero';
import RestaurantCard from '../components/RestaurantCard';

const Home = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const timeout = setTimeout(() => {
      api
        .get('/restaurants', { params: { search } })
        .then(({ data }) => setRestaurants(data))
        .catch(() => setError('Unable to load restaurants. Make sure the backend is running.'));
    }, 250);

    return () => clearTimeout(timeout);
  }, [search]);

  return (
    <>
      <Hero search={search} setSearch={setSearch} />
      <Container className="py-5">
        <div className="section-heading">
          <h2>Popular restaurants</h2>
          <p>Handpicked places with high ratings, fast delivery, and memorable food.</p>
        </div>
        {error && <Alert variant="danger">{error}</Alert>}
        <Row className="g-4">
          {restaurants.map((restaurant) => (
            <Col sm={6} lg={4} key={restaurant._id}>
              <RestaurantCard restaurant={restaurant} />
            </Col>
          ))}
        </Row>
      </Container>
    </>
  );
};

export default Home;
