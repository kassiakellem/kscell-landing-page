import React from 'react';

const Services = () => {
  return (
    <div className="services" id="services">
      <h2>Nossos Serviços</h2>
      <div className="services-list">
        <div className="service-item">
          <h3>Reparo de Tela</h3>
          <p>Substituímos telas quebradas rapidamente.</p>
        </div>
        <div className="service-item">
          <h3>Troca de Bateria</h3>
          <p>Troca de bateria para todos os modelos de smartphones.</p>
        </div>
        <div className="service-item">
          <h3>Reparo de Software</h3>
          <p>Resolvemos problemas de software e atualizações.</p>
        </div>
      </div>
    </div>
  );
};

export default Services;
