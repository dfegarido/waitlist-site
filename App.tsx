import React, { useState } from 'react';
import { Background } from './components/Background';
import { RegistrationForm } from './components/RegistrationForm';
import { Dashboard } from './components/Dashboard';
import type { UserProfile } from './types';
import { motion, AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);

  return (
    <div className="relative min-h-screen w-full flex flex-col font-sans text-slate-50 overflow-x-hidden selection:bg-purple-500/30">
      <Background />

      <header className="relative z-10 flex items-center gap-2 px-6 pt-6 md:px-10 md:pt-10">
        <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <span className="font-bold text-white text-lg">W</span>
        </div>
        <span className="font-semibold text-xl tracking-tight text-white">Waitlist</span>
      </header>

      <main className="relative z-10 flex-1 flex items-center justify-center w-full p-4">
        <AnimatePresence mode="wait">
          {!user ? (
            <motion.div
              key="registration"
              initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
              transition={{ duration: 0.5, ease: "circOut" }}
              className="w-full flex justify-center"
            >
              <RegistrationForm onRegister={setUser} />
            </motion.div>
          ) : (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.5, ease: "circOut" }}
              className="w-full flex justify-center"
            >
              <Dashboard user={user} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="relative z-10 py-6 w-full text-center text-xs text-gray-600">
        &copy; {new Date().getFullYear()} All rights reserved.
      </footer>
    </div>
  );
};

export default App;