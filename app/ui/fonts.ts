import { Inter, Lusitana } from 'next/font/google';

// pahuang: this loads google font at built time and package it as asset
// at runtime, there is no extra network download and layout shift
export const inter = Inter({ subsets: ['latin'] });

// secondary font added
export const lusitana = Lusitana({
    weight: ['400', '700'],
    subsets: ['latin'],
});

