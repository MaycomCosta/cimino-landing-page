import React from 'react'

import styled from 'styled-components'

const FooterContainer = styled.footer`
  background-color: #333;
  color: white;
  padding: 20px;
  text-align: center;

  @media (max-width: 768px) {
    padding: 15px;
  }
`

const FooterText = styled.p`
  margin-bottom: 10px;
`

const FooterLinks = styled.div`
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 10px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 10px;
  }
`

const FooterLink = styled.a`
  color: #ccc;
  transition: color 0.3s;

  &:hover {
    color: white;
  }
`

function Footer() {
  return (
    <FooterContainer>
      <FooterText>
        &copy; 2023 Cimino Advocacia & Consultoria Jurídica. Todos os direitos
        reservados.
      </FooterText>
      <FooterLinks>
        <FooterLink href="#services">Serviços</FooterLink>
        <FooterLink href="#about">Sobre</FooterLink>
        <FooterLink href="#contact">Contato</FooterLink>
        <FooterLink
          href="https://instagram.com/ciminoadvocacia"
          target="_blank"
          rel="noopener noreferrer"
        >
          Instagram
        </FooterLink>
        <FooterLink
          href="https://wa.me/5511975884578"
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp
        </FooterLink>
      </FooterLinks>
    </FooterContainer>
  )
}

export default Footer
