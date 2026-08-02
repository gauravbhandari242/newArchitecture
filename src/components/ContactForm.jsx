import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ContactForm = () => {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate sending an email
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormState({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section className="py-24 bg-premium-light min-h-[80vh] flex items-center">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-premium-gray uppercase tracking-[0.2em] text-xs font-semibold mb-6 block">Get in touch</span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-premium-dark mb-8 leading-tight">Let's build something together.</h1>
            <div className="w-12 h-[1px] bg-premium-dark mb-8"></div>
            <p className="text-premium-gray/80 text-lg leading-relaxed font-light mb-12">
              Whether you have a fully formed vision or just an inkling of an idea, we're here to help bring it to life with precision and style. Fill out the form, and our team will get back to you within 24 hours.
            </p>
            
            <div className="space-y-6">
              <div>
                <h4 className="uppercase tracking-widest text-xs font-semibold text-premium-dark mb-2">Location</h4>
                <p className="text-premium-gray/80 font-light">123 Design Avenue<br />New York, NY 10001</p>
              </div>
              <div>
                <h4 className="uppercase tracking-widest text-xs font-semibold text-premium-dark mb-2">Email</h4>
                <a href="mailto:gaurav@gmail.com" className="text-premium-gray/80 font-light hover:text-premium-dark transition-colors">gaurav@gmail.com</a>
              </div>
              <div>
                <h4 className="uppercase tracking-widest text-xs font-semibold text-premium-dark mb-2">Phone</h4>
                <p className="text-premium-gray/80 font-light">+91 85956 50016</p>
              </div>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.form 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            onSubmit={handleSubmit}
            className="bg-white p-8 md:p-12 shadow-2xl shadow-premium-dark/5 relative"
          >
            {isSubmitted && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 bg-white/95 backdrop-blur-sm z-10 flex flex-col items-center justify-center text-center p-8"
              >
                <div className="w-16 h-16 bg-premium-accent text-white rounded-full flex items-center justify-center mb-6">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <h3 className="font-serif text-3xl text-premium-dark mb-2">Message Sent</h3>
                <p className="text-premium-gray/80">Thank you for reaching out. We will get back to you shortly.</p>
              </motion.div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <motion.div variants={itemVariants} className="relative">
                <input 
                  type="text" 
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent border-b border-premium-gray/30 py-3 outline-none focus:border-premium-dark transition-colors peer"
                  placeholder=" "
                />
                <label className="absolute left-0 top-3 text-premium-gray/60 pointer-events-none transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-premium-dark peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs">
                  Your Name
                </label>
              </motion.div>

              <motion.div variants={itemVariants} className="relative">
                <input 
                  type="email" 
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent border-b border-premium-gray/30 py-3 outline-none focus:border-premium-dark transition-colors peer"
                  placeholder=" "
                />
                <label className="absolute left-0 top-3 text-premium-gray/60 pointer-events-none transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-premium-dark peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs">
                  Email Address
                </label>
              </motion.div>
            </div>

            <motion.div variants={itemVariants} className="relative mb-8">
              <input 
                type="text" 
                name="subject"
                value={formState.subject}
                onChange={handleChange}
                required
                className="w-full bg-transparent border-b border-premium-gray/30 py-3 outline-none focus:border-premium-dark transition-colors peer"
                placeholder=" "
              />
              <label className="absolute left-0 top-3 text-premium-gray/60 pointer-events-none transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-premium-dark peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs">
                Subject
              </label>
            </motion.div>

            <motion.div variants={itemVariants} className="relative mb-10">
              <textarea 
                name="message"
                value={formState.message}
                onChange={handleChange}
                required
                rows="4"
                className="w-full bg-transparent border-b border-premium-gray/30 py-3 outline-none focus:border-premium-dark transition-colors peer resize-none"
                placeholder=" "
              ></textarea>
              <label className="absolute left-0 top-3 text-premium-gray/60 pointer-events-none transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-premium-dark peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs">
                Your Message
              </label>
            </motion.div>

            <motion.div variants={itemVariants}>
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full group relative flex items-center justify-center bg-premium-dark text-white px-8 py-4 uppercase tracking-widest text-sm font-semibold overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  {isSubmitting ? (
                    'Sending...'
                  ) : (
                    <>Send Message <span className="transform transition-transform group-hover:translate-x-1">→</span></>
                  )}
                </span>
                <div className="absolute inset-0 bg-premium-accent transform scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100 z-0"></div>
              </button>
            </motion.div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
