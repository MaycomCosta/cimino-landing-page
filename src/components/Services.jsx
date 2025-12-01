import React from 'react'

import styled from 'styled-components'

const ServicesSection = styled.section`
  /* id: services; */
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

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  max-width: 1200px;
  margin: 0 auto;
`

const ServiceCard = styled.div`
  background-color: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s;

  &:hover {
    transform: translateY(-5px);
  }
`

const ServiceIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 15px;
`

const ServiceTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 10px;
  color: #333;
`

const ServiceDescription = styled.p`
  color: #666;
`

function Services() {
  const services = [
    {
      icon: '⚖️',
      title: 'Direito Civil',
      description:
        'Especializados em contratos, direito do consumidor e litígios cíveis.'
    },
    {
      icon: '👷',
      title: 'Direito Trabalhista',
      description: 'Defesa em questões trabalhistas, direitos e obrigações.'
    },
    {
      icon: '📋',
      title: 'Consultoria Jurídica',
      description: 'Assessoria personalizada para suas necessidades legais.'
    },
    {
      icon: '📄',
      title: 'Contratos e Documentações',
      description: 'Elaboração e revisão de contratos e documentos legais.'
    }
  ]

  return (
    <ServicesSection id="services">
      <SectionTitle>Nossos Serviços</SectionTitle>
      <ServicesGrid>
        {services.map((service, index) => (
          <ServiceCard key={index}>
            <ServiceIcon>{service.icon}</ServiceIcon>
            <ServiceTitle>{service.title}</ServiceTitle>
            <ServiceDescription>{service.description}</ServiceDescription>
          </ServiceCard>
        ))}
      </ServicesGrid>
    </ServicesSection>
  )
}

export default Services
