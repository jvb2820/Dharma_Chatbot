import React, { useEffect, useState } from 'react'
import ChatWidget from './components/ChatWidget'

function App() {
  const [isEmbed, setIsEmbed] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('embed') === 'true') {
      setIsEmbed(true);
      document.body.classList.add('sh-ai-embed');
    }
  }, []);

  if (isEmbed) {
    return <ChatWidget />;
  }

  return (
    <div className="sh-ai-min-h-screen sh-ai-bg-white sh-ai-p-8">
      <div className="sh-ai-max-w-4xl sh-ai-mx-auto sh-ai-text-center">
        <h1 className="sh-ai-text-4xl sh-ai-font-bold sh-ai-text-gray-900 sh-ai-mb-4">
          Chatbot Preview
        </h1>
        <p className="sh-ai-text-lg sh-ai-text-gray-600">
          The chat widget is visible at the bottom right of the screen.
        </p>
      </div>
      
      {/* The Chat Widget */}
      <ChatWidget />
    </div>
  )
}

export default App
