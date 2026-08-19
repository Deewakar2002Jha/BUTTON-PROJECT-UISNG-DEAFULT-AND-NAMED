import React from 'react'

const DefaultExport = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded-xl shadow-xl text-center space-y-5">
                <h1 className="text-3xl font-bold text-gray-800">
                    Button Example Using Default Export
                </h1>

                <button className="px-6 py-3 bg-green-500 text-white text-lg font-semibold rounded-lg  hover:bg-blue-600 hover:scale-105 active:scale-95 transition-all duration-300">
                    Click Me
                </button>
            </div>
        </div>
    )
}

export default DefaultExport;