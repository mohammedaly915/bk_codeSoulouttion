// Navbar.jsx
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <motion.nav 
      className="fixed w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
    >
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <motion.div
          whileHover={{ rotate: 360 }}
          transition={{ duration: 1.2 }}
        >
          <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Nova
          </Link>
        </motion.div>
        
        <div className="hidden md:flex space-x-8">
          {links.map((link, i) => (
            <motion.div
              key={link.name}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 + 0.3 }}
            >
              <Link
                to={link.path}
                className="relative text-slate-300 hover:text-cyan-400 transition-colors"
              >
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  className="block px-4 py-2"
                >
                  {link.name}
                  <motion.div
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-cyan-400"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.span>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.button
          className="md:hidden p-2"
          whileTap={{ scale: 0.9 }}
        >
          <div className="w-6 h-0.5 bg-white mb-1" />
          <div className="w-6 h-0.5 bg-white mb-1" />
          <div className="w-6 h-0.5 bg-white" />
        </motion.button>
      </div>
    </motion.nav>
  );
};

export default Navbar;


// HeroSection.jsx
import { motion, useMotionValue, useTransform, useScroll } from 'framer-motion';
import { useRef } from 'react';

const HeroSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 15]);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const handleMouseMove = (e) => {
    const bounds = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - bounds.left) / bounds.width - 0.5);
    mouseY.set((e.clientY - bounds.top) / bounds.height - 0.5);
  };

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [15, -15]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-15, 15]);

  return (
    <section 
      ref={ref}
      className="relative h-screen overflow-hidden bg-slate-900"
      onMouseMove={handleMouseMove}
    >
      <motion.div 
        className="absolute inset-0 bg-gradient-to-b from-cyan-400/10 to-blue-500/10"
        style={{ y, rotate }}
      />
      
      <div className="relative h-full flex items-center justify-center">
        <motion.div 
          className="text-center px-4"
          style={{ rotateX, rotateY }}
        >
          <motion.h1
            className="text-7xl md:text-9xl font-bold mb-8"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.33, 1, 0.68, 1] }}
          >
            <span className="block text-slate-300">Digital</span>
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Excellence
            </span>
          </motion.h1>
          
          <motion.p
            className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Transforming visions into impactful digital solutions through innovative technology and strategic design.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;


// HeroSection.jsx
import { motion, useMotionTemplate, useMotionValue, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';

const HeroSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = ({ currentTarget, clientX, clientY }) => {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  const rotateX = useTransform(mouseY, [0, 600], [15, -15]);
  const rotateY = useTransform(mouseX, [0, 800], [-15, 15]);
  const diagonalMovement = useTransform(
    [rotateX, rotateY],
    ([latestX, latestY]) => -latestX - latestY
  );
  const t = useTransform(diagonalMovement, [-30, 30], [0, 1]);
  const gradient = useMotionTemplate`linear-gradient(
    ${t}turn,
    hsl(185, 80%, 55%),
    hsl(210, 80%, 55%)
  )`;

  return (
    <motion.section
      ref={ref}
      onMouseMove={handleMouseMove}
      className="relative h-screen bg-slate-900 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: isInView ? 1 : 0 }}
      transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="absolute inset-0 opacity-20"
        style={{ background: gradient }}
      />
      
      <ParallaxCarousel />

      <motion.div 
        className="relative z-10 container h-full flex items-center justify-center text-center"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <div className="max-w-4xl">
          <motion.h1
            className="text-7xl font-bold mb-8 leading-tight"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.08, delayChildren: 0.6 }}
          >
            {'Transforming Challenges Into'.split('').map((char, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
              >
                {char}
              </motion.span>
            ))}
            <br />
            <motion.span
              className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 1.2, ease: [0.34, 1.56, 0.64, 1] }}
            >
              Digital Solutions
            </motion.span>
          </motion.h1>
        </div>
      </motion.div>
    </motion.section>
  );
};

const ParallaxCarousel = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const rotate = useTransform(scrollYProgress, [0, 1], [4, 10]);

  return (
    <motion.div 
      ref={ref}
      style={{ y, rotate }}
      className="absolute inset-0 -z-0 flex gap-8 opacity-50"
    >
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="w-1/3 h-full bg-gradient-to-br from-cyan-400/20 to-blue-500/20 backdrop-blur-lg"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: i * 0.2, duration: 1.2 }}
        />
      ))}
    </motion.div>
  );
};


