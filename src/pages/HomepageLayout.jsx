import React from 'react';
import Hero from '../components/Hero';
import Explore_Collection from '../components/Explore_Collections';
import Explore_Option from '../components/Explore_Option';
import Oath from '../components/Oath';
import TopSellers from '../Home/TopSellers';
import Learn_More_About_Rugs from '../components/Learn_More_About_Rugs';
import Ask from '../components/Ask';
import What_they_say_about_us from '../components/What_they_say_about_us';
import ProductGrid from '../components/ProductGrid';


const HomepageLayout = () => {
  return (
    <>
      <Hero />
      <Explore_Collection />
      <Explore_Option />
      <Oath />
      <ProductGrid />
      <TopSellers />
      <Learn_More_About_Rugs />
      <Ask />
      <What_they_say_about_us />
      
    </>
  );
};

export default HomepageLayout;
