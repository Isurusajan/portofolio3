import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, Copy, Check, MessageSquare, Sparkles } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('idle');
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const serviceID = 'service_spxc79p';
    const templateID = 'template_ybfldqr';
    const publicKey = 'wNG5OgkFFIIdY49_y';

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      subject: formData.subject,
      message: formData.message,
    };

    try {
      await emailjs.send(serviceID, templateID, templateParams, publicKey);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error('Email sending error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus('idle'), 4000);
    }
  };

  const contactInfo = [
    {
      key: 'email',
      icon: Mail,
      label: 'Email Address',
      value: 'isurusajan9@gmail.com',
      actionText: 'Send email',
      link: 'mailto:isurusajan9@gmail.com',
      copyValue: 'isurusajan9@gmail.com',
    },
    {
      key: 'phone',
      icon: Phone,
      label: 'Phone / WhatsApp',
      value: '+94 75 479 6701',
      actionText: 'Call now',
      link: 'tel:+94754796701',
      copyValue: '+94754796701',
    },
    {
      key: 'location',
      icon: MapPin,
      label: 'Location',
      value: 'Galle / Moratuwa, Sri Lanka',
      actionText: 'Available remotely & on-site',
      link: null,
      copyValue: null,
    },
  ];

  return (
    <section className="section-padding min-h-screen relative">
      {/* Background ambient lighting */}
      <div className="absolute top-28 left-1/3 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="container-width px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border border-blue-500/30 text-cyan-300 text-xs font-mono font-medium">
            <Sparkles size={13} className="text-cyan-400" />
            <span>LET&apos;S CONNECT</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Get In <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Have a project in mind, an internship opportunity, or just want to discuss software engineering? Drop me a message anytime!
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card p-6 sm:p-8 rounded-2xl border border-slate-800 space-y-4">
              <h2 className="text-2xl font-bold text-white">Let&apos;s build something great</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                I am actively seeking software engineering internship opportunities. I respond quickly and would love to learn more about your team and tech stack.
              </p>
            </div>

            {/* Contact cards */}
            <div className="space-y-3">
              {contactInfo.map((info) => {
                const IconComponent = info.icon;
                return (
                  <div
                    key={info.key}
                    className="glass-card p-4 sm:p-5 rounded-2xl border border-slate-800/80 flex items-center justify-between group hover:border-cyan-500/30 transition-all duration-200"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-cyan-400">
                        <IconComponent size={22} />
                      </div>
                      <div>
                        <div className="text-xs font-mono text-slate-400">{info.label}</div>
                        {info.link ? (
                          <a
                            href={info.link}
                            className="text-white text-sm font-semibold hover:text-cyan-300 transition-colors"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <div className="text-white text-sm font-semibold">{info.value}</div>
                        )}
                        <div className="text-[11px] text-slate-500">{info.actionText}</div>
                      </div>
                    </div>

                    {info.copyValue && (
                      <button
                        onClick={() => handleCopy(info.copyValue, info.key)}
                        className="p-2 rounded-lg bg-slate-950/60 text-slate-400 hover:text-cyan-300 hover:bg-slate-800/60 border border-slate-800 transition-colors"
                        title="Copy to clipboard"
                        aria-label={`Copy ${info.label}`}
                      >
                        {copiedKey === info.key ? (
                          <Check size={16} className="text-emerald-400" />
                        ) : (
                          <Copy size={16} />
                        )}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Quick response badge card */}
            <div className="glass-card p-5 rounded-2xl border border-emerald-500/20 bg-emerald-950/10">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                <div>
                  <h4 className="text-xs font-bold text-emerald-300 uppercase tracking-wider font-mono">
                    Fast Turnaround
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Typically responds within a few hours. For urgent contact, reach out on WhatsApp or LinkedIn.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7 glass-card p-6 sm:p-10 rounded-2xl border border-slate-800">
            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-slate-800/80">
              <MessageSquare size={20} className="text-cyan-400" />
              <h3 className="text-lg font-bold text-white">Send a Direct Message</h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono text-slate-300 mb-2 uppercase">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all"
                    placeholder="Jane Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono text-slate-300 mb-2 uppercase">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all"
                    placeholder="jane@company.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-mono text-slate-300 mb-2 uppercase">
                  Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all"
                  placeholder="Software Engineering Internship / Project Discussion"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono text-slate-300 mb-2 uppercase">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all resize-y"
                  placeholder="Hello Isuru, I came across your portfolio and would like to talk about..."
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold text-sm shadow-lg shadow-blue-500/25 hover:shadow-cyan-500/30 transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                    <span>Transmitting Message...</span>
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              {/* Status messages */}
              {submitStatus === 'success' && (
                <div className="flex items-center space-x-2.5 text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-xl text-xs sm:text-sm animate-fadeInUp">
                  <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
                  <span>Your message has been sent successfully! I will get back to you shortly.</span>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="flex items-center space-x-2.5 text-red-300 bg-red-500/10 border border-red-500/30 p-4 rounded-xl text-xs sm:text-sm animate-fadeInUp">
                  <AlertCircle size={18} className="text-red-400 shrink-0" />
                  <span>Something went wrong while sending. You can also email directly to isurusajan9@gmail.com</span>
                </div>
              )}
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;