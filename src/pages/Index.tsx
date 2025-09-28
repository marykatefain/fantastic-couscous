import { useState } from 'react';
import { useSeoMeta } from '@unhead/react';

const Index = () => {
  const [message, setMessage] = useState('');

  useSeoMeta({
    title: 'Hi Clicker - Green Edition',
    description: 'A simple green-themed landing page with a button that says hi.',
  });

  const handleClick = () => {
    setMessage('Hi there! 👋');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100 dark:from-green-950 dark:to-emerald-900">
      <div className="text-center space-y-8">
        <h1 className="text-6xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Welcome to Hi Clicker
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-md mx-auto">
          Click the button below to say hi!
        </p>

        <button
          onClick={handleClick}
          className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-full text-xl transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
        >
          Say Hi
        </button>

        {message && (
          <div className="mt-6 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <p className="text-2xl text-gray-900 dark:text-gray-100">{message}</p>
          </div>
        )}

        <div className="mt-12 text-sm text-gray-500 dark:text-gray-400">
          <p>Vibed with <a href="https://soapbox.pub/mkstack" target="_blank" rel="noopener noreferrer" className="text-green-500 hover:text-green-600 underline">MKStack</a></p>
        </div>
      </div>
    </div>
  );
};

export default Index;
