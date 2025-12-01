import { CgProfile } from 'react-icons/cg'

import styled from 'styled-components'

const TestimonialsSection = styled.section`
  padding: 60px 20px;
  background-color: #f8f9fa;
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

const TestimonialsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  max-width: 1200px;
  margin: 0 auto;
`

const TestimonialCard = styled.div`
  background-color: #fff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s;
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  &:hover {
    transform: translateY(-5px);
  }
`

const TestimonialQuote = styled.p`
  font-style: italic;
  margin-bottom: 15px;
  color: #666;
`

const TestimonialAuthor = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  svg {
    width: 40px;
    height: 40px;
    border-radius: 50%;
  }
`

const AuthorInfo = styled.div`
  text-align: left;
`

const AuthorName = styled.h4`
  margin: 0;
  font-size: 1rem;
  color: #333;
`

const Rating = styled.div`
  color: #ffd700;
  font-size: 1.2rem;
`

function Testimonials() {
  const testimonials = [
    {
      quote:
        'Excelente atendimento e resultados comprovados. Recomendo fortemente para questões jurídicas complexas.',
      author: 'João Silva',
      rating: '★★★★★',
      image: <CgProfile />
    },
    {
      quote:
        'Profissionais éticos e dedicados. Resolveram meu caso com eficiência e transparência.',
      author: 'Maria Oliveira',
      rating: '★★★★★',
      image: <CgProfile />
    },
    {
      quote:
        'Atendimento humanizado e expertise incrível. Minha confiança foi totalmente conquistada.',
      author: 'Carlos Pereira',
      rating: '★★★★★',
      image: <CgProfile />
    }
  ]

  return (
    <TestimonialsSection id="testimonials">
      <SectionTitle>O que Nossos Clientes Dizem</SectionTitle>
      <TestimonialsGrid>
        {testimonials.map((testimonial, index) => (
          <TestimonialCard key={index}>
            <TestimonialQuote>"{testimonial.quote}"</TestimonialQuote>
            <TestimonialAuthor>
              {testimonial.image}
              <AuthorInfo>
                <AuthorName>{testimonial.author}</AuthorName>
                <Rating>{testimonial.rating}</Rating>
              </AuthorInfo>
            </TestimonialAuthor>
          </TestimonialCard>
        ))}
      </TestimonialsGrid>
    </TestimonialsSection>
  )
}

export default Testimonials
