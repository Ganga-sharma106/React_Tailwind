import React from 'react';

export default function Nav() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-10 py-4 bg-white shadow-md">
      <h1 className="text-2xl font-bold text-blue-600">Ganga UI</h1>

      <ul className="flex space-x-6">
        <li className="text-gray-700 hover:text-blue-600 bg-blue-200 rounded-lg px-4 py-2 cursor-pointer">Home</li>
        <li className="text-gray-700 hover:text-blue-600 bg-blue-200 rounded-lg px-4 py-2 cursor-pointer">About</li>
        <li className="text-gray-700 hover:text-blue-600 bg-blue-200 rounded-lg px-4 py-2 cursor-pointer">Contact</li>
      </ul>

      <button className="bg-blue-400 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Login</button>
    </nav>
  );
}
