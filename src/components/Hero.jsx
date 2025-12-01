export default function Hero() {
    return (
        
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-10">
            <div className="text-center max-w-2xl">
                <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
                    Build Beautiful UI with 
                    <span className="text-blue-600">Tailwind CSS</span>
                </h1>

                <p className="text-gray-600 mt-4 text-lg">
                    Fast, modern, and responsive UI componenets for your React projects.
                </p>

                <div className="mt-6 flex justify-center space-x-4">
                    <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">Get Started</button>
                
                <button className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300">Learn More</button>
                </div>
            </div>
        </div>
    
    )
}