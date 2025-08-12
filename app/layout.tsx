import '../assets/styles/globals.css';
import Navbar from '../components/Navbar';

export const metadata = {
  title: 'Nihal Tasks',
  description: 'Nihal Tasks',
  keywords: 'Nihal Tasks',
};

const MainLayout = ({ children }) => {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <h1>Deals You Can't miss</h1>
        <main>{children}</main>
      </body>
    </html>
  );
};

export default MainLayout;
