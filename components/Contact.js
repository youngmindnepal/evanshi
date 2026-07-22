'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
  Clock,
  Check,
  ArrowUpRight,
  Headphones,
  Calendar,
  Zap,
} from 'lucide-react';

const quickReplies = [
  'Career Counseling',
  'Course Enrollment',
  'Internship Program',
  'Partnership',
  'General Inquiry',
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    type: 'GENERAL',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [copied, setCopied] = useState(false);
  const [selectedQuickReply, setSelectedQuickReply] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setIsSuccess(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          type: 'GENERAL',
          subject: '',
          message: '',
        });
        setTimeout(() => setIsSuccess(false), 5000);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText('hello@evanshi.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleQuickReply = (reply) => {
    setSelectedQuickReply(reply);
    setFormData((prev) => ({
      ...prev,
      subject: reply,
      type:
        reply === 'Career Counseling'
          ? 'COUNSELING'
          : reply === 'Course Enrollment'
          ? 'ENROLLMENT'
          : reply === 'Internship Program'
          ? 'INTERNSHIP'
          : reply === 'Partnership'
          ? 'PARTNERSHIP'
          : 'GENERAL',
    }));
  };

  return (
    <section
      className="relative section overflow-hidden"
      style={{ background: 'var(--bg)' }}
    >
      <div className="absolute inset-0 field-grid" />
      <div className="container-max relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="badge mb-8">
            <Zap size={14} className="text-[var(--gold)]" />
            Let's Connect
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black mb-6">
            Get in{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[var(--accent)] to-[var(--gold)]">
              Touch
            </span>
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Have a project in mind? Let's create something extraordinary
            together.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
          {[
            {
              id: 'call',
              icon: Phone,
              title: 'Schedule a Call',
              description: 'Book a 15-min discovery call',
              action: 'Book Now',
            },
            {
              id: 'email',
              icon: Mail,
              title: 'Email Us',
              description: 'We respond within 2 hours',
              action: 'Copy Email',
            },
            {
              id: 'whatsapp',
              icon: MessageCircle,
              title: 'WhatsApp',
              description: 'Quick chat support',
              action: 'Start Chat',
            },
          ].map((option, index) => (
            <motion.div
              key={option.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              onClick={() => {
                if (option.id === 'email') copyEmail();
                if (option.id === 'whatsapp')
                  window.open('https://wa.me/919876543210', '_blank');
                if (option.id === 'call') window.open('tel:+919876543210');
              }}
              className="card p-6 cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--accent)] to-[var(--gold)] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <option.icon size={24} className="text-white" />
              </div>
              <h3 className="font-semibold mb-1">{option.title}</h3>
              <p className="text-sm text-muted mb-4">{option.description}</p>
              <span className="text-sm font-medium text-[var(--accent)] flex items-center gap-1">
                {option.id === 'email' && copied ? 'Copied!' : option.action}
                <ArrowUpRight size={16} />
              </span>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-3">
            <div className="card p-8">
              <div className="flex flex-wrap gap-2 mb-8">
                {quickReplies.map((reply) => (
                  <button
                    key={reply}
                    onClick={() => handleQuickReply(reply)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      selectedQuickReply === reply
                        ? 'btn btn-primary'
                        : 'text-muted border hover:text-[var(--text)]'
                    }`}
                    style={
                      selectedQuickReply !== reply
                        ? { borderColor: 'var(--border)' }
                        : {}
                    }
                  >
                    {reply}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {[
                    {
                      name: 'name',
                      label: 'Full Name',
                      type: 'text',
                      placeholder: 'John Doe',
                    },
                    {
                      name: 'email',
                      label: 'Email Address',
                      type: 'email',
                      placeholder: 'john@example.com',
                    },
                  ].map((field) => (
                    <div key={field.name}>
                      <label className="label">{field.label} *</label>
                      <input
                        type={field.type}
                        name={field.name}
                        value={formData[field.name]}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            [field.name]: e.target.value,
                          }))
                        }
                        required
                        className="field"
                        placeholder={field.placeholder}
                      />
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="label">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          phone: e.target.value,
                        }))
                      }
                      className="field"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  <div>
                    <label className="label">Inquiry Type *</label>
                    <select
                      name="type"
                      value={formData.type}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          type: e.target.value,
                        }))
                      }
                      className="field"
                    >
                      <option value="GENERAL">General Inquiry</option>
                      <option value="COUNSELING">Career Counseling</option>
                      <option value="INTERNSHIP">Internship Application</option>
                      <option value="ENROLLMENT">Course Enrollment</option>
                      <option value="PARTNERSHIP">Partnership</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="label">Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        subject: e.target.value,
                      }))
                    }
                    required
                    className="field"
                    placeholder="What's this about?"
                  />
                </div>
                <div>
                  <label className="label">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        message: e.target.value,
                      }))
                    }
                    required
                    rows={5}
                    className="field resize-none"
                    placeholder="Tell us about your project or requirements..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary w-full py-4 gap-2 text-lg"
                  style={{
                    background:
                      'linear-gradient(135deg, var(--accent), var(--gold))',
                  }}
                >
                  {isSubmitting ? (
                    'Processing...'
                  ) : isSuccess ? (
                    <>
                      <Check size={20} />
                      Sent Successfully!
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="card p-8">
              <div className="flex items-center gap-4 mb-6">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{
                    background:
                      'linear-gradient(135deg, var(--accent), var(--gold))',
                  }}
                >
                  <Headphones size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">24/7 Support</h3>
                  <p className="text-sm text-muted">
                    We're here to help anytime
                  </p>
                </div>
              </div>
              {[
                { icon: Phone, label: 'Phone', value: '+91 98765 43210' },
                { icon: Mail, label: 'Email', value: 'hello@evanshi.com' },
                { icon: MapPin, label: 'Location', value: 'Bengaluru, India' },
                { icon: Clock, label: 'Hours', value: 'Mon-Sat, 9AM-7PM' },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-[var(--surface-2)] transition-colors"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ background: 'var(--surface-2)' }}
                  >
                    <item.icon
                      size={16}
                      style={{ color: 'var(--text-muted)' }}
                    />
                  </div>
                  <div>
                    <p className="text-xs text-muted">{item.label}</p>
                    <p className="text-sm font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div
              className="card p-8 text-center"
              style={{
                background:
                  'linear-gradient(135deg, var(--accent-soft), var(--gold-soft))',
              }}
            >
              <Calendar
                size={32}
                className="mx-auto mb-4 text-[var(--accent)]"
              />
              <h3 className="font-semibold text-lg mb-2">Book a Meeting</h3>
              <p className="text-sm text-muted mb-4">
                Schedule a free consultation
              </p>
              <button className="btn btn-primary w-full">Book Now</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
