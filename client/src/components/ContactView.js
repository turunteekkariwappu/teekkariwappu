import React from 'react';
import { Card, CardBody, Container } from 'reactstrap';

const ContactView = () => (
  <Container className="contact-container">
    <h1 className="text-center mb-4">Yhteystiedot</h1>
    <Card className="contact-card">
      <CardBody>
        <h2>Teekkariwappu ry</h2>
        <p>
          <strong>Y-tunnus:</strong> 3583302-9
        </p>
        <p>
          <strong>Postiosoite:</strong>
          <br />
          Agora
          <br />
          Vesilinnantie 5
          <br />
          20014 Turun Yliopisto
        </p>
        <p>
          <strong>Sähköposti:</strong>{' '}
            teekkariwappu[ät]gmail.com
        </p>
        <p className="mb-0">
          <strong>Instagram:</strong>{' '}
          <a
            className="contact-link"
            href="https://instagram.com/teekkariwappu/"
            target="_blank"
            rel="noopener noreferrer"
          >
            @teekkariwappu
          </a>
        </p>
      </CardBody>
    </Card>
  </Container>
);

export default ContactView;
