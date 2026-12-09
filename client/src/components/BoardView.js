import React from 'react';
import { Card, CardBody, Container } from 'reactstrap';

const boardRoles = [
  { role: 'Puheenjohtaja', name: 'Mikael Elo', photo: '', email: 'puheenjohtaja@teekkariwappu.fi', telegram: '@MMikaelo' },
  { role: 'Varapuheenjohtaja ja sihteeri', name: 'Emma Kaija', photo: '', email: 'varapuheenjohtaja@teekkariwappu.fi, sihteeri@teekkariwappu.fi', telegram: '@Emmmavilhelmina' },
  { role: 'Taloudenhoitaja', name: 'Rio Koskelo', photo: '', email: 'talous@teekkariwappu.fi', telegram: '@RioKos' },
  { role: 'Yritysyhteistyövastaava', name: 'Aino Pyörre', photo: '', email: 'yhteistyo@teekkariwappu.fi', telegram: '@ainopyorre' },
  { role: 'Viestintä-, some- ja toimikuntavastaava', name: 'Aku Hyrsylä', photo: '', email: 'viestinta@teekkariwappu.fi', telegram: '@hyrsylaku' },
  { role: 'Nettisivuvastaava', name: 'Roni Heikkinen', photo: '', email: 'verkkosivut@teekkariwappu.fi', telegram: '@roniheikkinen' },
];

const BoardView = () => (
  <Container className="board-container">
    <h1 className="text-center mb-4">Hallitus 2027</h1>
    <div className="board-list">
      {boardRoles.map((member) => (
        <Card key={member.role} className="board-member">
          <CardBody>
            {member.photo ? (
              <img className="board-member-photo" src={member.photo} alt={member.name} />
            ) : (
              <div className="board-photo-placeholder" role="img" aria-label="Lisää hallituslaisen kuva">
                <span className="board-photo-head" />
                <span className="board-photo-body" />
                <span className="board-photo-label">Lisää kuva</span>
              </div>
            )}
            <h2 className="board-member-name">{member.name}</h2>
            <p className="board-member-role">{member.role}</p>
            <br />
            <p className="board-member-email">Sähköposti: {member.email}</p>
            <p className="board-member-telegram">Telegram: {member.telegram}</p>
          </CardBody>
        </Card>
      ))}
    </div>
  </Container>
);

export default BoardView;
