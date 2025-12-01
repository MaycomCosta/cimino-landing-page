import React from 'react'

import styled from 'styled-components'

const HeaderContainer = styled.header`
  position: fixed;
  top: 0;
  width: 100%;
  background-color: #fff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  z-index: 100;
  padding: 10px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 768px) {
    padding: 10px;
    flex-direction: column;
  }
`

const Logo = styled.img`
  height: 50px;
  width: auto;

  @media (max-width: 768px) {
    height: 40px;
  }
  a {
    display: none;
  }
`

const Nav = styled.nav`
  display: flex;
  gap: 20px;

  @media (max-width: 768px) {
    margin-top: 10px;
    gap: 15px;
  }
`

const NavLink = styled.a`
  color: #333;
  font-weight: 500;
  transition: color 0.3s;

  &:hover {
    color: #007bff;
  }
`

function Header() {
  return (
    <HeaderContainer>
      <a href="#home">
        <Logo
          src="../../public/assets/IMGLOGO.png"
          alt="Logo Cimino Advocacia"
        />
      </a>
      <Nav>
        <NavLink href="#services">Serviços</NavLink>
        <NavLink href="#testimonials">Avalições</NavLink>
        <NavLink href="#about">Sobre</NavLink>
        <NavLink href="#contact">Contato</NavLink>
      </Nav>
    </HeaderContainer>
  )
}

export default Header
