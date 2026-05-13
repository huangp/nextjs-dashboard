import { Inter } from 'next/font/google';

export const inter = Inter({ subsets: ['latin'] });

// pahuang: this loads google font at built time and package it as asset
// at runtime, there is no extra network download and layout shift