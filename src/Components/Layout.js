import React from 'react';
import './Layout.css'; // Assuming you have a CSS file for styling
import Header from './Header';
import Footer from './Footer'; // Assuming you have a Footer component


const Layout = ({ children }) => {
  return (
    <div className="layout">
      <Header />
      <main className="layout-main">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
// This Layout component is a simple wrapper that can be used to structure your application.