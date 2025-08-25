import React, { useState, useEffect } from "react";
import {
  CloudArrowDownIcon,
  CloudArrowUpIcon,
  CommandLineIcon,
  DevicePhoneMobileIcon,
  LinkIcon,
  ServerStackIcon,
} from "@heroicons/react/24/outline";

const OnboardingPage = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const steps = [
    {
      title: "Download SMS Backup & Restore",
      description:
        "Install the app from Google Play Store to get started with backing up your SMS data.",
      icon: <CloudArrowDownIcon className="h-8 w-8 text-indigo-400" />,
      details:
        "Search for 'SMS Backup & Restore' on the Play Store or use the link below to download it directly.",
      action: "Download App",
      link: "https://play.google.com/store/apps/details?id=com.riteshsahu.SMSBackupRestore",
    },
    {
      title: "Setup Google Drive Backup",
      description:
        "Configure the app to automatically backup your SMS to Google Drive.",
      icon: <ServerStackIcon className="h-8 w-8 text-indigo-400" />,
      details:
        "Open the app, go to 'Settings' > 'Backup to Google Drive' and follow the setup instructions.",
      action: "View Setup Guide",
      link: "#",
    },
    {
      title: "Perform Initial Backup",
      description:
        "Create your first backup to generate the XML file needed for analysis.",
      icon: <CloudArrowUpIcon className="h-8 w-8 text-indigo-400" />,
      details:
        "In the app, tap 'Backup' and wait for the process to complete. Ensure you're connected to Wi-Fi for large backups.",
      action: "Learn More",
      link: "#",
    },
    {
      title: "Connect Google Drive to M-Takwimu",
      description: "Authorize M-Takwimu to access your backup files securely.",
      icon: <LinkIcon className="h-8 w-8 text-indigo-400" />,
      details:
        "Click 'Connect Google Drive' below and follow the authentication process. We only request access to your SMS backup files.",
      action: "Connect Google Drive",
      link: "#",
    },
    {
      title: "Select Your Backup File",
      description: "Choose the latest SMS backup file from your Google Drive.",
      icon: <CommandLineIcon className="h-8 w-8 text-indigo-400" />,
      details:
        "After connecting, our system will scan for backup files. Select the most recent one to load your data.",
      action: "Select Backup",
      link: "#",
    },
    {
      title: "Analyze Your Financial Data",
      description:
        "Explore insights and patterns from your SMS transaction data.",
      icon: <DevicePhoneMobileIcon className="h-8 w-8 text-indigo-400" />,
      details:
        "Once loaded, you'll be able to view spending patterns, categorize transactions, and gain financial insights.",
      action: "View Dashboard",
      link: "#",
    },
  ];

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden py-8">
      {/* Background Image with Dark Overlay */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1509099342178-e323b1717dba?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)",
        }}
      >
        <div className="absolute inset-0 bg-black/80 bg-opacity-60"></div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-1 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-indigo-500 opacity-10 animate-pulse"
            style={{
              width: `${100 + i * 100}px`,
              height: `${100 + i * 100}px`,
              top: `${20 + i * 10}%`,
              left: `${i * 20}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: "15s",
            }}
          ></div>
        ))}
        {[...Array(5)].map((_, i) => (
          <div
            key={i + 5}
            className="absolute rounded-full bg-purple-500 opacity-10 animate-ping"
            style={{
              width: `${80 + i * 70}px`,
              height: `${80 + i * 70}px`,
              bottom: `${10 + i * 10}%`,
              right: `${i * 15}%`,
              animationDelay: `${i * 0.7}s`,
              animationDuration: "20s",
            }}
          ></div>
        ))}
      </div>

      {/* Onboarding Card */}
      <div
        className={`relative z-10 max-w-4xl w-full bg-gray-900 bg-opacity-80 backdrop-blur-md p-8 rounded-xl shadow-2xl border border-gray-700 transform transition-all duration-700 ${
          isMounted ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        }`}
      >
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-indigo-600 rounded-lg p-2 mr-3 shadow-lg">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-white">M-Takwimu</h1>
          </div>
          <h2 className="text-2xl font-extrabold text-white">
            Getting Started with M-Takwimu
          </h2>
          <p className="mt-2 text-sm text-gray-300">
            Follow these steps to analyze your financial SMS data
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-indigo-400">
              Step {currentStep + 1} of {steps.length}
            </span>
            <span className="text-xs font-medium text-gray-400">
              {Math.round(((currentStep + 1) / steps.length) * 100)}% complete
            </span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2.5">
            <div
              className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Steps Navigation */}
          <div className="md:w-1/3">
            <div className="space-y-2">
              {steps.map((step, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentStep(index)}
                  className={`w-full text-left p-4 rounded-lg transition-all duration-300 ${
                    currentStep === index
                      ? "bg-indigo-900 border border-indigo-600"
                      : "bg-gray-800 hover:bg-gray-750"
                  }`}
                >
                  <div className="flex items-center">
                    <div
                      className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mr-3 ${
                        currentStep === index ? "bg-indigo-500" : "bg-gray-700"
                      }`}
                    >
                      <span className="text-sm font-medium">{index + 1}</span>
                    </div>
                    <span
                      className={`text-sm font-medium ${
                        currentStep === index ? "text-white" : "text-gray-300"
                      }`}
                    >
                      {step.title}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Step Content */}
          <div className="md:w-2/3">
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <div className="flex items-center mb-4">
                <div className="bg-indigo-900 p-2 rounded-lg mr-4">
                  {steps[currentStep].icon}
                </div>
                <h3 className="text-xl font-bold text-white">
                  {steps[currentStep].title}
                </h3>
              </div>

              <p className="text-gray-300 mb-4">
                {steps[currentStep].description}
              </p>

              <div className="bg-gray-900 rounded-lg p-4 mb-6">
                <p className="text-gray-400 text-sm">
                  {steps[currentStep].details}
                </p>
              </div>

              {currentStep === 0 && (
                <div className="mb-6 p-4 bg-gray-900 rounded-lg border border-gray-700">
                  <h4 className="text-md font-semibold text-white mb-2">
                    Why SMS Backup & Restore?
                  </h4>
                  <ul className="text-gray-400 text-sm list-disc pl-5 space-y-1">
                    <li>Trusted by millions of users worldwide</li>
                    <li>Creates standardized XML format that we can process</li>
                    <li>Secure encryption options available</li>
                    <li>Automatic scheduled backups to Google Drive</li>
                  </ul>
                </div>
              )}

              {currentStep === 3 && (
                <div className="mb-6 p-4 bg-gray-900 rounded-lg border border-gray-700">
                  <h4 className="text-md font-semibold text-white mb-2">
                    Privacy & Security
                  </h4>
                  <ul className="text-gray-400 text-sm list-disc pl-5 space-y-1">
                    <li>
                      We only request read-only access to your backup folder
                    </li>
                    <li>
                      Your data is processed locally in your browser when
                      possible
                    </li>
                    <li>We never store your Google credentials</li>
                    <li>
                      You can revoke access at any time from your Google account
                    </li>
                  </ul>
                </div>
              )}

              <a
                href={steps[currentStep].link}
                target={currentStep === 0 ? "_blank" : "_self"}
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-300 mb-6"
              >
                {steps[currentStep].action}
              </a>

              {/* Step Navigation Buttons */}
              <div className="flex justify-between mt-8 pt-4 border-t border-gray-700">
                <button
                  onClick={prevStep}
                  disabled={currentStep === 0}
                  className={`px-4 py-2 rounded-md text-sm font-medium ${
                    currentStep === 0
                      ? "text-gray-500 cursor-not-allowed"
                      : "text-white bg-gray-700 hover:bg-gray-600"
                  }`}
                >
                  Previous
                </button>

                <div className="flex items-center space-x-2">
                  {currentStep < steps.length - 1 ? (
                    <button
                      onClick={nextStep}
                      className="px-4 py-2 rounded-md text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
                    >
                      Next Step
                    </button>
                  ) : (
                    <button
                      onClick={() => console.log("Onboarding completed")}
                      className="px-4 py-2 rounded-md text-sm font-medium text-white bg-green-600 hover:bg-green-700"
                    >
                      Get Started
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Tips Section */}
            <div className="mt-6 bg-indigo-900 bg-opacity-20 rounded-lg p-4 border border-indigo-800">
              <h4 className="text-md font-semibold text-white mb-2 flex items-center">
                <svg
                  className="h-5 w-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Pro Tip
              </h4>
              <p className="text-indigo-200 text-sm">
                {currentStep === 0
                  ? "Make sure you have enough storage space on your device before starting the backup process."
                  : currentStep === 1
                  ? "Enable automatic backups in the app settings to ensure your data is always up to date."
                  : currentStep === 2
                  ? "Perform backups over Wi-Fi to avoid using your mobile data allowance."
                  : currentStep === 3
                  ? "Review the permissions requested during Google Drive connection to understand what access you're granting."
                  : currentStep === 4
                  ? "Look for the most recent backup file which usually has the current date in the filename."
                  : "Use the filtering options in the dashboard to focus on specific transaction types or time periods."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;
