import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "../components/layout";
import Home from "../pages/home";
import CriarFilme from "../pages/criar-filme";
export function Routers() {
  return <BrowserRouter>
    <Routes>
        <Route element={<Layout/>}>
            <Route index element={<Home/>}/>
            <Route path="criar-filme" element={<CriarFilme/>}/>
            <Route path="*" element={<h1>Não encontrado</h1>}/>
        </Route>
    </Routes>
  </BrowserRouter>;
}