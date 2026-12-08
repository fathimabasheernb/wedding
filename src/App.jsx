import React, { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedVenues from "./components/FeaturedVenues";
import WeddingServices from "./components/WeddingServices";
import Catering from "./components/Catering";
import CustomCreations from "./components/CustomCreations";
import Inspiration from "./components/Inspiration";
import WhyChooseUs from "./components/WhyChooseUs";
import Footer from "./components/Footer";

function App() {
  const [searchFilters, setSearchFilters] = useState({
    location: "",
    date: "",
    guests: "",
  });

  const [wishlist, setWishlist] = useState([]);

  const handleSearch = (searchData) => {
    setSearchFilters(searchData);

    document.getElementById("venues")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const handleToggleWishlist = (venueId) => {
    setWishlist((previousWishlist) =>
      previousWishlist.includes(venueId)
        ? previousWishlist.filter((id) => id !== venueId)
        : [...previousWishlist, venueId]
    );
  };

  const handleWishlistClick = () => {
    document.getElementById("venues")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FAF9F3]">

      <Navbar
        wishlistCount={wishlist.length}
        onWishlistClick={handleWishlistClick}
      />

      <main>
        <Hero onSearch={handleSearch} />

        <FeaturedVenues
          searchFilters={searchFilters}
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
        />

        <WeddingServices />

        <Catering />

        <CustomCreations />

        <Inspiration />

        <WhyChooseUs />
      </main>

      <Footer />

    </div>
  );
}

export default App;