// app/layout.js
import './globals.css';
import Navbar from './components/Navbar';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        style={{
          background: 'linear-gradient(to bottom, #fef6e4, #4fd1c5)',
        }}
        className="text-gray-900"
      >
        <Navbar />
        <main className="pt-20">{children}</main>
      </body>
    </html>
  );
}
