// pahuang: this adds global css to this component
import '@/app/ui/global.css';
// pahuang: this loads the bundled font
import { inter } from '@/app/ui/fonts';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
          className={`${inter.className} antialiased`}
      >{children}</body>
    </html>
  );
}
