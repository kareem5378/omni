import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Reddit+Sans:wght@400;600&display=swap');

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body, html {
    overflow: hidden;
    max-height: 100vh;
    max-width: 100vw;
    box-sizing: border-box;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    height: 100%;
  }

  body, html, button, input, textarea, select, label {
    font-family: 'Reddit Sans', sans-serif;
  }

  &::-webkit-scrollbar {
    display: none;
  }
`;

export default GlobalStyles;
