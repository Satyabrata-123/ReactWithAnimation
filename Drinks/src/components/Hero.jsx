import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import { FaFacebook, FaInstagramSquare, FaTwitterSquare } from "react-icons/fa";
import { FaMessage } from "react-icons/fa6";
import { DrinksData } from "../data/MockData";
import { motion, AnimatePresence, easeInOut } from "framer-motion";
import { SlideRight } from "../utility/animation";

const Hero = () => {
  const [activeData, setActiveData] = useState(DrinksData[0]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-cycle data every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % DrinksData.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setActiveData(DrinksData[currentIndex]);
  }, [currentIndex]);

  // Preload next image
  useEffect(() => {
    const img = new Image();
    img.src = DrinksData[(currentIndex + 1) % DrinksData.length].image;
  }, [currentIndex]);

  return (
    <motion.section
       initial={{
    backgroundImage: `radial-gradient(circle at center, rgba(255,255,255,0.1) 0%, ${activeData.bgColor} 0%)`,
    backgroundColor: activeData.bgColor,
  }}
  animate={{
    backgroundImage: `radial-gradient(circle at center, rgba(255,255,255,0.2) 0%, ${activeData.bgColor} 60%)`,
    backgroundColor: activeData.bgColor,
  }}
  transition={{ duration: 0.8 }}
      className="w-screen h-screen text-white pl-8 lg:pl-10 xl:pl-24"
    >
      <Navbar />

      <div className="grid grid-cols-1 md:grid-cols-2 h-screen md:h-[700px] max-w-7xl mx-auto px-6 lg:px-8">
        {/* Drinks info section */}
        <div className="flex flex-col justify-center py-14 md:py-0 xl:max-w-[500px] order-2 md:order-1 px-4 md:px-6 lg:px-8">
          <div className="space-y-5 md:space-y-7 text-center md:text-left max-w-md mx-auto md:mx-0">
            <AnimatePresence mode="wait">
              <motion.h1
                key={activeData.id + "-title"}
                variants={SlideRight(0.2)}
                initial="hidden"
                animate="show"
                exit="exit"
                className="text-3xl lg:text-4xl xl:text-5xl font-bold"
              >
                {activeData.title || activeData.modal}
              </motion.h1>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.p
                key={activeData.id + "-subtitle"}
                variants={SlideRight(0.4)}
                initial="hidden"
                animate="show"
                exit="exit"
                className="text-2xl leading-loose text-white/80"
              >
                {activeData.subtitle || `Enjoy your refreshing ${activeData.modal}`}
              </motion.p>
            </AnimatePresence>

            <AnimatePresence>
              <motion.p
                key={activeData.id + "-price"}
                variants={SlideRight(0.6)}
                initial="hidden"
                animate="show"
                exit="exit"
                className="text-3xl lg:text-4xl xl:text-5xl font-bold"
              >
                {activeData.price}
              </motion.p>
            </AnimatePresence>

            {/* Social icons section with subtle animation */}
            <motion.div
              className="flex items-center justify-center md:justify-start gap-4 text-3xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              {[FaFacebook, FaInstagramSquare, FaTwitterSquare].map((Icon, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.95 }}
                  className="cursor-pointer border rounded-full p-[6px]"
                >
                  <Icon />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Drinks image section */}
        <div className="flex items-center justify-center order-1 md:order-2 relative px-4">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeData.id + "-image"}
              initial={{ opacity: 0, x: 100, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -100, scale: 0.95 }}
              transition={{ duration: 0.4, ease: easeInOut }}
              src={activeData.image}
              alt={activeData.modal}
              className="w-[300px] md:w-[400px] xl:w-[500px] relative z-10 drop-shadow-2xl"
            />
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeData.id + "-modal"}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, ease: easeInOut }}
              className="text-[200px] absolute top-15 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 text-white/15 font-poppins font-extrabold select-none cursor-default"
            >
              {activeData.modal}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Chat icon */}
        <div className="absolute bottom-10 right-10 z-[999]">
          <FaMessage className="text-2xl cursor-pointer" />
        </div>
      </div>
    </motion.section>
  );
};

export default Hero;
