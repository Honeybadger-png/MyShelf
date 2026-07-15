const ListView = () => {

    const booksData = [
    {
        id: 1,
        title: "The Midnight Library",
        author: "Matt Haig",
        year: 2020,
        genre: "Fantasy",
        status: "Available",
        coverUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=120"
    },
    {
        id: 2,
        title: "Atomic Habits",
        author: "James Clear",
        year: 2018,
        genre: "Self-Help",
        status: "Reading",
        coverUrl: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=120"
    },
    {
        id: 3,
        title: "Dune",
        author: "Frank Herbert",
        year: 1965,
        genre: "Sci-Fi",
        status: "Available",
        coverUrl: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=120"
    }
    ];
    return (

        <div className="max-w-7xl mx-auto p-6">
            <div className="sm:flex sm:items-center sm:justify-between mb-6">
                <div>
                <h2 className="text-2xl font-bold text-gray-900">Library Catalog</h2>
                <p className="mt-1 text-sm text-gray-500">A detailed list of all books currently in your collection.</p>
                </div>
                <div className="mt-4 sm:mt-0">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                    {booksData.length} Total Books
                </span>
                </div>
            </div>

            <div className="overflow-x-auto border border-red-300  shadow-sm">
                <table className="min-w-full divide-y divide-gray-200 bg-red-400 text-left text-sm text-gray-500">
                    <thead className="bg-gray-50 text-xs font-semibold uppercase tracking-wider text-gray-700">
                        <tr>
                            <th scope="col" className="px-6 py-4">Book Title</th>
                            <th scope="col" className="px-6 py-4">Author</th>
                            <th scope="col" className="px-6 py-4">Genre</th>
                            <th scope="col" className="px-6 py-4">Year</th>
                            <th scope="col" className="px-6 py-4">Status</th>
                            <th scope="col" className="relative px-6 py-4"><span className="sr-only">Actions</span></th>
                        </tr>
                    </thead>
                
                    <tbody className="divide-y divide-gray-200">

                        {booksData.map((book) => (
                            <tr key={book.id} className="hover:bg-gray-50 transition-colors">
                                {/* Title & Cover Column */}
                                <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                                    <div className="flex items-center gap-3">
                                        <img 
                                        src={book.coverUrl} 
                                        alt="" 
                                        className="h-12 w-9 object-cover rounded shadow-sm bg-gray-100"
                                        />
                                        <span className="font-semibold text-gray-900">{book.title}</span>
                                    </div>
                                </td>
                                {/* Author Column */}
                                <td className="px-6 py-4 text-gray-600 whitespace-nowrap">
                                    {book.author}
                                </td>
                                
                                {/* Genre Column */}
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                                        {book.genre}
                                    </span>
                                </td>
                                
                                {/* Year Column */}
                                <td className="px-6 py-4 text-gray-500 whitespace-nowrap">
                                    {book.year}
                                </td>
                                
                                {/* Status Column */}
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                        book.status === 'Available' 
                                        ? 'bg-green-50 text-green-700 border border-green-100' 
                                        : 'bg-amber-50 text-amber-700 border border-amber-100'
                                    }`}>
                                        <span className={`mr-1.5 h-1.5 w-1.5 rounded-full ${book.status === 'Available' ? 'bg-green-500' : 'bg-amber-500'}`}></span>
                                        {book.status}
                                    </span>
                                </td>
                                
                                {/* Actions Column */}
                                <td className="px-6 py-4 text-right whitespace-nowrap text-sm font-medium">
                                    <button className="text-indigo-600 hover:text-indigo-900 mr-4">Edit</button>
                                    <button className="text-red-600 hover:text-red-900">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default ListView