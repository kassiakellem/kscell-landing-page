import React from 'react';
import './Contact.module.css';

const Contact = () => {
  return (
    <div className="contact" id="contact">
      <h2>Entre em Contato</h2>
      <form>
        <label>Nome:</label>
        <input type="text" name="name" />
        <label>Email:</label>
        <input type="email" name="email" />
        <label>Mensagem:</label>
        <textarea name="message"></textarea>
        <button type="submit">Enviar</button>
      </form>
    </div>
  );
};

export default Contact;
