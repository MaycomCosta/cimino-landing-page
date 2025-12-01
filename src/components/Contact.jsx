import React from 'react'

import styled from 'styled-components'

const ContactSection = styled.section`
  /* id: contact; */
  padding: 60px 20px;
  background-color: #fff;
  text-align: center;

  @media (max-width: 768px) {
    padding: 40px 10px;
  }
`

const SectionTitle = styled.h2`
  font-size: 2rem;
  margin-bottom: 40px;
  color: #333;

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  max-width: 1200px;
  margin: 0 auto 40px;
`

const ContactItem = styled.div`
  background-color: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`

const ContactTitle = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 10px;
  color: #333;
`

const ContactText = styled.p`
  color: #666;
`

const ContactLink = styled.a`
  color: #007bff;
  transition: color 0.3s;

  &:hover {
    color: #0056b3;
  }
`

const MapContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  iframe {
    width: 100%;
    height: 300px;
    border: none;
    border-radius: 8px;

    @media (max-width: 768px) {
      height: 200px;
    }
  }
`

function Contact() {
  const phone = '011975884578'
  const address =
    'R. Padre Adelino, 2074 - 12° andar - conj.121 - Tatuapé, São Paulo - SP, 03303-000'
  const email = 'contato@ciminoadvocacia.com' // Placeholder
  const instagram = '@ciminoadvocacia'

  return (
    <ContactSection id="contact">
      <SectionTitle>Contato</SectionTitle>
      <ContactGrid>
        <ContactItem>
          <ContactTitle>Telefone</ContactTitle>
          <ContactText>{phone}</ContactText>
        </ContactItem>
        <ContactItem>
          <ContactTitle>Endereço</ContactTitle>
          <ContactText>{address}</ContactText>
        </ContactItem>
        <ContactItem>
          <ContactTitle>Email</ContactTitle>
          <ContactLink href={`mailto:${email}`}>{email}</ContactLink>
        </ContactItem>
        <ContactItem>
          <ContactTitle>Instagram</ContactTitle>
          <ContactLink
            href="https://instagram.com/ciminoadvocacia"
            target="_blank"
            rel="noopener noreferrer"
          >
            {instagram}
          </ContactLink>
        </ContactItem>
      </ContactGrid>
      <MapContainer>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.0!2d-46.5!3d-23.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDMwJzAwLjAiUyA0NsKwMzAnMDAuMCJX!5e0!3m2!1sen!2sbr!4v1234567890123"
          allowFullScreen=""
          loading="lazy"
          title="Mapa do Escritório"
        ></iframe>
      </MapContainer>
    </ContactSection>
  )
}

export default Contact
