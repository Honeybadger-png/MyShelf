

const Navbar = () => {
    return (
        <div className="top-0 h-25 border-b-2 flex p-4 justify-center items-center">
            <div className="flex w-full h-full justify-between items-center">
                <ul className="flex gap-5 text-4xl">
                    <li>
                        <a href="/">Home</a>
                    </li>
                    <li>
                        <a href="/books">My Books</a>
                    </li>
                </ul>
                <div>
                    <h2 className="text-4xl">3D Scene</h2>
                </div>
            </div>
        </div>
    )
}

export default Navbar