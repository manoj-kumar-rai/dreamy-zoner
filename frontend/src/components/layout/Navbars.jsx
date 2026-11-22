import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

const Navbars = () => {
  return (
    <>       
        <Navbar expand="lg" className="bg-body-tertiary">
      <Container fluid className="gap-4">
        <img 
        src="media/images/logos/DreamyZonerLogo.jpeg"
                width="100px"
                alt="Dreamy Zoner Logo"
                />
        <Navbar.Brand href="#">Dreamy Zoner</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            
            <Nav.Link href="#action1">Home</Nav.Link>
            <Nav.Link href="#action2">About Us</Nav.Link>
            <NavDropdown title="MEN" id="navbarScrollingDropdown">
              <NavDropdown.Item href="#action3">T-Shirts</NavDropdown.Item>
              <NavDropdown.Item href="#action4">
                Shirts
              </NavDropdown.Item>
              {/* <NavDropdown.Divider /> */}
              <NavDropdown.Item href="#action5">
                Sweatshirts & Hoodies
              </NavDropdown.Item>
            </NavDropdown>

                        <NavDropdown title="WOMEN" id="navbarScrollingDropdown">
              <NavDropdown.Item href="#action3">Tank-Top</NavDropdown.Item>
              <NavDropdown.Item href="#action4">
                T-Shirts
              </NavDropdown.Item>
              {/* <NavDropdown.Divider /> */}
              <NavDropdown.Item href="#action5">
                Sweatshirts & Hoodies
              </NavDropdown.Item>
            </NavDropdown>

                        <NavDropdown title="COUPLES" id="navbarScrollingDropdown">
              <NavDropdown.Item href="#action3">Couple Hoodies</NavDropdown.Item>
              <NavDropdown.Item href="#action4">
                Couple T-Shirts
              </NavDropdown.Item>
              {/* <NavDropdown.Divider />
              <NavDropdown.Item href="#action5">
                Something else here
              </NavDropdown.Item> */}
            </NavDropdown>

            <NavDropdown title="DEALS" id="navbarScrollingDropdown">
              <NavDropdown.Item href="#action3">Mens</NavDropdown.Item>
              <NavDropdown.Item href="#action4">
                Womens
              </NavDropdown.Item>
            </NavDropdown>

            {/* <Nav.Link href="#" disabled>
              Link
            </Nav.Link> */}
          </Nav>
          <Form className="d-flex">
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
            />
            <Button variant="outline-success">Search</Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </>
  )
}

export default Navbars