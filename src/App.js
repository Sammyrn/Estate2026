import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import ProductListings from "./Components/ProductListings";
import Benefits from "./Components/Benefits";
import StayBayPromo from "./Components/StayBayPromo";
import ListingDetails from "./Components/ListingDetails";
import ComplexDetails from "./Components/ComplexDetails";
import Properties from "./Components/Properties";
import ShortStays from "./Components/ShortStays";
import ShortStayDetails from "./Components/ShortStayDetails";
import ListProperty from "./Components/ListProperty";
import About from "./Components/About";
import Privacy from "./Components/Privacy";
import Terms from "./Components/Terms";
import NotFound from "./Components/NotFound";
import usePageTitle from "./hooks/usePageTitle";


const LandingPage = () => {
  usePageTitle();
  return (
    <>
      <Header />
      <Benefits />
      <StayBayPromo />
      <ProductListings />
    </>
  );
};

function App() {
  return (
    <Router>
      <Navbar />
      <div className="App">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/property/:id" element={<ListingDetails />} />
          <Route path="/complex/:id" element={<ComplexDetails />} />
          {/* Add any other neccessary routes */}
          <Route path="/properties" element={<Properties />} />
          <Route path="/stays" element={<ShortStays />} />
          <Route path="/stay/:id" element={<ShortStayDetails />} />
          <Route path="/list-property" element={<ListProperty />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
