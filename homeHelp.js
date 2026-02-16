// ServicesGrid.jsx
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { FaBrain, FaChartBar, FaRobot, FaLaptopCode, FaMobileAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

const services = [
  { id: 1, title: "Data Science", icon: FaBrain },
  { id: 2, title: "Data Analytics", icon: FaChartBar },
  { id: 3, title: "AI Solutions", icon: FaRobot },
  { id: 4, title: "Web Development", icon: FaLaptopCode },
  { id: 5, title: "Mobile Development", icon: FaMobileAlt },
];

export const ServicesGrid = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const [randomServices, setRandomServices] = useState([]);

  useEffect(() => {
    setRandomServices([...services].sort(() => 0.5 - Math.random()).slice(0, 3));
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setRandomServices(prev => [...prev.slice(1), 
        services.find(s => !prev.includes(s))]);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.section 
      ref={ref}
      className="relative bg-primeColor py-28 overflow-hidden"
      style={{ opacity: useTransform(scrollYProgress, [0, 0.5, 1], [0.5, 1, 0.5]) }}
    >
      <motion.div 
        className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-cyan-500/20 to-blue-600/20"
        style={{ x }}
      />
      
      <div className="container mx-auto px-4">
        <motion.div 
          className="grid lg:grid-cols-2 gap-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Header */}
          <motion.div
            className="space-y-8"
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
            }}
          >
            <h2 className="text-5xl font-bold text-white">
              Transforming Your <span className="text-secondColor">Digital Future</span>
            </h2>
            <p className="text-gray-300 text-lg">
              Innovative solutions driving growth through advanced technologies.
            </p>
          </motion.div>

          {/* Cards */}
          <div className="grid gap-6">
            {randomServices.map((service, i) => (
              <motion.div
                key={service.id}
                className="p-8 bg-secondColor/20 rounded-2xl backdrop-blur-lg"
                variants={{
                  hidden: { opacity: 0, x: 50 },
                  visible: { 
                    opacity: 1, 
                    x: 0,
                    transition: { delay: i * 0.2, type: "spring" }
                  }
                }}
              >
                <service.icon className="text-4xl text-secondColor mb-4" />
                <h3 className="text-2xl font-semibold text-white">{service.title}</h3>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default ServicesGrid;


import React, { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { FaBrain, FaChartBar, FaRobot, FaLaptopCode, FaMobileAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

// Services Data
const services = [
  { id: 1, title: "Data Science", icon: FaBrain },
  { id: 2, title: "Data Analytics", icon: FaChartBar },
  { id: 3, title: "AI Solutions", icon: FaRobot },
  { id: 4, title: "Web Development", icon: FaLaptopCode },
  { id: 5, title: "Mobile Development", icon: FaMobileAlt },
];

// Motion Variants
const containerVariants = {
  hidden: { opacity: 0, x: -100 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 1,
      ease: [0.33, 1, 0.68, 1],
      staggerChildren: 0.3,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.9, x: -50 },
  visible: {
    opacity: 1,
    scale: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

const ServicesGrid = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [randomServices, setRandomServices] = useState([]);

  // Initialize with shuffled services
  useEffect(() => {
    setRandomServices([...services].sort(() => 0.5 - Math.random()).slice(0, 3));
  }, []);

  // Shuffle services every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setRandomServices((prev) => {
        const remaining = services.filter((s) => !prev.includes(s));
        return [...prev.slice(1), remaining[Math.floor(Math.random() * remaining.length)]];
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative bg-primeColor text-white py-28 px-6 md:px-12 min-h-screen flex flex-col justify-center">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center lg:items-start gap-12">
        {/* Sidebar Header Section */}
        <motion.div
          className="lg:w-1/3 text-center lg:text-left"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2
            className="text-5xl md:text-6xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-600"
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}
          >
            Transforming Your Digital Future
          </motion.h2>
          <motion.p
            className="text-gray-300 text-lg leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.33, 1, 0.68, 1] }}
          >
            We provide innovative technology solutions that drive growth, efficiency, and success through AI, web, and mobile development.
          </motion.p>
        </motion.div>

        {/* Services Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 flex-1"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {randomServices.map((service, index) => (
            <motion.div
              key={service.id}
              className="relative p-6 bg-secondColor/90 rounded-3xl shadow-lg hover:shadow-xl transition-all group overflow-hidden backdrop-blur-lg"
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-transparent/30 to-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10 text-center space-y-6">
                <motion.div className="flex justify-center" whileHover={{ scale: 1.1 }}>
                  <service.icon className="w-16 h-16 text-white transition-transform duration-500 group-hover:rotate-[20deg]" />
                </motion.div>
                <h3 className="text-3xl font-semibold text-white mb-4 transition-colors duration-300 group-hover:text-cyan-400">
                  {service.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Enhanced CTA Button */}
      <motion.div
        ref={ref}
        className="text-center mt-16"
        initial={{ opacity: 0, y: 50 }}
        animate={
          isInView
            ? {
                opacity: 1,
                y: 0,
                transition: { type: "spring", stiffness: 100, damping: 20, delay: 0.3 },
              }
            : {}
        }
      >
        <Link
          to="/services"
          className="inline-flex items-center justify-center gap-4 px-8 py-4 rounded-full bg-secondColor/20 border-2 border-secondColor hover:bg-secondColor/40 hover:border-secondColor transition-colors duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-2xl focus:outline-none no-underline group"
        >
          <span className="text-secondColor text-lg font-semibold tracking-wide transition-colors group-hover:text-white">
            Explore Services
          </span>
          <motion.div
            className="w-10 h-10 flex justify-center items-center bg-cyan-400/20 rounded-full group-hover:bg-cyan-400/40 transition-colors"
            whileHover={{
              x: [0, 10, -5, 8, 0],
              transition: {
                duration: 1.2,
                ease: "easeInOut",
                repeat: Infinity,
              },
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 text-cyan-400 group-hover:text-white transition-colors"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.div>
        </Link>
      </motion.div>
    </section>
  );
};

export default ServicesGrid;




// ClientsSection.jsx
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export const ClientsSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1.2]);
  const y = useTransform(scrollYProgress, [0, 1], [-100, 100]);

  return (
    <motion.section 
      ref={ref}
      className="relative bg-gray-900 py-28 overflow-hidden"
    >
      <motion.div 
        className="absolute top-1/2 left-1/2 w-[200%] h-[200%] bg-gradient-radial from-secondColor/20 to-transparent"
        style={{ scale, y }}
      />
      
      <div className="container mx-auto px-4 text-center">
        <motion.h2 
          className="text-4xl font-bold mb-16 text-white"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ margin: "-100px" }}
        >
          Trusted by <span className="text-secondColor">Innovators</span>
        </motion.h2>

        <motion.div 
          className="flex flex-wrap justify-center gap-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {[/* Client logos */].map((logo, i) => (
            <motion.img
              key={i}
              src={logo}
              className="h-16 grayscale hover:grayscale-0 transition-all"
              variants={{
                hidden: { scale: 0 },
                visible: { scale: 1, transition: { type: "spring", delay: i * 0.1 } }
              }}
              whileHover={{ y: -10 }}
            />
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};


import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { FaUsers, FaBriefcase, FaSmileBeam } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const stats = [
  { id: 1, title: "Projects Delivered", value: 150, suffix: "+", icon: <FaBriefcase /> },
  { id: 2, title: "Satisfied Clients", value: 120, suffix: "+", icon: <FaSmileBeam /> },
  { id: 3, title: "Years of Experience", value: 8, suffix: " yrs", icon: <FaUsers /> },
];

const clients = [
  require("../../Assets/logo/logo.png"),
  require("../../Assets/logo/mednet.png"),
];

const ClientsSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start center"] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const navigate = useNavigate();

  return (
    <motion.section ref={ref} className="relative bg-primeColor py-28 overflow-hidden">
      <motion.div className="absolute top-[-120px] left-20 w-72 h-72 bg-secondColor/40 rounded-full blur-[150px]" style={{ y: parallaxY }} />
      <motion.div className="absolute bottom-[-140px] right-20 w-96 h-96 bg-white/25 rounded-full blur-[180px]" style={{ y: parallaxY }} />
      
      <motion.div className="container mx-auto px-6 text-center" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }}>
        <motion.h2 className="text-4xl md:text-5xl font-bold text-white mb-14" style={{ y: useTransform(scrollYProgress, [0, 1], [-30, 0]) }}>
          Trusted by <span className="text-secondColor">Top Companies</span>
        </motion.h2>
        
        <motion.div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
          {stats.map((stat) => (
            <StatCard key={stat.id} stat={stat} />
          ))}
        </motion.div>
        
        <motion.div className="mt-16 flex flex-wrap justify-center gap-16" initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease: "easeOut" }}>
          {clients.map((logo, index) => (
            <motion.img key={index} src={logo} alt={`Client ${index + 1}`} className="h-20 opacity-90 hover:opacity-100 transition-all duration-300" whileHover={{ scale: 1.15, rotate: 3 }} />
          ))}
        </motion.div>
        
        <motion.button
          onClick={() => navigate("/contact")}
          className="mt-12 px-6 py-3 bg-secondColor text-white rounded-xl text-lg font-medium shadow-lg hover:scale-105 transition-transform"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          Contact Us
        </motion.button>
      </motion.div>
    </motion.section>
  );
};

const StatCard = ({ stat }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = stat.value;
      const duration = 1200;
      let stepTime = Math.abs(Math.floor(duration / end));
      let timer = setInterval(() => {
        start += 1;
        if (start > end) {
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, stepTime);
      return () => clearInterval(timer);
    }
  }, [isInView]);

  return (
    <motion.div
      ref={ref}
      className="relative p-8 bg-white/5 rounded-xl shadow-lg flex flex-col items-center transition-all transform hover:scale-105"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.div className="text-6xl text-secondColor mb-3">{stat.icon}</motion.div>
      <motion.div className="text-6xl font-bold text-white">
        {count}
        <span className="text-secondColor">{stat.suffix}</span>
      </motion.div>
      <h3 className="text-white text-lg font-medium mt-2">{stat.title}</h3>
    </motion.div>
  );
};

export default ClientsSection;
