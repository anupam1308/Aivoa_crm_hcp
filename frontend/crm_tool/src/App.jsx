import React from 'react';
import FormPanel from './components/FormPanel';
import ChatPanel from './components/ChatPanel';

function App() {
  return (
    <div className="h-screen w-full bg-white flex font-sans text-gray-800 overflow-hidden">
      {/* Left Side: Form (60% width) */}
      <section className="w-3/5 h-full overflow-y-auto border-r border-gray-200 p-8">
        <FormPanel />
      </section>

      {/* Right Side: Chat (40% width) */}
      <section className="w-2/5 h-full flex flex-col bg-white">
        <ChatPanel />
      </section>
    </div>
  );
}

export default App;