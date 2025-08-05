import React from 'react';
import './Testimonials.module.css';

const Testimonials = () => {
  return (
    <div className="testimonials" id="testimonials">
      <h2>O que nossos clientes dizem</h2>
      <div className="testimonials-list">
        <div className="testimonial-item">
          <p>"Excelente serviço! Meu telefone está como novo."</p>
          <span>- João Silva</span>
        </div>
        <div className="testimonial-item">
          <p>"Rápido e eficiente. Recomendo a todos."</p>
          <span>- Maria Fernanda</span>
        </div>
        <div className="testimonial-item">
          <p>"Preço justo e atendimento de qualidade."</p>
          <span>- Carlos Souza</span>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
