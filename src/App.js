import React from "react";
import { Navbar, Container, Card, Button } from "react-bootstrap";

function App() {
  return (
    <>
      <div className="App">
        {/* Navbar */}
        <Navbar bg="dark" variant="dark">
          <Container>
            <Navbar.Brand href="#home">brads React-Bootstrap App</Navbar.Brand>
          </Container>
        </Navbar>

        {/* Heading */}
        <h1 className="text-center mt-4">Welcome to My App</h1>

        {/* Cards Section */}
        <Container className="d-flex justify-content-around mt-5">
          {/* Card 1 */}
          <Card style={{ width: "18rem" }}>
            <Card.Img variant="top" src="https://via.placeholder.com/150" />
            <Card.Body>
              <Card.Title>Card One</Card.Title>
              <Card.Text>This is the first card.</Card.Text>
              <Button variant="primary">Check it out</Button>
            </Card.Body>
          </Card>

          {/* Card 2 */}
          <Card style={{ width: "18rem" }}>
            <Card.Img variant="top" src="https://via.placeholder.com/150" />
            <Card.Body>
              <Card.Title>Card Two</Card.Title>
              <Card.Text>This is the second card.</Card.Text>
              <Button variant="success">view 2nd card</Button>
            </Card.Body>
          </Card>

          {/* Card 3 */}
          <Card style={{ width: "18rem" }}>
            <Card.Img variant="top" src="https://via.placeholder.com/150" />
            <Card.Body>
              <Card.Title>Card Three</Card.Title>
              <Card.Text>This is the third card.</Card.Text>
              <Button variant="warning">view 3rd</Button>
            </Card.Body>
          </Card>
        </Container>
      </div>
    </>
  );
}

export default App;
