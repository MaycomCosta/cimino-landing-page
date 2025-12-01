import React from 'react'

import styled from 'styled-components'

import About from '../components/About'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Services from '../components/Services'
import Testimonials from '../components/Testimonials'

const WhatsAppButton = styled.a`
  position: fixed;
  bottom: 20px;
  right: 20px;
  background-color: #25d366;
  color: white;
  border-radius: 50%;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  text-decoration: none;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  z-index: 1000;
  transition: transform 0.3s;

  &:hover {
    transform: scale(1.1);
  }

  @media (max-width: 768px) {
    width: 50px;
    height: 50px;
    font-size: 20px;
  }
`

function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Services />
      <Testimonials />
      <About />
      <Contact />
      <Footer />
      <WhatsAppButton
        href="https://wa.me/5511975884578"
        target="_blank"
        rel="noopener noreferrer"
      >
        💬
      </WhatsAppButton>
    </>
  )
}

export default Home
