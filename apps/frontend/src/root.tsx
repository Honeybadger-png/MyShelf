import { Outlet } from "react-router-dom";

const Root = () => {
    return (
        <section className="font-serif">
            <Outlet />
        </section>
    )
}

export default Root;