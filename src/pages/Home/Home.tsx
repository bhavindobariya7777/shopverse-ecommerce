import React from "react";
import { motion } from "framer-motion";
import Banner from "../../components/Banner/Banner";
import BannerBottom from "../../components/Banner/BannerBottom";
import BestSellers from "../../components/home/BestSellers/BestSellers";
import NewArrivals from "../../components/home/NewArrivals/NewArrivals";
import Sale from "../../components/home/Sale/Sale";
import SpecialOffers from "../../components/home/SpecialOffers/SpecialOffers";
import YearProduct from "../../components/home/YearProduct/YearProduct";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const Home: React.FC = () => {
  return (
    <div className="w-full mx-auto">
      <Banner />
      <BannerBottom />
      <motion.div 
        className="max-w-container mx-auto px-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants}>
          <Sale />
        </motion.div>
        <motion.div variants={itemVariants}>
          <NewArrivals />
        </motion.div>
        <motion.div variants={itemVariants}>
          <BestSellers />
        </motion.div>
        <motion.div variants={itemVariants}>
          <YearProduct />
        </motion.div>
        <motion.div variants={itemVariants}>
          <SpecialOffers />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Home;
