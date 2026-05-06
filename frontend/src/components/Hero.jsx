import { Button, Container, Form, InputGroup } from 'react-bootstrap';
import { FaLocationDot, FaMagnifyingGlass } from 'react-icons/fa6';

const Hero = ({ search, setSearch }) => (
  <section className="hero-section">
    <Container className="hero-content">
      <p className="text-uppercase fw-semibold text-white-50 mb-2">Fresh meals. Fast delivery.</p>
      <h1>Discover the best food and drinks near you</h1>
      <InputGroup className="hero-search shadow">
        <InputGroup.Text>
          <FaLocationDot className="text-danger" />
        </InputGroup.Text>
        <Form.Control placeholder="Delhi NCR" aria-label="Location" />
        <InputGroup.Text>
          <FaMagnifyingGlass className="text-muted" />
        </InputGroup.Text>
        <Form.Control
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search for restaurant or cuisine"
          aria-label="Search restaurants"
        />
        <Button variant="danger">Search</Button>
      </InputGroup>
    </Container>
  </section>
);

export default Hero;
