import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, User, ArrowRight, Sparkles, CheckCircle, MailCheck } from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { generateReferralCode } from '../lib/utils';
import type { UserProfile } from '../types';

interface RegistrationFormProps {
  onRegister: (user: UserProfile) => void;
}

export const RegistrationForm: React.FC<RegistrationFormProps> = ({ onRegister }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{name?: string, email?: string}>({});
  const [completedUser, setCompletedUser] = useState<UserProfile | null>(null);

  const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleNext = () => {
    if (!formData.email || !validateEmail(formData.email)) {
      setErrors({ ...errors, email: 'Please enter a valid email address.' });
      return;
    }
    setErrors({});
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setErrors({ ...errors, name: 'Please tell us your name.' });
      return;
    }

    setIsLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Create user object
    const newUser: UserProfile = {
      name: formData.name,
      email: formData.email,
      referralCode: generateReferralCode(formData.name),
      position: Math.floor(Math.random() * 5000) + 1200, // Random position for demo
      referrals: 0,
      points: 10,
      joinedAt: new Date(),
    };

    setCompletedUser(newUser);
    setIsLoading(false);
    setStep(3); // Move to success step
  };

  const handleFinalize = () => {
    if (completedUser) {
      onRegister(completedUser);
    }
  };

  const getProgressWidth = () => {
    switch(step) {
      case 1: return "33%";
      case 2: return "66%";
      case 3: return "100%";
      default: return "0%";
    }
  };

  return (
    <div className="w-full max-w-md">
      <div className="mb-8 text-center space-y-2">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-purple-300 mb-4"
        >
          <Sparkles className="w-3 h-3" />
          <span>Limited Early Access</span>
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400"
        >
          Join the Waitlist
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-400"
        >
          Reserve your spot in the future of connectivity.
        </motion.p>
      </div>

      <motion.div
        layout
        className="bg-gray-900/40 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gray-800">
           <motion.div 
             className={`h-full bg-gradient-to-r ${step === 3 ? 'from-green-500 to-emerald-500' : 'from-indigo-500 to-purple-500'}`}
             initial={{ width: "0%" }}
             animate={{ width: getProgressWidth() }}
             transition={{ duration: 0.5, ease: "easeInOut" }}
           />
        </div>

        <form onSubmit={handleSubmit} className="mt-4">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="space-y-4">
                  <Input 
                    autoFocus
                    label="Email Address" 
                    placeholder="you@example.com" 
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    error={errors.email}
                    icon={<Mail className="w-4 h-4" />}
                  />
                </div>
                <Button 
                  type="button" 
                  className="w-full" 
                  onClick={handleNext}
                >
                  Reserve Spot <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <p className="text-center text-xs text-gray-500">
                  Join 14,000+ others waiting for launch.
                </p>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="space-y-4">
                  <Input 
                    autoFocus
                    label="Full Name" 
                    placeholder="John Doe" 
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    error={errors.name}
                    icon={<User className="w-4 h-4" />}
                  />
                </div>
                <div className="flex gap-3">
                  <Button 
                    type="button" 
                    variant="ghost" 
                    onClick={() => setStep(1)}
                  >
                    Back
                  </Button>
                  <Button 
                    type="submit" 
                    className="w-full flex-1"
                    isLoading={isLoading}
                  >
                    Complete Registration
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, type: "spring" }}
                className="space-y-6 text-center py-4"
              >
                <div className="flex justify-center mb-6">
                  <div className="relative">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                      className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center text-green-400"
                    >
                      <MailCheck className="w-10 h-10" />
                    </motion.div>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.4 }}
                      className="absolute -right-1 -bottom-1 w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center border-2 border-green-500/50"
                    >
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    </motion.div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-white">Almost there!</h3>
                  <p className="text-gray-400 text-sm">
                    We've sent a confirmation email to <br/>
                    <span className="text-white font-medium">{formData.email}</span>
                  </p>
                </div>

                <div className="bg-white/5 rounded-xl p-4 text-xs text-gray-400 border border-white/10">
                  <p>Please check your inbox (and spam folder) to verify your spot on the list.</p>
                </div>

                <Button 
                  type="button" 
                  className="w-full bg-green-600 hover:bg-green-700 shadow-green-900/20"
                  onClick={handleFinalize}
                >
                  Go to Dashboard <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </motion.div>
    </div>
  );
};