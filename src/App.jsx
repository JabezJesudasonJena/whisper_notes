import React, { useState, useEffect } from 'react';

// --- Icons ---
const HeartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const MessageCircleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

// --- Whisper Card ---
const WhisperCard = ({ text, author }) => (
  <div className="bg-white/20 backdrop-blur-md rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300 ease-in-out">
    <div className="p-6">
      <p className="text-white text-lg font-light leading-relaxed">"{text}"</p>
    </div>
    <div className="bg-pink-500/80 px-6 py-3 flex items-center justify-between">
      <span className="text-white font-semibold text-sm">by @{author}</span>
      <div className="flex items-center space-x-4">
        <button className="hover:scale-110 transition-transform"><HeartIcon /></button>
        <button className="hover:scale-110 transition-transform"><MessageCircleIcon /></button>
      </div>
    </div>
  </div>
);

// --- Main Component ---
export default function App() {
  // State to store whispers, loading status, and errors
  const [whispers, setWhispers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useEffect hook to fetch data from the backend when the component mounts
  useEffect(() => {
    const fetchWhispers = async () => {
      try {
        // ✅ Replace '/api/whispers' with your actual backend API endpoint
        const response = await fetch('/api/whispers');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        setWhispers(data);
      } catch (e) {
        // Set an error message to display to the user
        setError('Failed to fetch whispers. Please try again later.');
        console.error("Error fetching whispers:", e);
      } finally {
        // Set loading to false once the data is fetched or an error occurs
        setLoading(false);
      }
    };

    fetchWhispers();
  }, []); // The empty dependency array ensures this effect runs only once on mount

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-purple-400 via-pink-300 to-orange-300 font-sans py-16 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Whispers Title */}
        <div className="text-center mb-12">
          <h1 className="text-white text-4xl sm:text-5xl font-bold tracking-wider drop-shadow-lg">
            Whispers
          </h1>
        </div>

        {/* Whispers Grid */}
        <main>
          {/* Display a loading message */}
          {loading && <p className="text-white text-center text-xl">Loading whispers...</p>}
          
          {/* Display an error message if fetching fails */}
          {error && <p className="text-yellow-300 bg-red-800/50 p-4 rounded-lg text-center text-xl">{error}</p>}
          
          {/* Display the whispers once loaded */}
          {!loading && !error && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {whispers.map((whisper) => (
                <WhisperCard 
                  key={whisper._id} // Assuming your DB provides a unique _id
                  text={whisper.text}
                  author={whisper.author}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

