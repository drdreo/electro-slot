import React from "react";
import styled from "styled-components";
import logo from "../assets/logo.svg";

const StyledContainer = styled.div`
  padding: 1rem 1rem 0;
  .heading{
      margin: 0;
  }
  img{
      display: block;
      width: 150px;
      aspect-ratio: 597 / 220;
  }
`;

const Header = () => {
    return (
        <StyledContainer>
            <h1 className="heading"><img src={logo} alt="Electro Ultraways"/></h1>
        </StyledContainer>
    );
};

export default Header;
