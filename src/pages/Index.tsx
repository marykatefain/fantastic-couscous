import { useState } from 'react';
import { useSeoMeta } from '@unhead/react';

const Index = () => {
  const [message, setMessage] = useState('');

  useSeoMeta({
    title: 'Hi Clicker',
    description: 'A simple landing page with a button that says hi.',
  });

  const handleClick = () => {
    setMessage('Hi there! 👋');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="text-center space-y-8">
        <h1 className="text-6xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Welcome to Hi Clicker
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-md mx-auto">
          Click the button below to say hi!
        </p>

        <button
          onClick={handleClick}
          className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-8 rounded-full text-xl transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
        >
          Say Hi
        </button>

        {message && (
          <div className="mt-6 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <p className="text-2xl text-gray-900 dark:text-gray-100">{message}</p>
          </div>
        )}

        <div className="mt-12 text-sm text-gray-500 dark:text-gray-400">
          <p>Vibed with <a href="https://soapbox.pub/mkstack" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:text-blue-600 underline">MKStack</a></p>
        </div>
      </div>
    </div>
  );
};

export default Index;
