import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { LinkedinIcon, Calendar, Mail, Phone } from "lucide-react";

export const Hero = () => {
  return (
    <div className="relative bg-navy text-white flex flex-col">
      <div className="container mx-auto px-6 pt-24 pb-12 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center md:justify-end"
        >
          <img
            src="/lovable-uploads/f0eff5c5-547d-42c8-bf0e-a9652045a413.png"
            alt="Professional headshot"
            className="rounded-full w-64 h-64 object-cover"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center md:text-left"
        >
          <h1 className="text-5xl font-bold mb-4">Holly Vezina</h1>
          <h2 className="text-2xl text-coral mb-6">
            FRACTIONAL HEAD OF PRODUCT/CPO
          </h2>
          <p className="text-lg mb-8 text-gray-300">
            As a Product-executive turned founder, I understand the challenges of building
            a company and bringing product capabilities and mindset onto your team.
          </p>
          <Dialog>
            <DialogTrigger asChild>
              <button className="inline-block bg-coral text-white px-8 py-3 rounded-lg hover:bg-opacity-90 transition-colors mb-16 md:mb-0">
                Let's Connect
              </button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="text-xl font-bold mb-4">Let's Connect!</DialogTitle>
              </DialogHeader>
              <div className="space-y-6">
                <div className="space-y-4">
                  <Button variant="outline" className="w-full" asChild>
                    <a 
                      href="mailto:hmeibling@gmail.com"
                      className="flex items-center justify-center"
                    >
                      <Mail className="mr-2" />
                      hmeibling@gmail.com
                    </a>
                  </Button>
                  <Button variant="outline" className="w-full" asChild>
                    <a 
                      href="tel:+17209349848"
                      className="flex items-center justify-center"
                    >
                      <Phone className="mr-2" />
                      (720) 934-9848
                    </a>
                  </Button>
                  <Button variant="outline" className="w-full" asChild>
                    <a 
                      href="https://www.linkedin.com/in/hollymeibling/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-center"
                    >
                      <LinkedinIcon className="mr-2" />
                      Connect on LinkedIn
                    </a>
                  </Button>
                  <Button variant="outline" className="w-full" asChild>
                    <a 
                      href="https://calendar.app.google/LL4bK4VwUvwkJ6B6A" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-center"
                    >
                      <Calendar className="mr-2" />
                      Schedule a Meeting
                    </a>
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </motion.div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="w-full px-6 pb-20"
      >
        <div className="flex items-center justify-center gap-4 max-w-md mx-auto mb-10" aria-hidden="true">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-coral" />
          <svg width="44" height="22" viewBox="0 0 44 22" fill="none" className="text-coral">
            <path d="M2 21 L15 5 L21 12 L27 3 L42 21" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
            <path d="M24 7.5 L27 3 L30 7.5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" fill="currentColor" fillOpacity="0.35" />
          </svg>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-coral" />
        </div>
        <blockquote className="text-center max-w-2xl mx-auto">
          <p className="text-xl italic text-gray-300 mb-4">
            "Holly helped us to create a focused product strategy that changed the trajectory of our company. And she's also just really great to work with. I can't recommend hiring her enough."
          </p>
          <footer className="text-coral">
            — Brendan K <span className="text-gray-400">(AI Startup)</span>
          </footer>
        </blockquote>
      </motion.div>
    </div>
  );
};