import "./App.css";
import { ThemeProvider } from "./context/theme-context";
import { Routers } from "./routers";

function App() {
  return (
    <ThemeProvider>
      <Routers />
    </ThemeProvider>
  );
}

export default App;
