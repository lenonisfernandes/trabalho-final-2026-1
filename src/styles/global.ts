import { createGlobalStyle } from "styled-components"

export const GlobalStyle = createGlobalStyle`

  body {
    background: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
    font-family: Inter, system-ui, sans-serif;
    margin: 0;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  a {
    color: ${({ theme }) => theme.colors.primary};
  }

  html, body, #root {
    height: 100%;
  }

`