// frontend/src/App.jsx
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Our_Story from './pages/Our_Story';
import Contact from './pages/Contact';
import About from './pages/About';
import SignUp from './pages/SignUp';
import Login from './pages/Login';
import PlaceOrder from './pages/PlaceOrder';
import Orders from './pages/Orders'; // public/customer-facing orders
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomepageLayout from './pages/HomepageLayout';
import Register from './pages/Register';
import FAQs from './pages/FAQs';
import ShippingReturns from './pages/ShippingReturns';
import RugsCare from './pages/RugsCare';
import Associates from './pages/Associates';
import Profile from './pages/Profile';
import CollectionPage from './pages/CollectionPage';
import Craftsmanship from './pages/Craftsmanship';
import LearnMore from './pages/LearnMore';
import AskQuestion from './pages/askquestion';
import Newsletter from './pages/Newsletter';
import Article1 from './pages/Article1';
import Article2 from './pages/Article2';
import Article3 from './pages/Article3';
import Article4 from './pages/Article4';
import Article5 from './pages/Article5';
import Article6 from './pages/Article6';
import Article7 from './pages/Article7';
import Article8 from './pages/Article8';
import Article9 from './pages/Article9';
import Article10 from './pages/Article10';
import Article11 from './pages/Article11';
import Article12 from './pages/Article12';
import Article13 from './pages/Article13';
import Article14 from './pages/Article14';
import Article15 from './pages/Article15';
import Checkout from './components/Cart/Checkout';
import DesignWithUs from './pages/DesignWithUs';

// Admin imports
import Layout from './components/Admin/Layout';
import AddProduct from './pages/Admin/AddProduct';
import Discount from './pages/Admin/Discount';
import Analytics from './pages/Admin/Analytics';
import Customers from './pages/Admin/Customers';
import Overview from './pages/Admin/Overview';
import Products from './pages/Admin/Products';
import Settings from './pages/Admin/Settings';        // public
import AdminOrders from './pages/Admin/AdminOrders';

const App = () => {
  return (
    <div>
      <Navbar className="pt-16" />

      <Routes>
        {/* Public routes */}
        <Route path="/" element={<HomepageLayout />} />
        <Route path="collections/:collection" element={<CollectionPage />} />
        <Route path="/our_story" element={<Our_Story />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/place-order" element={<PlaceOrder />} />
        <Route path="/orders" element={<Orders />} /> {/* customer orders */}
        <Route path="/faqs" element={<FAQs />} />
        <Route path="/shippingreturns" element={<ShippingReturns />} />
        <Route path="/rugscare" element={<RugsCare />} />
        <Route path="/associates" element={<Associates />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/craftmanship" element={<Craftsmanship />} />
        <Route path="/learnmore" element={<LearnMore />} />
        <Route path="/askquetion" element={<AskQuestion />} />
        <Route path="/newsletter" element={<Newsletter />} />
        <Route path="/article1" element={<Article1 />} />
        <Route path="/article2" element={<Article2 />} />
        <Route path="/article3" element={<Article3 />} />
        <Route path="/article4" element={<Article4 />} />
        <Route path="/article5" element={<Article5 />} />
        <Route path="/article6" element={<Article6 />} />
        <Route path="/article7" element={<Article7 />} />
        <Route path="/article8" element={<Article8 />} />
        <Route path="/article9" element={<Article9 />} />
        <Route path="/article10" element={<Article10 />} />
        <Route path="/article11" element={<Article11 />} />
        <Route path="/article12" element={<Article12 />} />
        <Route path="/article13" element={<Article13 />} />
        <Route path="/article14" element={<Article14 />} />
        <Route path="/article15" element={<Article15 />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/designwithus" element={<DesignWithUs />} />

        {/* Admin routes (nested under /admin) */}
        <Route path="/admin" element={<Layout />}>
          <Route index element={<Overview />} />                          
          <Route path="products" element={<Products />} />                
          <Route path="products/add" element={<AddProduct />} />  
          <Route path="discount" element={<Discount />} />           
          <Route path="customers" element={<Customers />} />              
          <Route path="analytics" element={<Analytics />} />              
          <Route path="settings" element={<Settings />} /> 
          <Route path="adminorders" element={<AdminOrders />} />                
        </Route>

        {/* fallback: redirect unknown paths to home (or change to 404 page) */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />
    </div>
  );
};

export default App;
