import React from 'react';
import './PontralierAeroclub.css';

const PontralierAeroclub = () => {
  return (
    <div className="pontralier-aeroclub">
      <header className="header">
        <h1>Aérodrome de Pontralier</h1>
        <p>Le plus petit aérodrome du département de l'Ain</p>
      </header>
      <main className="main">
        <section className="section">
          <h2>Informations générales</h2>
          <p>L'aérodrome de Pontralier est situé dans le département de l'Ain, en France.</p>
          <p>Il est accessible par la route départementale 11.</p>
        </section>
        <section className="section">
          <h2>Services</h2>
          <p>L'aérodrome propose des services de maintenance et de réparation pour les avions légers.</p>
          <p>Il dispose d'un parking pour les avions et une salle de repos pour les pilotes.</p>
        </section>
        <section className="section">
          <h2>Activités</h2>
          <p>L'aérodrome accueille des activités de vol à voile et de vol à moteur.</p>
          <p>Des cours de pilotage sont également proposés pour les débutants.</p>
        </section>
      </main>
      <footer className="footer">
        <p>© 2026 Aérodrome de Pontralier. Tous droits réservés.</p>
      </footer>
    </div>
  );
};

export default PontralierAeroclub;