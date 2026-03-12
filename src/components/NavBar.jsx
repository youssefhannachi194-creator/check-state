import React from 'react'
import { Container, Navbar } from 'react-bootstrap';

const NavBar = () => {
  return (
    <Navbar className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="#home" className='d-flex align-items-center gap-2'>
          <img
            alt=""
            src="https://cdn-icons-png.flaticon.com/512/6134/6134688.png"
            width="30"
            height="30"
            className="d-inline-block align-top"
          />{" "}
          <span>React State Counter</span>
        </Navbar.Brand>
      </Container>
    </Navbar>
  );
}

export default NavBar