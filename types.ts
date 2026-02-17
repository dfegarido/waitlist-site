import React from 'react';

export interface UserProfile {
  name: string;
  email: string;
  referralCode: string;
  position: number;
  referrals: number;
  points: number;
  joinedAt: Date;
}

export interface RewardTier {
  pointsRequired: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}