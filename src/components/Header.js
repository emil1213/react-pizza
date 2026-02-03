import {Badge, Container, Nav, Navbar} from 'react-bootstrap';
import {FaShoppingBasket} from 'react-icons/fa'

function Header({order, setModalShow}) {
    return (
        <header>
            <Navbar className="fixed-top" collapseOnSelect expand="lg" bg="danger" variant="dark">
                <Container>
                    <Navbar.Brand href="#home">React-Bootstrap</Navbar.Brand>
                    <Navbar.Toggle aria-controls="responsive-navbar-nav" />
                    <Navbar.Collapse id="responsive-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link href="#features">Features</Nav.Link>
                        <Nav.Link href="#pricing">Pricing</Nav.Link>
                    </Nav>
                    <Nav>
                        <Nav.Link href="#deets">
                            <FaShoppingBasket onClick={() => setModalShow(true)} />
                            <Badge className="position-relative ms-2 top-0 translate-middle rounded-pill"
                                    bg="warning">{order.reduce( (sum, obj) => sum += obj.quant, 0 )}</Badge>
                        </Nav.Link>
                    </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </header>
    );
  }
  
  export default Header;