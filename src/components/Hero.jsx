import React from 'react'

import styled from 'styled-components'

const HeroSection = styled.section`
  padding: 100px 20px 60px;
  background-color: #f8f9fa;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;

  @media (max-width: 768px) {
    padding: 80px 10px 40px;
  }
`

const HeroImage = styled.img`
  width: 100%;
  max-width: 600px;
  height: auto;
  margin-bottom: 20px;
  margin-top: 20px;
  border-radius: 8px;

  @media (max-width: 768px) {
    max-width: 100%;
  }
`

const Headline = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 20px;
  color: #333;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`

const Subtext = styled.p`
  font-size: 1.2rem;
  max-width: 800px;
  margin-bottom: 30px;
  color: #666;

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`

const CTAButton = styled.a`
  background-color: #007bff;
  color: white;
  padding: 15px 30px;
  border-radius: 5px;
  font-weight: 500;
  transition: background-color 0.3s;

  &:hover {
    background-color: #0056b3;
  }

  @media (max-width: 768px) {
    padding: 12px 20px;
  }
`

function Hero() {
  const slogan = 'Defendendo seus direitos com ética e comprometimento.'
  const bio =
    'Escritório de Advocacia Especializado no Direito Civil, com ênfase em contratos, direito do consumidor e demais questões que englobam litígios da área cível. Além disso, trabalhamos diretamente com o direito do Trabalho, e também com o ramo do direito médico, defendendo assim, uma gama de necessidades das quais os clientes necessitam. O atendimento é totalmente pessoal e especializado, para assim atender a todas e quaisquer necessidades dos clientes, ao mesmo tempo que preza pela excelência na execução e satisfação do cliente.'

  return (
    <HeroSection id="home">
      <HeroImage src="../../public/assets/IMG1.jpg" alt="Imagem de Advocacia" />
      <Headline>{slogan}</Headline>
      <Subtext>{bio}</Subtext>
      <CTAButton
        href="https://wa.me/5511975884578"
        target="_blank"
        rel="noopener noreferrer"
      >
        Fale agora pelo WhatsApp
      </CTAButton>
    </HeroSection>
  )
}

export default Hero
