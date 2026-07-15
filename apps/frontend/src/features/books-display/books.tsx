import { useState } from "react";
import GridView from "./grid-view"
import ListView from "./list-view";


const Books = () => {
    const [viewChoice, setViewChoice] = useState('list')

    const renderContent = () => {
        switch(viewChoice) {
            case 'grid' :
                return <GridView />
            case 'list' :
                return <ListView />
        }
    }
    return (
        <div className="flex flex-1 w-full overflow-hidden">
            <aside className="flex flex-col   w-70 p-4 shrink-0  overflow-y-auto bg-amber-200"  >
                <div className="h-50 bg-white w-full shrink-0 overflow-y-auto">
                    <h3>Categories</h3>
                </div>
                <div className="h-50 bg-white w-full shrink-0 overflow-y-auto">
                    <h3>Categories</h3>
                </div>
                <div className="h-50 bg-white w-full shrink-0 overflow-y-auto">
                    <h3>Categories</h3>
                </div>
                <div className="h-50 bg-white w-full shrink-0 overflow-y-auto">
                    <h3>Categories</h3>
                </div>
                <div className="h-50 bg-white w-full shrink-0 overflow-y-auto">
                    <h3>Categories</h3>
                </div>
            </aside>
            {
                renderContent()
            }
        </div>
    )
}


export default Books