import { Outlet } from "react-router-dom";
import Navbar from "../features/navbar/navbar";

const Home = () => {
    return (
        <div className="flex flex-col h-screen overflow-hidden">
            <Navbar />
            <div className="flex-1 flex flex-col overflow-hidden ">
                <Outlet/>
            </div>
            {/* Footer */}
            <div className="h-[100px] w-full bg-red-500">

            </div>
        </div>
    )
}

export default Home;