"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from '@emailjs/browser';
import { Send, CheckCircle, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Button } from "@/components/ui/button";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const form = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!form.current) return;
    
    // Simple honeypot spam check
    const formData = new FormData(form.current);
    if (formData.get("botcheck")) {
      return;
    }

    setIsSubmitting(true);

    emailjs
      .sendForm(
        "service_8cysmla",
        "template_r7cipw8",
        form.current,
        {
          publicKey: "WXQLKslOmfbMpdhMW",
        }
      )
      .then(
        () => {
          setIsSubmitting(false);
          setIsSuccess(true);
          form.current?.reset();
          
          // Reset after showing success state
          setTimeout(() => {
            setIsSuccess(false);
          }, 5000);
        },
        (error) => {
          setIsSubmitting(false);
          setErrorMsg("Failed to send message. Please check your credentials or try again later.");
          console.error('EmailJS Error:', error);
        }
      );
  };

  return (
    <section id="contact" className="py-24 bg-slate-50 dark:bg-slate-900/50 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-6xl mx-auto glass-card dark:bg-slate-900/80 rounded-3xl overflow-hidden shadow-xl border border-white/60 dark:border-slate-700">
          <div className="flex flex-col lg:flex-row">
            
            {/* Left Side: Info */}
            <div className="lg:w-5/12 bg-orange-500 p-10 md:p-14 text-white flex flex-col justify-between relative overflow-hidden">
              {/* Decorative background elements */}
              <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-orange-400 rounded-full opacity-50 blur-3xl"></div>
              <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-orange-600 rounded-full opacity-50 blur-3xl"></div>
              
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Let's Work Together</h2>
                <p className="text-orange-50 mb-8 leading-relaxed">
                  I'm currently looking for opportunities, collaborations, and exciting projects. 
                  Whether you have a question, internship opportunity, project idea, or just want to connect, I'd love to hear from you.
                </p>
                
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-400/30 border border-orange-400/50 backdrop-blur-sm mb-12">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                  </span>
                  <span className="font-medium text-sm">Available for Opportunities</span>
                </div>
              </div>

              <div className="relative z-10">
                <p className="text-orange-100 mb-4 font-medium">Connect with me</p>
                <div className="flex gap-4">
                  <a href="https://linkedin.com/in/yashvardhan-singh-b31800328" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-orange-600/50 hover:bg-white hover:text-orange-500 flex items-center justify-center transition-all duration-300 transform hover:-translate-y-1">
                    <FaLinkedin className="w-5 h-5" />
                  </a>
                  <a href="https://github.com/YashvardhanSinghChampawat" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-orange-600/50 hover:bg-white hover:text-orange-500 flex items-center justify-center transition-all duration-300 transform hover:-translate-y-1">
                    <FaGithub className="w-5 h-5" />
                  </a>
                  <a href="mailto:yashschampwat@gmail.com" className="w-12 h-12 rounded-full bg-orange-600/50 hover:bg-white hover:text-orange-500 flex items-center justify-center transition-all duration-300 transform hover:-translate-y-1">
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Side: Form */}
            <div className="lg:w-7/12 p-10 md:p-14 bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm relative">
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="h-full flex flex-col items-center justify-center text-center py-20"
                  >
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", bounce: 0.5, duration: 0.6 }}
                      className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-6"
                    >
                      <CheckCircle className="w-12 h-12" />
                    </motion.div>
                    <h3 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-4">Message Sent!</h3>
                    <p className="text-slate-600 dark:text-slate-400 max-w-sm mx-auto">
                      Message sent successfully. I'll get back to you soon.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form 
                    key="form"
                    ref={form}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="flex flex-col h-full"
                  >
                    <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-8">Send me a message</h3>
                    
                    {errorMsg && (
                      <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-xl text-sm border border-red-100 dark:border-red-800/50">
                        {errorMsg}
                      </div>
                    )}

                    {/* Honeypot field */}
                    <input type="text" name="botcheck" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div className="space-y-2">
                        <label htmlFor="user_name" className="text-sm font-medium text-slate-700 dark:text-slate-300">Your Name</label>
                        <input 
                          type="text" 
                          id="name" 
                          name="name"
                          required
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                          placeholder="John Doe"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="user_email" className="text-sm font-medium text-slate-700 dark:text-slate-300">Email Address</label>
                        <input 
                          type="email" 
                          id="email" 
                          name="email"
                          required
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2 mb-6">
                      <label htmlFor="subject" className="text-sm font-medium text-slate-700 dark:text-slate-300">Subject</label>
                      <input 
                        type="text" 
                        id="subject" 
                        name="subject"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                        placeholder="How can we help you?"
                      />
                    </div>
                    
                    <div className="space-y-2 mb-8 flex-grow">
                      <label htmlFor="message" className="text-sm font-medium text-slate-700 dark:text-slate-300">Message</label>
                      <textarea 
                        id="message" 
                        name="message"
                        required
                        rows={5}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all resize-none"
                        placeholder="Write your message here..."
                      ></textarea>
                    </div>
                    
                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full sm:w-auto self-start mt-auto relative overflow-hidden group"
                      disabled={isSubmitting}
                    >
                      <span className={`flex items-center ${isSubmitting ? 'opacity-0' : 'opacity-100'}`}>
                        Send Message
                        <Send className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </span>
                      {isSubmitting && (
                        <span className="absolute inset-0 flex items-center justify-center">
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Sending...
                        </span>
                      )}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
