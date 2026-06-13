import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, AlertTriangle, CheckCircle } from 'lucide-react';

const Linkedin = (props) => (
  <svg
    xmlns="http://www.w3.org/2500/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error', or null

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: null });
    }
  };

  const validateForm = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }
    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required';
    if (!formData.message.trim()) tempErrors.message = 'Message is required';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    // Simulate API request delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1800);
  };

  const contactDetails = [
    {
      icon: <Mail className="w-5 h-5 text-indigo-650 dark:text-indigo-400" />,
      label: 'Email',
      value: 'hang.nguyen.pm@gmail.com', // Professional placeholder
      href: 'mailto:hang.nguyen.pm@gmail.com'
    },
    {
      icon: <Linkedin className="w-5 h-5 text-indigo-650 dark:text-indigo-400" />,
      label: 'LinkedIn',
      value: 'linkedin.com/in/hang-nguyen-3b1161264',
      href: 'https://www.linkedin.com/in/hang-nguyen-3b1161264/'
    },
    {
      icon: <MapPin className="w-5 h-5 text-indigo-650 dark:text-indigo-400" />,
      label: 'Location',
      value: 'Antwerp, Belgium (open to Netherlands)',
      href: null
    }
  ];

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-heading"
          >
            Get In Touch
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-16 h-1 bg-indigo-600 dark:bg-indigo-400 mx-auto mt-4 rounded-full origin-left"
          />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-slate-650 dark:text-slate-350"
          >
             Open to collaboration, engineering opportunities, or professional enquiries. Drop me a message below.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 max-w-5xl mx-auto items-stretch">
          
          {/* Contact details list */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-6">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white font-heading">
                Contact Information
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 font-light leading-relaxed">
                Feel free to reach out directly through email, LinkedIn, or by filling out the message form. I usually respond within 24 business hours.
              </p>
            </div>

            <div className="space-y-4 pt-4">
              {contactDetails.map((detail, idx) => (
                <div 
                  key={idx}
                  className="flex items-center gap-4 p-4 rounded-2xl glass border hover:border-indigo-500/20 dark:hover:border-indigo-400/25 transition-all duration-350"
                >
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center shrink-0">
                    {detail.icon}
                  </div>
                  
                  <div>
                    <span className="block text-xs text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider">
                      {detail.label}
                    </span>
                    {detail.href ? (
                      <a 
                        href={detail.href}
                        target={detail.href.startsWith('http') ? '_blank' : undefined}
                        rel={detail.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <span className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-200">
                        {detail.value}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-200/50 dark:border-slate-800/50 text-xs text-slate-450">
              <p>Designed with professional standards. Focus on responsiveness and accessibility.</p>
            </div>
          </motion.div>

          {/* Interactive Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 p-6 sm:p-8 rounded-3xl glass border"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-350 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2.5 rounded-xl border bg-white/50 dark:bg-slate-900/50 text-sm focus:outline-none focus:ring-2 transition-all ${
                    errors.name 
                      ? 'border-rose-350 focus:ring-rose-500/20' 
                      : 'border-slate-200 dark:border-slate-800 focus:ring-indigo-500/20 focus:border-indigo-500'
                  }`}
                  placeholder="John Doe"
                />
                {errors.name && (
                  <span className="text-rose-600 dark:text-rose-400 text-xs mt-1 flex items-center gap-1 font-light">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    {errors.name}
                  </span>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-350 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2.5 rounded-xl border bg-white/50 dark:bg-slate-900/50 text-sm focus:outline-none focus:ring-2 transition-all ${
                    errors.email 
                      ? 'border-rose-350 focus:ring-rose-500/20' 
                      : 'border-slate-200 dark:border-slate-800 focus:ring-indigo-500/20 focus:border-indigo-500'
                  }`}
                  placeholder="john@example.com"
                />
                {errors.email && (
                  <span className="text-rose-600 dark:text-rose-400 text-xs mt-1 flex items-center gap-1 font-light">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    {errors.email}
                  </span>
                )}
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="block text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-350 mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2.5 rounded-xl border bg-white/50 dark:bg-slate-900/50 text-sm focus:outline-none focus:ring-2 transition-all ${
                    errors.subject 
                      ? 'border-rose-350 focus:ring-rose-500/20' 
                      : 'border-slate-200 dark:border-slate-800 focus:ring-indigo-500/20 focus:border-indigo-500'
                  }`}
                  placeholder="Engineering Collaboration / Career Opportunity"
                />
                {errors.subject && (
                  <span className="text-rose-600 dark:text-rose-400 text-xs mt-1 flex items-center gap-1 font-light">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    {errors.subject}
                  </span>
                )}
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-350 mb-1">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2.5 rounded-xl border bg-white/50 dark:bg-slate-900/50 text-sm focus:outline-none focus:ring-2 transition-all ${
                    errors.message 
                      ? 'border-rose-350 focus:ring-rose-500/20' 
                      : 'border-slate-200 dark:border-slate-800 focus:ring-indigo-500/20 focus:border-indigo-500'
                  }`}
                  placeholder="Details of your request..."
                />
                {errors.message && (
                  <span className="text-rose-600 dark:text-rose-400 text-xs mt-1 flex items-center gap-1 font-light">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    {errors.message}
                  </span>
                )}
              </div>

              {/* Success / Error Feedbacks */}
              {submitStatus === 'success' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-emerald-500/10 border border-emerald-500/35 text-emerald-750 dark:text-emerald-400 rounded-xl text-xs sm:text-sm flex items-start gap-2"
                >
                  <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block">Message Sent!</span>
                    <span className="font-light">Thank you. Your message has been simulated successfully. I will get back to you soon.</span>
                  </div>
                </motion.div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-white bg-indigo-650 hover:bg-indigo-600 dark:bg-indigo-500 dark:hover:bg-indigo-400 font-semibold shadow-md shadow-indigo-600/15 disabled:opacity-70 disabled:cursor-not-allowed hover:-translate-y-0.5 transition-all duration-355 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending Message...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
