import Footer from "./footer";
import Header from "./header";
import { Main } from "./styles";
import { Outlet } from "react-router";

function Layout() {
    return (
        <>
        <Header />
        <Main>
            <Outlet />
        </Main>
        <Footer />
        </>
    )
}

export default Layout;