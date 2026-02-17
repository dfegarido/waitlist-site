import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Share2, Trophy, Users, Gift } from 'lucide-react';
import type { UserProfile, RewardTier } from '../types';
import { Button } from './ui/Button';
import { cn } from '../lib/utils';

interface DashboardProps {
  user: UserProfile;
}

const REWARDS: RewardTier[] = [
  { pointsRequired: 50, title: 'Priority Access', description: 'Skip the waitlist by 500 spots.', icon: <Users className="w-5 h-5" /> },
  { pointsRequired: 100, title: 'Insider Newsletter', description: 'Weekly dev logs & secrets.', icon: <Gift className="w-5 h-5" /> },
  { pointsRequired: 500, title: 'Founders Swag', description: 'Limited edition hoodie.', icon: <Trophy className="w-5 h-5" /> },
];

export const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const [copied, setCopied] = useState(false);

  const referralLink = `https://waitlist.app/invite/${user.referralCode}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-4xl px-4 py-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {/* Status Card */}
        <div className="bg-gray-900/60 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:col-span-2 shadow-xl">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                    <h2 className="text-2xl font-bold text-white mb-2">Welcome aboard, {user.name.split(' ')[0]}!</h2>
                    <p className="text-gray-400">You are officially on the list. We'll verify your details shortly.</p>
                </div>
                <div className="flex items-center gap-4 bg-gray-800/50 p-4 rounded-xl border border-gray-700/50">
                    <div className="text-right">
                        <p className="text-xs text-gray-500 uppercase font-semibold">Current Position</p>
                        <p className="text-3xl font-mono font-bold text-indigo-400">#{user.position.toLocaleString()}</p>
                    </div>
                </div>
            </div>
        </div>

        {/* Affiliate Section */}
        <div className="bg-gray-900/60 backdrop-blur-md border border-white/10 rounded-2xl p-6 flex flex-col justify-between shadow-xl md:col-span-2">
            <div>
                <div className="flex items-center gap-2 mb-4">
                    <div className="p-2 bg-pink-500/10 rounded-lg text-pink-400">
                        <Share2 className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">Invite Friends & Earn</h3>
                </div>
                <p className="text-gray-400 text-sm mb-6">
                    Move up the list by referring friends. Earn 10 points for every successful signup.
                </p>
                
                <div className="bg-black/30 border border-white/10 rounded-xl p-1 flex items-center mb-4">
                    <code className="flex-1 text-gray-300 text-sm px-3 truncate font-mono">
                        {referralLink}
                    </code>
                    <Button 
                        size="sm" 
                        variant={copied ? "secondary" : "primary"}
                        className="h-9 px-4 rounded-lg"
                        onClick={copyToClipboard}
                    >
                        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </Button>
                </div>
            </div>

            <div className="mt-4 pt-4 border-t border-white/5">
                <div className="flex justify-between items-end">
                    <div>
                        <p className="text-sm text-gray-500">Total Points</p>
                        <p className="text-2xl font-bold text-white">{user.points}</p>
                    </div>
                     <div>
                        <p className="text-sm text-gray-500">Referrals</p>
                        <p className="text-2xl font-bold text-white text-right">{user.referrals}</p>
                    </div>
                </div>
            </div>
        </div>

        {/* Gamification / Rewards */}
        <div className="md:col-span-2 bg-gray-900/60 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-white mb-6">Unlock Rewards</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {REWARDS.map((reward, idx) => (
                    <div 
                        key={idx} 
                        className={cn(
                            "relative overflow-hidden rounded-xl border p-4 transition-all duration-300",
                            user.points >= reward.pointsRequired 
                                ? "bg-gradient-to-br from-indigo-900/50 to-purple-900/50 border-indigo-500/50" 
                                : "bg-gray-800/20 border-gray-800 opacity-60 grayscale hover:grayscale-0 hover:opacity-100"
                        )}
                    >
                        <div className="flex justify-between items-start mb-3">
                            <div className={cn(
                                "p-2 rounded-lg",
                                user.points >= reward.pointsRequired ? "bg-white/10 text-white" : "bg-gray-800 text-gray-500"
                            )}>
                                {reward.icon}
                            </div>
                            <span className="text-xs font-mono font-medium text-gray-500 bg-black/30 px-2 py-1 rounded">
                                {reward.pointsRequired} PTS
                            </span>
                        </div>
                        <h4 className="font-semibold text-white mb-1">{reward.title}</h4>
                        <p className="text-xs text-gray-400">{reward.description}</p>
                        
                        {user.points >= reward.pointsRequired && (
                             <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
                        )}
                    </div>
                ))}
            </div>
        </div>

      </motion.div>
    </div>
  );
};