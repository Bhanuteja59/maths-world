import { Inter, Roboto_Mono } from "next/font/google"; // Use valid Google Fonts
import "./globals.css";
import 'bootstrap/dist/css/bootstrap.min.css';

export const metadata = {
  title: "Maths World | Learn Math with Fun",
  description: "Where numbers come alive and equations tell stories. Join our adventure with games, puzzles, and rewards!",
};

// Define font variables
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Google Site Verification */}
        <meta name="google-site-verification" 
        content="WF2XUxGii2MkY2Ltao10yC2dsAichcRx64AU3siGsQc" />

      </head>
      <body className={`${inter.variable} ${robotoMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
