
// Fix: Added missing React import to resolve 'Cannot find namespace React' error for React.ReactNode
import React from 'react';

export interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface TechItem {
  name: string;
  category: string;
  icon: string;
}

export interface BenefitItem {
  title: string;
  description: string;
  id: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}