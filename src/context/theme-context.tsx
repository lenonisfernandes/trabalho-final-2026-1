import type { ReactNode } from "react";
import { ThemeProvider as StyledProvider } from "styled-components";
import { theme } from "../styles/theme";
import { GlobalStyle } from "../styles/global";

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <StyledProvider theme={theme}>
      <GlobalStyle />
      {children}
    </StyledProvider>
  );
}