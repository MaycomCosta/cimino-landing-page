import React from 'react'

import styled from 'styled-components'

const AboutSection = styled.section`
  /* id: about; */
  padding: 60px 20px;
  background-color: #f8f9fa;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 40px;

  @media (max-width: 768px) {
    flex-direction: column;
    padding: 40px 10px;
    gap: 20px;
  }
`

const AboutImage = styled.img`
  width: 100%;
  max-width: 400px;
  height: auto;
  border-radius: 8px;

  @media (max-width: 768px) {
    max-width: 100%;
  }
`

const AboutContent = styled.div`
  max-width: 600px;
`

const AboutTitle = styled.h2`
  font-size: 2rem;
  margin-bottom: 20px;
  color: #333;

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`

const AboutText = styled.p`
  margin-bottom: 20px;
  color: #666;
`

const Highlights = styled.ul`
  list-style: none;
  padding: 0;
`

const Highlight = styled.li`
  margin-bottom: 10px;
  color: #333;
  font-weight: 500;
`

function About() {
  const bio =
    'Escritório de Advocacia Especializado no Direito Civil, com ênfase em contratos, direito do consumidor e demais questões que englobam litígios da área cível. Além disso, trabalhamos diretamente com o direito do Trabalho, e também com o ramo do direito médico, defendendo assim, uma gama de necessidades das quais os clientes necessitam. O atendimento é totalmente pessoal e especializado, para assim atender a todas e quaisquer necessidades dos clientes, ao mesmo tempo que preza pela excelência na execução e satisfação do cliente.'
  const highlights = [
    '10+ anos de experiência',
    'Atendimento humanizado',
    'Transparência e ética',
    'Resultados comprovados'
  ]

  return (
    <AboutSection id="about">
      <AboutImage src="../../public/assets/IMG2.jpg" alt="Foto do Escritório" />
      <AboutContent>
        <AboutTitle>Sobre Nós</AboutTitle>
        <AboutText>{bio}</AboutText>
        <Highlights>
          {highlights.map((highlight, index) => (
            <Highlight key={index}>• {highlight}</Highlight>
          ))}
        </Highlights>
      </AboutContent>
    </AboutSection>
  )
}

export default About
