import React, { useEffect, useRef } from "react";
import { useInView } from "react-intersection-observer";
import {
  ChevronDownIcon,
  StarIcon,
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
} from "@heroicons/react/24/solid";

// The main App component that contains all logic and JSX.
const App = () => {
  // Animated counter component to display stats with a roll-up animation.
  // @ts-ignore

  const AnimatedCounter = ({ end, duration = 2 }) => {
    const [count, setCount] = React.useState(0);
    const [ref, inView] = useInView({ triggerOnce: true });
    const hasAnimated = useRef(false);

    useEffect(() => {
      // The animation runs only once when the component comes into view.
      if (inView && !hasAnimated.current) {
        hasAnimated.current = true;
        // @ts-ignore
        let startTime = null;
        // @ts-ignore

        const step = (timestamp) => {
          // @ts-ignore

          if (!startTime) startTime = timestamp;
          const progress = Math.min(
            (timestamp - startTime) / (duration * 1000),
            1
          );
          setCount(Math.floor(progress * end));
          if (progress < 1) {
            window.requestAnimationFrame(step);
          }
        };
        window.requestAnimationFrame(step);
      }
    }, [inView, end, duration]);

    return <span ref={ref}>{count}</span>;
  };

  // State to manage the open/closed state of FAQ items
  const [openFaq, setOpenFaq] = React.useState(null);
  // @ts-ignore

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white font-inter overflow-hidden relative">
      {/* Background with a subtle image and a dark overlay for depth */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1487546331507-fcf8a5d27ab3?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
        }}
      >
        {/* Dark overlay to make content pop and mute the background image */}
        <div className="absolute inset-0 bg-gray-950 opacity-90"></div>
      </div>

      {/* Animated SVG lines for a dynamic, premium background element */}
      <svg
        className="absolute inset-0 w-full h-full z-10"
        viewBox="0 0 1440 800"
        fill="none"
      >
        <path
          d="M 0 200 C 200 100, 400 300, 600 200 S 1000 0, 1200 100 S 1440 400, 1440 400"
          stroke="url(#gradient1)"
          strokeWidth="2"
          opacity="0.2"
          className="animate-svg-line"
        />
        <path
          d="M 1440 600 C 1200 700, 1000 500, 800 600 S 400 800, 200 700 S 0 500, 0 500"
          stroke="url(#gradient2)"
          strokeWidth="2"
          opacity="0.2"
          className="animate-svg-line delay-500"
        />
        <defs>
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#007bff" />
            <stop offset="100%" stopColor="#00c6ff" />
          </linearGradient>
          <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#e94e77" />
            <stop offset="100%" stopColor="#f55d3e" />
          </linearGradient>
        </defs>
      </svg>

      {/* Main content container with a higher z-index */}
      <div className="relative z-20">
        {/* Navigation */}
        <nav className="py-6 px-8 flex justify-between items-center backdrop-blur-sm bg-gray-950 bg-opacity-30">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg shadow-lg"></div>
            <span className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">
              M-Takwimu
            </span>
          </div>
          <div className="hidden md:flex space-x-8 text-sm font-medium">
            <a
              href="#features"
              className="hover:text-cyan-300 transition-colors duration-300"
            >
              Features
            </a>
            <a
              href="#reviews"
              className="hover:text-cyan-300 transition-colors duration-300"
            >
              Reviews
            </a>
            <a
              href="#faq"
              className="hover:text-cyan-300 transition-colors duration-300"
            >
              FAQs
            </a>
            <a
              href="#contact"
              className="hover:text-cyan-300 transition-colors duration-300"
            >
              Contact
            </a>
          </div>
          <button className="bg-gradient-to-r from-blue-500 to-cyan-500 px-6 py-2 rounded-full font-medium shadow-xl hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 transform hover:-translate-y-1">
            Get Started
          </button>
        </nav>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-8 pt-24 pb-32 relative">
          {/* Animated SVG lines for a dynamic, premium background element */}
          <svg
            className="absolute inset-0 w-full h-full z-10"
            viewBox="0 0 1440 800"
            fill="none"
          >
            <path
              d="M 0 200 C 200 100, 400 300, 600 200 S 1000 0, 1200 100 S 1440 400, 1440 400"
              stroke="url(#gradient1)"
              strokeWidth="2"
              opacity="0.2"
              className="animate-svg-line"
            />
            <path
              d="M 1440 600 C 1200 700, 1000 500, 800 600 S 400 800, 200 700 S 0 500, 0 500"
              stroke="url(#gradient2)"
              strokeWidth="2"
              opacity="0.2"
              className="animate-svg-line delay-500"
            />
            <defs>
              <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#007bff" />
                <stop offset="100%" stopColor="#00c6ff" />
              </linearGradient>
              <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#e94e77" />
                <stop offset="100%" stopColor="#f55d3e" />
              </linearGradient>
            </defs>
          </svg>
          <div className="flex flex-col md:flex-row items-center relative z-20">
            <div className="md:w-1/2 mb-16 md:mb-0">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                Transform Your{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">
                  Financial Data
                </span>{" "}
                Into Actionable Insights
              </h1>
              <p className="text-xl text-gray-400 mb-10 max-w-lg">
                Advanced analytics for your M-PESA transactions. Understand your
                spending patterns, optimize costs, and take control of your
                financial health.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <button className="bg-gradient-to-r from-blue-500 to-cyan-500 px-8 py-4 rounded-full font-medium text-lg shadow-xl hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 transform hover:-translate-y-1">
                  Start Free Trial
                </button>
                <button className="bg-gray-800 px-8 py-4 rounded-full font-medium text-lg border border-gray-700 hover:bg-gray-700 transition-all duration-300">
                  View Demo
                </button>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="absolute -inset-5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur-3xl opacity-30 animate-pulse-slow"></div>
                <div className="relative bg-gray-800 bg-opacity-70 backdrop-blur-md rounded-2xl p-6 border border-gray-700 shadow-2xl animate-fade-in-up">
                  <div className="flex justify-between items-center mb-6">
                    <div className="text-lg font-semibold">
                      Financial Dashboard
                    </div>
                    <div className="text-sm text-cyan-400">Live Preview</div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-4 bg-gray-900 rounded-lg animate-slide-in-right">
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-cyan-400 rounded-full mr-3"></div>
                        <span>Daily Spending</span>
                      </div>
                      <div className="font-mono text-cyan-300">Ksh 2,450</div>
                    </div>
                    <div className="flex justify-between items-center p-4 bg-gray-900 rounded-lg animate-slide-in-right delay-200">
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-fuchsia-400 rounded-full mr-3"></div>
                        <span>Fuliza Usage</span>
                      </div>
                      <div className="font-mono text-fuchsia-300">
                        Ksh 1,200
                      </div>
                    </div>
                    <div className="flex justify-between items-center p-4 bg-gray-900 rounded-lg animate-slide-in-right delay-400">
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-lime-400 rounded-full mr-3"></div>
                        <span>Monthly Savings</span>
                      </div>
                      <div className="font-mono text-lime-300">+Ksh 8,500</div>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-gray-700">
                    <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 w-3/4 animate-fill-bar"></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-400 mt-2">
                      <span>Financial Health Score</span>
                      <span>76%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-gray-800 bg-opacity-40 backdrop-blur-md py-16 border-y border-gray-700">
          <div className="max-w-7xl mx-auto px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div className="space-y-2">
                <div className="text-4xl font-bold text-cyan-400">
                  <AnimatedCounter end={95} />%
                </div>
                <div className="text-gray-400">
                  Users Improve Spending Habits
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold text-fuchsia-400">
                  Ksh <AnimatedCounter end={12000} />
                </div>
                <div className="text-gray-400">Average Annual Savings</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold text-lime-400">
                  <AnimatedCounter end={87} />%
                </div>
                <div className="text-gray-400">Reduction in Overdraft Fees</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold text-blue-400">
                  <AnimatedCounter end={50000} />+
                </div>
                <div className="text-gray-400">Transactions Analyzed Daily</div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24">
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-20">
              <h2 className="text-4xl font-bold mb-4">
                Powerful Financial Insights
              </h2>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                Unlock the full potential of your transaction data with our
                advanced analytics platform
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="bg-gray-800 bg-opacity-40 backdrop-blur-md p-8 rounded-2xl border border-gray-700 hover:border-blue-500 transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-6 shadow-xl">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3">
                  Spending Behavior Insights
                </h3>
                <p className="text-gray-400">
                  Track daily, weekly, and monthly spending patterns with
                  interactive visualizations and detailed breakdowns.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="bg-gray-800 bg-opacity-40 backdrop-blur-md p-8 rounded-2xl border border-gray-700 hover:border-fuchsia-500 transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-14 h-14 bg-gradient-to-br from-fuchsia-500 to-pink-500 rounded-xl flex items-center justify-center mb-6 shadow-xl">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3">
                  Cost & Fee Analysis
                </h3>
                <p className="text-gray-400">
                  Identify hidden transaction costs and optimize your spending
                  to minimize fees and maximize savings.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="bg-gray-800 bg-opacity-40 backdrop-blur-md p-8 rounded-2xl border border-gray-700 hover:border-lime-500 transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-14 h-14 bg-gradient-to-br from-lime-500 to-teal-500 rounded-xl flex items-center justify-center mb-6 shadow-xl">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3">
                  Fuliza-Specific Insights
                </h3>
                <p className="text-gray-400">
                  Monitor your overdraft usage, track repayment progress, and
                  reduce reliance on short-term borrowing.
                </p>
              </div>

              {/* Feature 4 */}
              <div className="bg-gray-800 bg-opacity-40 backdrop-blur-md p-8 rounded-2xl border border-gray-700 hover:border-amber-500 transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center mb-6 shadow-xl">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3">
                  Balance & Liquidity Monitoring
                </h3>
                <p className="text-gray-400">
                  Track your cash flow patterns, identify periods of low
                  balance, and maintain healthy financial liquidity.
                </p>
              </div>

              {/* Feature 5 */}
              <div className="bg-gray-800 bg-opacity-40 backdrop-blur-md p-8 rounded-2xl border border-gray-700 hover:border-rose-500 transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-14 h-14 bg-gradient-to-br from-rose-500 to-pink-500 rounded-xl flex items-center justify-center mb-6 shadow-xl">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3">
                  Advanced Predictive Insights
                </h3>
                <p className="text-gray-400">
                  Get AI-powered predictions for future spending, anomaly
                  detection, and personalized financial recommendations.
                </p>
              </div>

              {/* Feature 6 */}
              <div className="bg-gray-800 bg-opacity-40 backdrop-blur-md p-8 rounded-2xl border border-gray-700 hover:border-indigo-500 transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center mb-6 shadow-xl">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3">
                  Smart Categorization
                </h3>
                <p className="text-gray-400">
                  Automatically categorize transactions into meaningful groups
                  like Food, Transport, and Utilities for better budgeting.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* User Reviews Section */}
        <section
          id="reviews"
          className="py-24 bg-gray-900 bg-opacity-40 backdrop-blur-md"
        >
          <div className="max-w-7xl mx-auto px-8 text-center">
            <h2 className="text-4xl font-bold mb-4">What Our Users Say</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-16">
              Hear from people who have transformed their financial lives with
              M-Takwimu.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Review 1 */}
              <div className="bg-gray-800 bg-opacity-70 p-8 rounded-2xl border border-gray-700 shadow-xl transform hover:scale-105 transition-transform duration-300">
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} className="h-5 w-5 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 italic mb-6">
                  "M-Takwimu helped me finally understand where all my money was
                  going. I've saved so much just by identifying my spending
                  habits!"
                </p>
                <div className="flex items-center justify-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gray-600"></div>
                  <div>
                    <div className="font-semibold text-white">Jane Doe</div>
                    <div className="text-sm text-gray-400">Entrepreneur</div>
                  </div>
                </div>
              </div>

              {/* Review 2 */}
              <div className="bg-gray-800 bg-opacity-70 p-8 rounded-2xl border border-gray-700 shadow-xl transform hover:scale-105 transition-transform duration-300">
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} className="h-5 w-5 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 italic mb-6">
                  "The Fuliza insights are a game-changer. I was able to pay off
                  my overdraft much faster thanks to the clear tracking and
                  reminders."
                </p>
                <div className="flex items-center justify-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gray-600"></div>
                  <div>
                    <div className="font-semibold text-white">John Smith</div>
                    <div className="text-sm text-gray-400">Freelancer</div>
                  </div>
                </div>
              </div>

              {/* Review 3 */}
              <div className="bg-gray-800 bg-opacity-70 p-8 rounded-2xl border border-gray-700 shadow-xl transform hover:scale-105 transition-transform duration-300">
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} className="h-5 w-5 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 italic mb-6">
                  "Finally, a financial tool that understands the local context.
                  The automated categorization is incredibly accurate and saves
                  me so much time."
                </p>
                <div className="flex items-center justify-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gray-600"></div>
                  <div>
                    <div className="font-semibold text-white">Mary Wanjiku</div>
                    <div className="text-sm text-gray-400">Student</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs Section */}
        <section id="faq" className="py-24">
          <div className="max-w-4xl mx-auto px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-gray-400">
                Find answers to the most common questions about our platform.
              </p>
            </div>
            <div className="space-y-6">
              {/* FAQ Item 1 */}
              <div
                className="bg-gray-800 bg-opacity-40 backdrop-blur-md rounded-2xl border border-gray-700 p-6 transition-all duration-300 cursor-pointer"
                onClick={() => toggleFaq(0)}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-200">
                    How does M-Takwimu analyze my M-PESA data?
                  </h3>
                  <ChevronDownIcon
                    className={`h-6 w-6 transform transition-transform duration-300 ${
                      openFaq === 0 ? "rotate-180" : ""
                    }`}
                  />
                </div>
                {openFaq === 0 && (
                  <p className="mt-4 text-gray-400 animate-fade-in-down">
                    We securely connect to your M-PESA account (with your
                    explicit permission) to access and analyze your transaction
                    history. Our algorithms then categorize your spending,
                    calculate fees, and provide personalized insights.
                  </p>
                )}
              </div>

              {/* FAQ Item 2 */}
              <div
                className="bg-gray-800 bg-opacity-40 backdrop-blur-md rounded-2xl border border-gray-700 p-6 transition-all duration-300 cursor-pointer"
                onClick={() => toggleFaq(1)}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-200">
                    Is my financial data safe?
                  </h3>
                  <ChevronDownIcon
                    className={`h-6 w-6 transform transition-transform duration-300 ${
                      openFaq === 1 ? "rotate-180" : ""
                    }`}
                  />
                </div>
                {openFaq === 1 && (
                  <p className="mt-4 text-gray-400 animate-fade-in-down">
                    Yes, your security is our top priority. We use
                    industry-standard encryption protocols to ensure your data
                    is always protected and never shared with third parties
                    without your consent.
                  </p>
                )}
              </div>

              {/* FAQ Item 3 */}
              <div
                className="bg-gray-800 bg-opacity-40 backdrop-blur-md rounded-2xl border border-gray-700 p-6 transition-all duration-300 cursor-pointer"
                onClick={() => toggleFaq(2)}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-200">
                    What are the pricing plans?
                  </h3>
                  <ChevronDownIcon
                    className={`h-6 w-6 transform transition-transform duration-300 ${
                      openFaq === 2 ? "rotate-180" : ""
                    }`}
                  />
                </div>
                {openFaq === 2 && (
                  <p className="mt-4 text-gray-400 animate-fade-in-down">
                    We offer a free trial that gives you access to basic
                    analytics. For more advanced features like predictive
                    insights and unlimited transaction analysis, we have several
                    subscription tiers. You can find more details on our pricing
                    page.
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Us Section */}
        <section
          id="contact"
          className="py-24 bg-gray-900 bg-opacity-40 backdrop-blur-md"
        >
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Get in Touch</h2>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                Have a question or need support? We'd love to hear from you.
              </p>
            </div>

            <div className="flex flex-col md:flex-row gap-12">
              {/* Contact Information */}
              <div className="md:w-1/3 space-y-8">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-gray-800 rounded-full border border-gray-700">
                    <MapPinIcon className="h-6 w-6 text-cyan-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Our Office</h4>
                    <p className="text-gray-400">
                      123 Financial Way, Nairobi, Kenya
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-gray-800 rounded-full border border-gray-700">
                    <PhoneIcon className="h-6 w-6 text-cyan-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Phone Number</h4>
                    <p className="text-gray-400">+254 712 345 678</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-gray-800 rounded-full border border-gray-700">
                    <EnvelopeIcon className="h-6 w-6 text-cyan-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Email Us</h4>
                    <p className="text-gray-400">support@M-Takwimu.com</p>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="md:w-2/3">
                <form className="space-y-6 bg-gray-800 bg-opacity-70 p-8 rounded-2xl border border-gray-700 shadow-2xl">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-300 mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                        placeholder="Jane Doe"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-300 mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-medium text-gray-300 mb-2"
                    >
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                      placeholder="Inquiry about pricing"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-300 mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      // @ts-ignore

                      rows="4"
                      className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                      placeholder="Your message..."
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 px-8 py-4 rounded-full font-medium text-lg shadow-xl hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 transform hover:-translate-y-1"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="max-w-5xl mx-auto px-8 text-center">
            <h2 className="text-4xl font-bold mb-6">
              Ready to Transform Your Financial Life?
            </h2>
            <p className="text-xl text-gray-400 mb-10 max-w-3xl mx-auto">
              Join thousands of users who have already taken control of their
              finances with our powerful insights platform.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button className="bg-gradient-to-r from-blue-500 to-cyan-500 px-8 py-4 rounded-full font-medium text-lg shadow-xl hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 transform hover:-translate-y-1">
                Get Started For Free
              </button>
              <button className="bg-gray-800 px-8 py-4 rounded-full font-medium text-lg border border-gray-700 hover:bg-gray-700 transition-all duration-300">
                Schedule a Demo
              </button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-950 bg-opacity-70 backdrop-blur-md py-12 border-t border-gray-800">
          <div className="max-w-7xl mx-auto px-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center space-x-2 mb-6 md:mb-0">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg"></div>
                <span className="text-xl font-bold">M-Takwimu</span>
              </div>
              <div className="flex space-x-6 text-gray-400 text-sm">
                <a
                  href="#"
                  className="hover:text-cyan-400 transition-colors duration-300"
                >
                  Privacy Policy
                </a>
                <a
                  href="#"
                  className="hover:text-cyan-400 transition-colors duration-300"
                >
                  Terms of Service
                </a>
                <a
                  href="#"
                  className="hover:text-cyan-400 transition-colors duration-300"
                >
                  Contact Us
                </a>
              </div>
            </div>
            <div className="mt-8 text-center text-gray-500 text-sm">
              © {new Date().getFullYear()} M-Takwimu. All rights reserved.
            </div>
          </div>
        </footer>
      </div>

      {/* Global styles for animations and custom classes */}
      <style>
        {`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');

        .font-inter {
          font-family: 'Inter', sans-serif;
        }
        
        @keyframes pulse-slow {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.05); opacity: 0.8; }
        }
        .animate-pulse-slow {
          animation: pulse-slow 6s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        @keyframes svg-line-animation {
          0% { stroke-dashoffset: 1000; }
          100% { stroke-dashoffset: 0; }
        }
        .animate-svg-line {
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
          animation: svg-line-animation 10s ease-in-out infinite alternate;
        }
        .delay-500 {
            animation-delay: 5s;
        }
        
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out;
        }

        @keyframes slide-in-right {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-slide-in-right {
          animation: slide-in-right 0.8s ease-out;
        }
        .delay-200 { animation-delay: 0.2s; }
        .delay-400 { animation-delay: 0.4s; }

        @keyframes fill-bar {
          from {
            width: 0%;
          }
          to {
            width: 75%; /* Adjust to match the final width */
          }
        }
        .animate-fill-bar {
          animation: fill-bar 1.5s ease-out;
        }

        @keyframes fade-in-down {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-down {
          animation: fade-in-down 0.5s ease-out;
        }
      `}
      </style>
    </div>
  );
};

export default App;
