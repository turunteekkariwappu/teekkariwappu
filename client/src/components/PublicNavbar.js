import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Container, Nav, NavItem, Navbar } from 'reactstrap';
import logo from '../images/Logo_TW.png';

const PublicNavbar = () => {
  const [isScrolled, setIsScrolled] = useState(window.pageYOffset > 50);
  const location = useLocation();

  useEffect(() => {
    const updateNavbar = () => {
      setIsScrolled(location.pathname !== '/' || window.pageYOffset > 50);
    };

    updateNavbar();
    window.addEventListener('scroll', updateNavbar, { passive: true });

    return () => window.removeEventListener('scroll', updateNavbar);
  }, [location.pathname]);

  return (
    <Navbar className={`public-navbar${isScrolled ? ' public-navbar-scrolled' : ''}`} expand="sm">
      <Container className="public-navbar-content">
        <Nav className="public-navbar-links" navbar>
          <NavItem>
            <NavLink exact to="/" className="public-nav-link public-navbar-home" activeClassName="active" aria-label="Etusivu">
              <img src={logo} alt="" />
            </NavLink>
          </NavItem>
          <NavItem>
            <NavLink to="/yhteystiedot" className="public-nav-link" activeClassName="active">
              Yhteystiedot
            </NavLink>
          </NavItem>
          <NavItem>
            <NavLink to="/hallitus" className="public-nav-link" activeClassName="active">
              Hallitus
            </NavLink>
          </NavItem>
        </Nav>
      </Container>
    </Navbar>
  );
};

export default PublicNavbar;
