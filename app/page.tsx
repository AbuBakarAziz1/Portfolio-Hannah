"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion";




export default function Portfolio() {
  const [categories, setCategories] = useState<string[]>([]);
  const [portfolioItems, setPortfolioItems] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [filteredItems, setFilteredItems] = useState<any[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    async function fetchData() {
      const catRes = await fetch("/api/categories");
      const cats = await catRes.json();
      setCategories(["ALL", ...cats.map((c: any) => c.name)]);
      const itemRes = await fetch("/api/portfolioItems");
      const items = await itemRes.json();
      setPortfolioItems(items);
      setFilteredItems(items);
      setIsLoaded(true);
    }
    fetchData();
  }, []);

  useEffect(() => {
    if (selectedCategory === "ALL") {
      setFilteredItems(portfolioItems.filter((item: any) => item.isVisible));
    } else {
      setFilteredItems(portfolioItems.filter((item: any) => item.category?.name === selectedCategory && item.isVisible));
    }
  }, [selectedCategory, portfolioItems]);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <header className={`sticky top-0 z-30 w-full transition-colors duration-300 ${isSticky ? 'bg-orange-500' : 'bg-transparent'}`}> 
        <div className="flex justify-between items-center px-6 md:px-12 lg:px-20 p-6 md:p-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center">
              <span className="font-bold text-white text-sm">HY</span>
            </div>
            <span className={`ml-4 font-bold text-lg ${isSticky ? 'text-white' : 'text-orange-700'}`}>Hannah Yan Portfolio</span>
          </div>
          <nav className="flex gap-6">
            <a href="#about" className={`text-sm font-medium transition-colors duration-200 ${isSticky ? 'text-white' : 'text-orange-700'} hover:underline`}>About</a>
            <a href="#contact" className={`text-sm font-medium transition-colors duration-200 ${isSticky ? 'text-white' : 'text-orange-700'} hover:underline`}>Contact</a>
          </nav>
        </div>
      </header>
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <div className="h-6" />

        <section className="text-center px-6 md:px-8 mb-12">
          <h1 className="text-5xl font-extrabold mb-4 text-balance text-center bg-gradient-to-r from-orange-500 via-red-500 to-yellow-400 bg-clip-text text-transparent">Hannah Yan Han</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-balance">
            Hello! Glad to see you here. This is a collection of my personal projects made during free time.
          </p>
        </section>

        <section className="px-6 md:px-8 mb-8">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full transition-all font-medium text-xs ${
                  selectedCategory === category
                    ? "bg-orange-500 text-white hover:bg-orange-600"
                    : "bg-orange-100 text-orange-700 hover:bg-orange-200 hover:text-orange-900"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        <section className="px-2 md:px-4 lg:px-8 mb-16">
          <div className="max-w-6xl mx-auto">
            {/* Loader only for projects section */}
            {!isLoaded ? (
              <div className="flex justify-center items-center min-h-[300px]">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-orange-500 border-b-4 border-gray-200" />
              </div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedCategory}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className={`columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4 transition-opacity duration-500 opacity-100`}
                >
                  {filteredItems.map((item, index) => (
                    <motion.a
                      key={item._id}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block break-inside-avoid mb-4 group cursor-pointer transition-all duration-300 hover:scale-[1.02]"
                      style={{ animationDelay: `${index * 100}ms` }}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                      <div className="bg-white overflow-hidden shadow-[0_4px_12px_-8px_rgba(0,0,0,0.12)] hover:shadow-[0_8px_24px_-8px_rgba(0,0,0,0.16)] transition-shadow duration-300 relative">
                        <div className="relative overflow-hidden">
                          <Image
                            src={item.image || "/placeholder.svg"}
                            alt={item.title}
                            width={400}
                            height={300}
                            className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                            <div className="p-4 text-white w-full">
                              <Badge variant="secondary" className="text-xs mb-2 bg-orange-500 text-white border-none">
                                {item.category?.name}
                              </Badge>
                              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                              <p className="text-sm text-gray-200">{item.description}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.a>
                  ))}
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </section>

        <section id="about" className="px-6 md:px-8 py-16 bg-white">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col items-center md:items-start">
              <Image src="/professional-headshot-of-a-designer-at-work.png" alt="Hannah Yan Han" width={320} height={320} className="rounded-full mb-6 shadow-lg" />
  
            </div>
            <div>
              <h2 className="text-4xl font-bold mb-4 text-balance bg-gradient-to-r from-orange-500 via-red-500 to-yellow-400 bg-clip-text text-transparent">About Me</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                I’m Hannah Yan Han, a designer and data scientist passionate about transforming complex information into
                beautiful, meaningful visual stories. My work spans across interactive dashboards, generative art, and
                statistical analysis.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                With a background in both design and data science, I bridge the gap between technical analysis and
                visual communication, creating experiences that make data accessible and engaging.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge className="text-xs font-medium bg-orange-500 text-white border-none px-3 py-1 rounded-full">Data Visualization</Badge>
                <Badge className="text-xs font-medium bg-orange-500 text-white border-none px-3 py-1 rounded-full">Creative Coding</Badge>
                <Badge className="text-xs font-medium bg-orange-500 text-white border-none px-3 py-1 rounded-full">Machine Learning</Badge>
                <Badge className="text-xs font-medium bg-orange-500 text-white border-none px-3 py-1 rounded-full">Interactive Design</Badge>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="px-6 md:px-8 py-16 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-5xl font-extrabold mb-8 text-center bg-gradient-to-r from-orange-500 via-red-500 to-yellow-400 bg-clip-text text-transparent">Contact</h2>
            <form className="max-w-xl mx-auto space-y-8">
              <div className="relative">
                <input type="text" id="name" name="name" required className="peer h-12 w-full border-b-2 border-orange-300 bg-transparent px-2 text-base text-gray-900 placeholder-transparent focus:outline-none focus:border-orange-500" placeholder="Name" />
                <label htmlFor="name" className="absolute left-2 top-3 text-gray-500 text-base transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:-top-4 peer-focus:text-sm peer-focus:text-orange-500 bg-white px-1">Name</label>
              </div>
              <div className="relative">
                <input type="email" id="email" name="email" required className="peer h-12 w-full border-b-2 border-orange-300 bg-transparent px-2 text-base text-gray-900 placeholder-transparent focus:outline-none focus:border-orange-500" placeholder="Email" />
                <label htmlFor="email" className="absolute left-2 top-3 text-gray-500 text-base transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:-top-4 peer-focus:text-sm peer-focus:text-orange-500 bg-white px-1">Email</label>
              </div>
              <div className="relative">
                <textarea id="message" name="message" required rows={4} className="peer w-full border-b-2 border-orange-300 bg-transparent px-2 text-base text-gray-900 placeholder-transparent focus:outline-none focus:border-orange-500 resize-none" placeholder="Message" />
                <label htmlFor="message" className="absolute left-2 top-3 text-gray-500 text-base transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:-top-4 peer-focus:text-sm peer-focus:text-orange-500 bg-white px-1">Message</label>
              </div>
              <button type="submit" className="mt-4 px-6 py-3 bg-orange-500 text-white font-semibold rounded shadow hover:bg-orange-600 transition">Send Message</button>
            </form>
          </div>
        </section>

        <footer className={`w-full px-6 md:px-12 py-6 flex justify-between items-center transition-colors duration-300 ${isSticky ? 'bg-orange-500' : 'bg-orange-500'}`}>
          <div className="text-white text-sm font-medium">
            © {new Date().getFullYear()} Hannah Yan Han. All rights reserved.
          </div>
          <div className="flex gap-4">
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="text-white hover:text-orange-200">
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M22.46 6c-.77.35-1.6.59-2.47.7a4.3 4.3 0 0 0 1.88-2.37 8.59 8.59 0 0 1-2.72 1.04A4.28 4.28 0 0 0 16.11 4c-2.37 0-4.29 1.92-4.29 4.29 0 .34.04.67.11.99-3.57-.18-6.74-1.89-8.86-4.49a4.28 4.28 0 0 0-.58 2.16c0 1.49.76 2.8 1.92 3.57a4.28 4.28 0 0 1-1.94-.54v.05c0 2.08 1.48 3.82 3.44 4.22-.36.1-.74.16-1.13.16-.28 0-.54-.03-.8-.08.54 1.68 2.12 2.9 3.99 2.93A8.6 8.6 0 0 1 2 19.54a12.13 12.13 0 0 0 6.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.37-.01-.56A8.7 8.7 0 0 0 24 5.1a8.48 8.48 0 0 1-2.54.7z"/></svg>
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-white hover:text-orange-200">
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.51 2.87 8.34 6.84 9.7.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.36-3.37-1.36-.45-1.17-1.1-1.48-1.1-1.48-.9-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.28 2.75 1.05a9.38 9.38 0 0 1 2.5-.34c.85 0 1.71.12 2.5.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.58.69.48A10.01 10.01 0 0 0 22 12.26C22 6.58 17.52 2 12 2z"/></svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-white hover:text-orange-200">
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-9h3v9zm-1.5-10.28c-.97 0-1.75-.79-1.75-1.76s.78-1.76 1.75-1.76c.97 0 1.75.79 1.75 1.76s-.78 1.76-1.75 1.76zm13.5 10.28h-3v-4.5c0-1.07-.02-2.44-1.49-2.44-1.49 0-1.72 1.16-1.72 2.36v4.58h-3v-9h2.88v1.23h.04c.4-.75 1.38-1.54 2.84-1.54 3.04 0 3.6 2 3.6 4.59v4.72z"/></svg>
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
