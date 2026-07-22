'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiMinus, FiMessageCircle } from 'react-icons/fi';

const faqs = [
  {
    category: 'Courses',
    questions: [
      {
        q: 'What is the duration of your training programs?',
        a: 'Our programs range from 3-6 months depending on the course. The Full Stack Development Bootcamp is 6 months, while specialized courses like UI/UX Design are 4 months. We also offer shorter focused courses of 4-8 weeks for specific technologies.',
      },
      {
        q: 'Can I attend classes online?',
        a: 'Yes! We offer both online and offline learning modes. Our online classes are live, interactive sessions with the same curriculum and mentorship quality. All sessions are recorded for later review.',
      },
      {
        q: 'What teaching methodology do you follow?',
        a: 'We follow a project-based learning approach with 70% practical and 30% theory. Students work on real-world projects, participate in code reviews, and follow industry best practices from day one.',
      },
    ],
  },
  {
    category: 'Internships',
    questions: [
      {
        q: 'Are the internships paid?',
        a: 'Yes, most of our internships are paid with competitive stipends ranging from ₹10,000 to ₹30,000 per month based on the role, your skills, and project requirements.',
      },
      {
        q: 'Will I work on real projects?',
        a: 'Absolutely! Our interns work on live client projects and production applications. You will experience real development workflows including Git, code reviews, daily standups, and agile methodologies.',
      },
    ],
  },
  {
    category: 'Placements',
    questions: [
      {
        q: 'Do you provide placement assistance?',
        a: 'Yes! We have a dedicated placement cell with 200+ hiring partners. We provide resume building, mock interviews, portfolio reviews, and direct referrals. 95% of our students get placed within 3 months.',
      },
      {
        q: 'What kind of companies hire from EVANSHI?',
        a: 'Our students are placed in top tech companies including Google, Microsoft, Amazon, Flipkart, startups, and leading IT services companies. The average salary package ranges from ₹8-45 LPA.',
      },
    ],
  },
  {
    category: 'Admissions',
    questions: [
      {
        q: 'What are the prerequisites?',
        a: 'For beginner courses, basic computer knowledge is sufficient. For intermediate and advanced courses, we assess your current skills and recommend the right starting point.',
      },
      {
        q: 'How can I enroll?',
        a: 'You can apply online through our website, visit our office for counseling, or attend a free demo session. Our admission counselors will guide you through the entire process.',
      },
    ],
  },
];

function FAQItem({ question, answer, isOpen, onClick }) {
  return (
    <div className="border border-navy-100 rounded-2xl overflow-hidden hover:border-electric-200 transition-colors">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
      >
        <span className="text-lg font-semibold text-navy-500 pr-4">
          {question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0"
        >
          {isOpen ? (
            <FiMinus className="w-5 h-5 text-electric-500" />
          ) : (
            <FiPlus className="w-5 h-5 text-electric-500" />
          )}
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 text-charcoal-400 leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openItems, setOpenItems] = useState({});

  const toggleItem = (categoryIndex, questionIndex) => {
    const key = `${categoryIndex}-${questionIndex}`;
    setOpenItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <section className="section-padding bg-gradient-to-b from-white to-gray-50">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-electric-50 text-electric-500 font-medium text-sm mb-4">
            Got Questions?
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-navy-500 mb-6">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-xl text-charcoal-400 max-w-3xl mx-auto">
            Everything you need to know about our programs and services
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-12">
          {faqs.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1 }}
            >
              <h3 className="text-2xl font-bold text-navy-500 mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-electric-500 to-cyan-500 flex items-center justify-center text-white text-sm font-bold">
                  {categoryIndex + 1}
                </span>
                {category.category}
              </h3>
              <div className="space-y-3">
                {category.questions.map((faq, questionIndex) => (
                  <FAQItem
                    key={questionIndex}
                    question={faq.q}
                    answer={faq.a}
                    isOpen={openItems[`${categoryIndex}-${questionIndex}`]}
                    onClick={() => toggleItem(categoryIndex, questionIndex)}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Still have questions? */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16 p-12 rounded-3xl bg-gradient-to-br from-electric-50 to-cyan-50 border border-electric-100"
        >
          <FiMessageCircle className="w-16 h-16 text-electric-500 mx-auto mb-6" />
          <h3 className="text-2xl font-bold text-navy-500 mb-4">
            Still have questions?
          </h3>
          <p className="text-charcoal-400 mb-8 max-w-2xl mx-auto">
            Cannot find what you are looking for? Our team is here to help you
            make the right decision for your career.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary">Schedule a Call</button>
            <button className="btn-secondary">Visit Our Office</button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