// FeedbackSlider.jsx
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const testimonials = [
  { id: 1, text: "Exceptional service and innovative solutions", author: "John Smith" },
  { id: 2, text: "Transformed our digital presence completely", author: "Sarah Johnson" },
  { id: 3, text: "Best tech partner we've worked with", author: "Michael Chen" },
];

const FeedbackSlider = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  const x = useTransform(scrollYProgress, [0, 1], ['-50%', '50%']);
  const rotate = useTransform(scrollYProgress, [0, 1], [-15, 15]);

  return (
    <motion.section
      ref={ref}
      className="relative min-h-screen bg-slate-900 py-28 overflow-hidden"
    >
      <motion.div 
        className="flex gap-12"
        style={{ x, rotate }}
      >
        {[...testimonials, ...testimonials].map((testimonial, i) => (
          <motion.div
            key={`${testimonial.id}-${i}`}
            className="w-96 h-96 flex-shrink-0 bg-slate-800 rounded-3xl p-8 flex flex-col justify-between"
            whileHover={{ scale: 1.05, rotate: 0 }}
            style={{ rotate: i % 2 === 0 ? -4 : 4 }}
          >
            <div className="text-6xl text-cyan-400">“</div>
            <p className="text-xl text-slate-300">{testimonial.text}</p>
            <div className="text-lg text-cyan-400">— {testimonial.author}</div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};

export default FeedbackSlider;



// ClientsSection.jsx
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const clients = [
  { id: 1, name: 'TechCorp', logo: '/logo-techcorp.svg' },
  { id: 2, name: 'InnovateX', logo: '/logo-innovatex.svg' },
  { id: 3, name: 'FutureLabs', logo: '/logo-futurelabs.svg' },
  { id: 4, name: 'DigitalWave', logo: '/logo-digitalwave.svg' },
];

const ClientsSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const y = useTransform(scrollYProgress, [0, 1], ['30%', '-30%']);

  return (
    <motion.section
      ref={ref}
      className="relative min-h-screen bg-slate-900 py-28 overflow-hidden"
      style={{ scale, y }}
    >
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl md:text-6xl font-bold text-center mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ margin: '-100px' }}
        >
          Trusted By
        </motion.h2>

        <div className="flex flex-wrap justify-center gap-16">
          {clients.map((client, i) => (
            <motion.div
              key={client.id}
              className="w-48 h-48 bg-slate-800 rounded-2xl flex items-center justify-center p-8"
              initial={{ opacity: 0, rotate: 15 }}
              whileInView={{ opacity: 1, rotate: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <img
                src={client.logo}
                alt={client.name}
                className="w-full h-full object-contain opacity-80 hover:opacity-100 transition-opacity"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default ClientsSection;




import { motion, useMotionValue, useTransform, useScroll } from "framer-motion";
import { useRef } from "react";
import { FaExternalLinkAlt } from "react-icons/fa";

const images = [
  { src: "https://res.cloudinary.com/dswehdo2v/image/upload/v1739639610/donation_20website_20templates_ib70as.jpg", link: "#" },
  { src: require("../../Assets/Work/Alshifa.jpeg"), link: "#" },
  { src: "https://res.cloudinary.com/dswehdo2v/image/upload/v1739639610/donation_20website_20templates_ib70as.jpg", link: "#" },
  { src: require("../../Assets/Work/Alshifa.jpeg"), link: "#" },
  { src: require("../../Assets/Work/Alshifa.jpeg"), link: "#" },
  { src: require("../../Assets/Work/Alshifa.jpeg"), link: "#" },
];

const HeroSection = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e) => {
    mouseX.set(e.clientX - window.innerWidth / 2);
    mouseY.set(e.clientY - window.innerHeight / 2);
  };

  const glowX = useTransform(mouseX, (val) => `${val / 8}px`);
  const glowY = useTransform(mouseY, (val) => `${val / 8}px`);

  return (
    <section
      className="relative bg-gradient-to-b from-blue-900 to-slate-900 text-white overflow-hidden h-screen flex items-center justify-center"
      onMouseMove={handleMouseMove}
    >
      {/* Animated Glow */}
      <motion.div
        className="absolute w-[350px] h-[350px] rounded-full bg-white blur-3xl opacity-20 pointer-events-none"
        style={{ x: glowX, y: glowY }}
      />

      {/* Parallax Floating Images */}
      <FloatingImages images={images} />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.h1
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-tight"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Transforming Challenges Into{" "}
          <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Digital Solutions
          </span>
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl text-gray-300 mt-4 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Where innovation meets execution to drive your business forward.
        </motion.p>

        <motion.a
          href="#"
          className="mt-6 inline-block bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-lg shadow-lg transition-transform transform hover:scale-105"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Get Started
        </motion.a>
      </div>
    </section>
  );
};

const FloatingImages = ({ images }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const rotate = useTransform(scrollYProgress, [0, 1], [3, -3]);

  return (
    <motion.div
      ref={ref}
      style={{ y, rotate }}
      className="absolute inset-0 flex gap-6 opacity-50"
    >
      {images.map((image, index) => (
        <motion.div
          key={index}
          className="relative w-[250px] h-[200px] p-6 rounded-lg shadow-xl bg-white/5 backdrop-blur-lg overflow-hidden"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.5 }}
        >
          <img
            src={image.src}
            alt={`Showcase ${index + 1}`}
            className="w-full h-full object-cover rounded-md"
          />
          <motion.div
            className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
          >
            <a
              href={image.link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-blue-600 font-semibold px-4 py-2 rounded-md flex items-center gap-2"
            >
              <span>View Project</span>
              <FaExternalLinkAlt />
            </a>
          </motion.div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default HeroSection;

//////////////////////////// main

import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useEffect } from 'react';
import { FaExternalLinkAlt } from 'react-icons/fa';
const images = [
    "https://res.cloudinary.com/dswehdo2v/image/upload/v1739639610/donation_20website_20templates_ib70as.jpg",
    require("../../Assets/Work/Alshifa.jpeg"),
    "https://res.cloudinary.com/dswehdo2v/image/upload/v1739639610/donation_20website_20templates_ib70as.jpg",
    require("../../Assets/Work/Alshifa.jpeg"),
    "https://res.cloudinary.com/dswehdo2v/image/upload/v1739639610/donation_20website_20templates_ib70as.jpg",
    require("../../Assets/Work/Alshifa.jpeg"),
    "https://res.cloudinary.com/dswehdo2v/image/upload/v1739639610/donation_20website_20templates_ib70as.jpg",
  ];
const HeroSection = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    mouseX.set(clientX);
    mouseY.set(clientY);
  };

  const glowX = useTransform(mouseX, (val) => `${val-150}px`);
  const glowY = useTransform(mouseY, (val) => `${val-150}px`);

  
  
  return (
    <section
      className="relative bg-gradient-to-b from-blue-900 to-slate-900 text-white py-20 overflow-hidden h-[100vh]"
      onMouseMove={handleMouseMove}
    >
      {/* Animated Glow */}
      <motion.div
        className="absolute w-[250px] h-[250px] rounded-full bg-white blur-3xl pointer-events-none"
        style={{ x: glowX, y: glowY }}
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      {/* Carousel Containers */}
      <div className="absolute inset-0 flex justify-center">
      
      <Carousel
        images={images}
        duration={70}
        className="rotate-6"
        hoverEffect={{ rotate: 6 }}
      />
      <Carousel
        images={images}
        duration={30}
        className="rotate-6"
        hoverEffect={{ rotate: -5 }}
      />
      <Carousel
        images={images}
        duration={50}
        className="rotate-6"
        hoverEffect={{ rotate: 10 }}
      />
      
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 container mx-auto px-4 text-center h-screen flex flex-col items-center justify-center pointer-events-none">
        <motion.h1
          className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Transforming Challenges Into
          <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Digital Solutions
          </span>
        </motion.h1>

        <motion.p
          className="text-xl sm:text-2xl mb-12 max-w-3xl mx-auto text-gray-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          Where innovation meets execution to drive your business forward
        </motion.p>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/30 to-blue-900/90 pointer-events-none" />
    </section>
  );
};

const Carousel = ({ images, duration, className, hoverEffect }) => {
  return (
    <motion.div
      className={`w-[350px] h relative ${className}`}
      initial={{ y: 0 }}
      animate={{ y: "-100%" }}
      transition={{
        repeat: Infinity,
        duration: duration || 30,
        ease: "linear",
      }}
    >
      {images.map((image, index) => (
        <motion.div
          key={`carousel-item-${index}`}
          className="w-full w-[350px] h-[250px] p-8"
          whileHover={hoverEffect}
        >
          <div className="relative group overflow-hidden rounded shadow-2xl">
            <img
              src={image}
              alt={`Showcase ${index + 1}`}
              className="w-full h-[200px] object-cover object-top transform group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            {/* Hover Overlay */}
            <motion.div
                        className="absolute inset-0 flex items-center justify-center opacity-1 z-[999] pointer-events-none"
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      >
                        <a
                          href="#"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-white text-blue-600 font-semibold px-4 py-2 rounded-full flex items-center gap-2 shadow-lg"
                        >
                          <span>Visit Website</span>
                          <FaExternalLinkAlt className="text-xl" />
                        </a>
                      </motion.div>
          </div>

          
        </motion.div>
      ))}
    </motion.div>
  );
};

export default HeroSection;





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


const SvgIllustration = () => (
  <svg viewBox="0 0 500 500" className="w-64 h-64 text-blue-400">
    <circle cx="250" cy="250" r="200" stroke="currentColor" strokeWidth="20" fill="none" />
    <motion.circle cx="250" cy="100" r="20" fill="currentColor" animate={{ y: [0, 20, -20, 0] }} transition={{ duration: 2, repeat: Infinity }} />
    <motion.circle cx="100" cy="250" r="20" fill="currentColor" animate={{ x: [0, 20, -20, 0] }} transition={{ duration: 2, repeat: Infinity }} />
    <motion.circle cx="400" cy="250" r="20" fill="currentColor" animate={{ x: [0, -20, 20, 0] }} transition={{ duration: 2, repeat: Infinity }} />
    <motion.circle cx="250" cy="400" r="20" fill="currentColor" animate={{ y: [0, -20, 20, 0] }} transition={{ duration: 2, repeat: Infinity }} />
  </svg>
);



<motion.div key={link.name} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 + 0.3 }}>
<Link
  to={link.path}
  className={`relative group flex items-center px-5 py-2 rounded-full transition-all no-underline ${
    location.pathname === link.path ? "bg-cyan-500/20" : "hover:bg-cyan-500/20"
  }`}
>
  <motion.span className="text-cyan-400 text-xl group-hover:text-white transition-colors">
    {link.icon}
  </motion.span>
  <span className="text-slate-300 group-hover:text-white text-base font-semibold ml-3">
    {link.name}
  </span>
</Link>
</motion.div>



import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { FaHome, FaUser, FaCogs, FaBriefcase, FaEnvelope, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
const [menuOpen, setMenuOpen] = useState(false);
const [scrollProgress, setScrollProgress] = useState(0);
const location = useLocation();

const links = [
{ name: "Home", path: "/", icon: <FaHome /> },
{ name: "About", path: "/about", icon: <FaUser /> },
{ name: "Services", path: "/services", icon: <FaCogs /> },
{ name: "Work", path: "/work", icon: <FaBriefcase /> },
{ name: "Contact", path: "/contact", icon: <FaEnvelope /> },
];

// Scroll progress effect
useEffect(() => {
const handleScroll = () => {
const scrollY = window.scrollY;
const windowHeight = window.innerHeight;
const documentHeight = document.documentElement.scrollHeight;
const progress = (scrollY / (documentHeight - windowHeight)) * 100;
setScrollProgress(progress);
};
window.addEventListener("scroll", handleScroll);
return () => window.removeEventListener("scroll", handleScroll);
}, []);

return (
<motion.nav
className="fixed w-full z-50 font-sans"
initial={{ y: -100 }}
animate={{ y: 0 }}
transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
>
{/* Floating Navbar */}
<div className="container mx-auto px-4 md:px-6 py-3">
<motion.div
className="bg-slate-900/80 backdrop-blur-xl rounded-full shadow-xl relative px-6 py-3 flex justify-between items-center"
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
transition={{ duration: 0.4 }}
>
{/* Scroll Progress Indicator */}
<motion.div
className="absolute bottom-0 left-0 h-1 rounded bg-gradient-to-r from-cyan-400 to-blue-500"
style={{ width: `${scrollProgress}%` }}
/>

{/* Logo */}
<motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }}>
<Link to="/" className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent no-underline">
Holoul
</Link>
</motion.div>

{/* Desktop Navigation */}
<div className="hidden md:flex space-x-6">
{links.map((link, i) => (
<motion.div
key={link.name}
initial={{ opacity: 0, y: -10 }}
animate={{ opacity: 1, y: 0 }}
transition={{ delay: i * 0.1 + 0.3 }}
>
<Link
to={link.path}
className={`relative group flex items-center px-5 py-2 rounded-full transition-all no-underline ${
  location.pathname === link.path
    ? "bg-cyan-500/20"
    : "hover:bg-cyan-500/20"
}`}
>
<motion.span className="text-cyan-400 text-xl group-hover:text-white transition-colors">
  {link.icon}
</motion.span>
<span className="text-slate-300 group-hover:text-white text-base font-semibold ml-3">
  {link.name}
</span>
</Link>
</motion.div>
))}
</div>

{/* Mobile Menu Button */}
<motion.button className="md:hidden p-2 rounded-lg" whileTap={{ scale: 0.9 }} onClick={() => setMenuOpen(!menuOpen)}>
<FaBars className="text-xl text-slate-300" />
</motion.button>
</motion.div>
</div>

{/* Mobile Menu */}
<AnimatePresence>
{menuOpen && (
<motion.div
className="md:hidden fixed inset-0 bg-slate-900/90 backdrop-blur-lg flex flex-col items-center justify-center space-y-6"
initial={{ opacity: 0, y: -20 }}
animate={{ opacity: 1, y: 0 }}
exit={{ opacity: 0, y: -20 }}
transition={{ duration: 0.3 }}
>
{/* Close Button */}
<motion.button
className="absolute top-6 right-6 p-3 rounded-full hover:bg-slate-800/50"
whileTap={{ scale: 0.8 }}
onClick={() => setMenuOpen(false)}
>
<FaTimes className="text-2xl text-slate-300" />
</motion.button>

{/* Mobile Menu Links */}
<motion.div className="flex flex-col items-center space-y-6">
{links.map((link, i) => (
<motion.div
key={link.name}
initial={{ x: -50, opacity: 0 }}
animate={{ x: 0, opacity: 1 }}
exit={{ x: -50, opacity: 0 }}
transition={{ delay: i * 0.1, duration: 0.3 }}
>
<Link
  to={link.path}
  className={`flex items-center space-x-4 p-4 rounded-full transition-all no-underline ${
    location.pathname === link.path ? "bg-slate-800/50" : "hover:bg-slate-800/50"
  }`}
  onClick={() => setMenuOpen(false)}
>
  {/* Icon Animation */}
  <motion.span className="text-cyan-400 text-xl" whileHover={{ scale: 1.2 }}>
    {link.icon}
  </motion.span>
  <span className="text-slate-300 text-lg font-medium">{link.name}</span>
</Link>
</motion.div>
))}
</motion.div>
</motion.div>
)}
</AnimatePresence>
</motion.nav>
);
};

export default Navbar;


import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { TeamMembers, valuesList, techStack } from './Data';
import { FaHandshake, FaLightbulb, FaUsers, FaRocket } from 'react-icons/fa';

const AboutPage = () => {
const containerRef = useRef();
const { scrollYProgress } = useScroll({ container: containerRef });
const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

return (
<div 
ref={containerRef}
className="min-h-screen bg-primeColor text-gray-100 overflow-y-scroll scroll-smooth"
>
{/* Scroll Progress Indicator */}
<motion.div 
style={{ scaleX: scrollYProgress }}
className="fixed top-0 h-1 bg-secondColor/50 z-50"
/>

{/* Enhanced Hero Section */}
<section className="h-screen flex items-center px-6 lg:px-20 relative">
<motion.div 
initial={{ opacity: 0, y: 50 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}
className="grid lg:grid-cols-2 gap-16 items-center w-full"
>
{/* Text Content */}
<div className="space-y-8 z-10">
<h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-secondColor to-white bg-clip-text text-transparent">
Innovators in Digital Excellence
</h1>
<p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
At [Your Company], we bridge the gap between visionary ideas and technical execution. 
As a team of passionate developers, designers, and strategists, we create digital 
solutions that transform businesses and empower communities.
</p>
<div className="flex gap-6">
<Link
to="/contact"
className="inline-block bg-secondColor text-white px-8 py-4 rounded-xl font-semibold hover:bg-secondColor/90 transition-all shadow-lg hover:shadow-secondColor/30"
>
Start Your Journey
</Link>
</div>
</div>

{/* Image Section */}
<motion.div 
initial={{ opacity: 0, x: 100 }}
animate={{ opacity: 1, x: 0 }}
className="relative lg:h-[600px] lg:w-[600px]"
>
<div className="absolute inset-0 bg-secondColor/10 rounded-3xl backdrop-blur-sm" />
<motion.img
src="/images/team-collaboration.jpg" // Replace with your image path
alt="Our team collaborating"
className="w-full h-full object-cover rounded-3xl shadow-2xl relative z-10"
initial={{ scale: 0.9 }}
animate={{ scale: 1 }}
transition={{ duration: 1.5, repeat: Infinity, repeatType: 'mirror' }}
/>
</motion.div>
</motion.div>

{/* Animated Background Element */}
<motion.div 
style={{ y }}
className="absolute inset-0 bg-gradient-to-r from-secondColor/20 to-transparent opacity-30"
/>
</section>

{/* Rest of the sections remain the same with added viewport animations */}

{/* Mission & Vision Stacked Sections */}
<div className="space-y-32 py-32 px-6 lg:px-20">
<StackedSection
title="Who We Are"
content="A diverse collective of tech enthusiasts committed to delivering exceptional digital experiences. With expertise spanning across multiple industries, we combine technical prowess with creative thinking to solve complex challenges."
icon={<FaUsers className="text-6xl text-secondColor" />}
layout="left"
/>

<StackedSection
title="Our Philosophy"
content="We believe technology should be empowering, accessible, and human-centered. Our approach blends cutting-edge innovation with sustainable practices to create solutions that stand the test of time."
icon={<FaLightbulb className="text-6xl text-secondColor" />}
layout="right"
/>
</div>

{/* ... Rest of the sections remain unchanged ... */}

</div>
);
};

// Enhanced Stacked Section Component with Scroll Animation
const StackedSection = ({ title, content, icon, layout }) => {
return (
<motion.div 
initial={{ opacity: 0, y: 50 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true, margin: "0px 0px -100px 0px" }}
transition={{ duration: 0.6 }}
className={`flex flex-col ${layout === 'left' ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12`}
>
<motion.div 
className="md:w-1/2 flex justify-center"
whileHover={{ scale: 1.05 }}
>
<div className="p-8 bg-primeColor rounded-2xl shadow-xl hover:shadow-secondColor/20 transition-all">
{icon}
</div>
</motion.div>
<div className="md:w-1/2 space-y-6">
<h2 className="text-3xl md:text-4xl font-bold text-secondColor">{title}</h2>
<p className="text-gray-300 text-lg leading-relaxed">{content}</p>
</div>
</motion.div>
);
};

export default AboutPage;



import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaGithub, FaTwitter, FaLinkedin, FaFacebook, FaGoogle } from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    business: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic
  };

  return (
    <div className="min-h-screen bg-primeColor py-24 px-6 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-4xl bg-primeColor/80 backdrop-blur-xl rounded-3xl p-10 shadow-2xl grid md:grid-cols-2 gap-12 border border-secondColor/20"
      >
        {/* Contact Form */}
        <div>
          <h1 className="text-5xl font-extrabold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-secondColor to-secondColor/70">
            Get in Touch
          </h1>
          <motion.form
            onSubmit={handleSubmit}
            className="space-y-6"
            initial={{ scale: 0.95 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <AnimatedInput
              label="Your Name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
            <AnimatedInput
              label="Your Email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
            <AnimatedInput
              label="Your Phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
            <AnimatedInput
              label="Your Business"
              type="text"
              value={formData.business}
              onChange={(e) => setFormData({ ...formData, business: e.target.value })}
            />
            <AnimatedInput
              label="Your Message"
              type="textarea"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-4 px-6 bg-secondColor text-white font-semibold text-lg rounded-xl shadow-lg hover:bg-secondColor/90 transition-all"
              type="submit"
            >
              Send Message
            </motion.button>
          </motion.form>
        </div>

        {/* Contact Details */}
        <div className="space-y-8">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-secondColor">
              Our Details
            </h2>
            
            {/* Location */}
            <div className="flex items-start gap-4">
              <LocationIcon className="w-8 h-8 text-secondColor flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-white">Our Office</h3>
                <p className="text-white/80">
                  123 Tech Street,<br />
                  Innovation City,<br />
                  Digital Nation
                </p>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="flex items-start gap-4">
              <WhatsAppIcon className="w-8 h-8 text-secondColor flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-white">WhatsApp</h3>
                <a 
                  href="https://wa.me/1234567890" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-secondColor transition-colors"
                >
                  +1 (234) 567-890
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4">
              <FaGoogle className="w-8 h-8 text-secondColor flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-white">Email</h3>
                <a 
                  href="mailto:info@techsolutions.com" 
                  className="text-white/80 hover:text-secondColor transition-colors"
                >
                  info@techsolutions.com
                </a>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <SocialLinks />
        </div>
      </motion.div>
    </div>
  );
};

// Updated Animated Input Component
const AnimatedInput = ({ label, type = 'text', value, onChange, required }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <motion.div
      className="relative"
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <motion.label
        className={`absolute left-4 top-3 transition-all text-white/70 ${
          isFocused || value ? 'text-sm text-secondColor -top-2' : 'text-base top-4'
        }`}
      >
        {label}
      </motion.label>
      {type === 'textarea' ? (
        <motion.textarea
          className="w-full bg-primeColor/20 rounded-xl p-4 pt-6 text-white focus:outline-none focus:ring-2 focus:ring-secondColor resize-none border border-secondColor/20"
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          rows="5"
          required={required}
        />
      ) : (
        <motion.input
          className="w-full bg-primeColor/20 rounded-xl p-4 pt-6 text-white focus:outline-none focus:ring-2 focus:ring-secondColor border border-secondColor/20"
          type={type}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          required={required}
        />
      )}
    </motion.div>
  );
};

// Updated Social Links Component
const SocialLinks = () => {
  const socials = [
    { name: 'GitHub', icon: <FaGithub className="w-6 h-6" />, link: '#' },
    { name: 'LinkedIn', icon: <FaLinkedin className="w-6 h-6" />, link: '#' },
    { name: 'Twitter', icon: <FaTwitter className="w-6 h-6" />, link: '#' },
    { name: 'Facebook', icon: <FaFacebook className="w-6 h-6" />, link: '#' }
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold text-white">Follow Us</h3>
      <div className="flex gap-4">
        {socials.map((social) => (
          <motion.a
            key={social.name}
            href={social.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/80 hover:text-secondColor transition-colors"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            {social.icon}
          </motion.a>
        ))}
      </div>
    </div>
  );
};

// Keep the LocationIcon and WhatsAppIcon components the same...

export default Contact;


const LocationIcon = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const WhatsAppIcon = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.102-.471-.149-.669.149-.198.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.012-.57-.012-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.126.549 4.125 1.517 5.861L0 24l6.338-1.652A11.948 11.948 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
  </svg>
);




bg-gradient-to-r from-secondColor to-white bg-clip-text




// ContactPage.jsx
import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaFacebook, FaGithub, FaGoogle, FaLinkedin, FaTwitter } from 'react-icons/fa';


const ContactPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 py-16 px-4 md:px-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8"
      >
        <ContactForm />
        <ContactDetails />
      </motion.div>
    </div>
  );
};


const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    business: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic
  };

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="bg-gradient-to-br from-gray-800/90 to-indigo-900/90 backdrop-blur-md rounded-2xl p-8 shadow-2xl"
    >
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
        Let's Connect
      </h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <AnimatedInput
          label="Name"
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
        <AnimatedInput
          label="Email"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
        />
        <AnimatedInput
          label="Phone"
          type="tel"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
        />
        <AnimatedInput
          label="Business"
          type="text"
          value={formData.business}
          onChange={(e) => setFormData({ ...formData, business: e.target.value })}
        />
        <AnimatedInput
          label="Message"
          type="textarea"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          required
        />
        <motion.button
          whileHover={{ scale: 1.03, backgroundColor: '#9333ea' }}
          whileTap={{ scale: 0.97 }}
          className="w-full py-4 px-6 bg-purple-600 text-white font-semibold rounded-xl shadow-lg hover:bg-purple-700 transition-colors duration-300"
          type="submit"
        >
          Send Message
        </motion.button>
      </form>
    </motion.div>
  );
};


const ContactDetails = () => {
  const socials = [
    { name: 'GitHub', icon: <FaGithub className="w-6 h-6" />, link: '#' },
    { name: 'LinkedIn', icon: <FaLinkedin className="w-6 h-6" />, link: '#' },
    { name: 'Twitter', icon: <FaTwitter className="w-6 h-6" />, link: '#' },
    { name: 'Facebook', icon: <FaFacebook className="w-6 h-6" />, link: '#' }
  ];

  return (
    <motion.div
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="bg-gradient-to-br from-gray-800/90 to-indigo-900/90 backdrop-blur-md rounded-2xl p-8 shadow-2xl flex flex-col justify-between"
    >
      <div>
        <h2 className="text-3xl font-bold text-white mb-8 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
          Contact Info
        </h2>
        
        <div className="space-y-6">
          <ContactItem
            icon={<LocationIcon className="w-7 h-7 text-purple-400" />}
            title="Office"
            details={
              <>
                789 Future Avenue,<br />
                Silicon Hills, TX 78701,<br />
                USA
              </>
            }
          />
          
          <ContactItem
            icon={<WhatsAppIcon className="w-7 h-7 text-purple-400" />}
            title="WhatsApp"
            details={
              <a 
                href="https://wa.me/15125550123" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-purple-400 transition-colors"
              >
                +1 (512) 555-0123
              </a>
            }
          />
          
          <ContactItem
            icon={<FaGoogle className="w-7 h-7 text-purple-400" />}
            title="Email"
            details={
              <a 
                href="mailto:hello@futurenova.com" 
                className="text-gray-300 hover:text-purple-400 transition-colors"
              >
                hello@futurenova.com
              </a>
            }
          />
        </div>
      </div>

      {/* Social Links */}
      <div className="mt-8">
        <h3 className="text-xl font-semibold text-white mb-4">Follow Us</h3>
        <div className="flex gap-6">
          {socials.map((social) => (
            <motion.a
              key={social.name}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-purple-400 transition-colors"
              whileHover={{ scale: 1.15, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              {social.icon}
            </motion.a>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const ContactItem = ({ icon, title, details }) => (
  <div className="flex items-start gap-4">
    {icon}
    <div>
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="text-gray-300 leading-relaxed">{details}</p>
    </div>
  </div>
);



const AnimatedInput = ({ label, type = 'text', value, onChange, required }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <motion.div
      className="relative"
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <motion.label
        className={`absolute left-3 transition-all text-gray-400 pointer-events-none ${
          isFocused || value 
            ? 'text-xs text-purple-400 -top-2 bg-gradient-to-br from-gray-800 to-indigo-900 px-1' 
            : 'text-sm top-3'
        }`}
      >
        {label}
      </motion.label>
      {type === 'textarea' ? (
        <motion.textarea
          className="w-full bg-gray-900/50 rounded-lg p-3 pt-6 text-white border border-gray-700/50 focus:border-purple-500 focus:outline-none hover:bg-gray-900/70 transition-all resize-none"
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          rows="4"
          required={required}
        />
      ) : (
        <motion.input
          className="w-full bg-gray-900/50 rounded-lg p-3 pt-6 text-white border border-gray-700/50 focus:border-purple-500 focus:outline-none hover:bg-gray-900/70 transition-all"
          type={type}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          required={required}
        />
      )}
    </motion.div>
  );
};

// Icons
const LocationIcon = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const WhatsAppIcon = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.102-.471-.149-.669.149-.198.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.012-.57-.012-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.126.549 4.125 1.517 5.861L0 24l6.338-1.652A11.948 11.948 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
  </svg>
);

export default ContactPage;
export { ContactForm, ContactDetails, AnimatedInput, ContactItem, LocationIcon, WhatsAppIcon };


