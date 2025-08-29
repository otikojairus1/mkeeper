import { useState, useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  HomeIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  UserIcon,
  DocumentTextIcon,
  QuestionMarkCircleIcon,
  ArrowLeftOnRectangleIcon,
  BellIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
  Bars3Icon,
  ChartPieIcon,
  CalculatorIcon,
  CreditCardIcon,
  ScaleIcon,
  ArrowTrendingUpIcon,
  ChevronDownIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    "spending-analysis": false,
    "cost-fee-analysis": false,
    "fuliza-insights": false,
    "balance-liquidity": false,
    "advanced-insights": false,
  });
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigation = [
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: HomeIcon,
      current: location.pathname === "/dashboard",
    },
    {
      name: "Spending Analysis",
      href: "#",
      icon: ChartPieIcon,
      current: location.pathname.startsWith("/spending"),
      children: [
        { name: "Overview", href: "/spending/overview" },
        { name: "Trends Over Time", href: "/spending/trends" },
        { name: "By Transaction Type", href: "/spending/by-type" },
        { name: "Transaction Frequency", href: "/spending/frequency" },
        { name: "Average Transaction Values", href: "/spending/averages" },
        { name: "Top Recipients", href: "/spending/top-recipients" },
        { name: "Recurring Payments", href: "/spending/recurring" },
        { name: "Peak Spending Times", href: "/spending/peak-times" },
      ],
    },
    {
      name: "Cost & Fee Analysis",
      href: "#",
      icon: CalculatorIcon,
      current: location.pathname.startsWith("/costs"),
      children: [
        { name: "Total Transaction Costs", href: "/costs/total" },
        { name: "Average Transaction Cost", href: "/costs/average" },
        { name: "Cost as Percentage", href: "/costs/percentage" },
        { name: "Fuliza Fees Analysis", href: "/costs/fuliza-fees" },
      ],
    },
    {
      name: "Fuliza Insights",
      href: "#",
      icon: CreditCardIcon,
      current: location.pathname.startsWith("/fuliza"),
      children: [
        { name: "Loan Frequency", href: "/fuliza/frequency" },
        { name: "Average Loan Amount", href: "/fuliza/average" },
        { name: "Outstanding Balance", href: "/fuliza/balance" },
        { name: "Spending Correlation", href: "/fuliza/correlation" },
      ],
    },
    {
      name: "Balance & Liquidity",
      href: "#",
      icon: ScaleIcon,
      current: location.pathname.startsWith("/balance"),
      children: [
        { name: "Balance Fluctuation", href: "/balance/fluctuation" },
        { name: "Average Balances", href: "/balance/averages" },
        { name: "Zero Balance Frequency", href: "/balance/zero-frequency" },
        { name: "Net Cash Flow", href: "/balance/cash-flow" },
      ],
    },
    {
      name: "Advanced Insights",
      href: "#",
      icon: ArrowTrendingUpIcon,
      current: location.pathname.startsWith("/advanced"),
      children: [
        { name: "Budget Adherence", href: "/advanced/budget" },
        { name: "Spending Categorization", href: "/advanced/categorization" },
        { name: "Financial Health Score", href: "/advanced/health-score" },
        { name: "Future Projections", href: "/advanced/projections" },
        { name: "Anomaly Detection", href: "/advanced/anomalies" },
      ],
    },
    {
      name: "Transactions",
      href: "/transactions",
      icon: DocumentTextIcon,
      current: location.pathname === "/transactions",
    },
    {
      name: "Profile",
      href: "/profile",
      icon: UserIcon,
      current: location.pathname === "/profile",
    },
    {
      name: "Settings",
      href: "/settings",
      icon: Cog6ToothIcon,
      current: location.pathname === "/settings",
    },
    {
      name: "Help & Support",
      href: "/support",
      icon: QuestionMarkCircleIcon,
      current: location.pathname === "/support",
    },
  ];

  const handleNavigation = (href: string) => {
    if (href !== "#") {
      navigate(href);
      setSidebarOpen(false);
    }
  };

  const getSectionKey = (name: string): string => {
    return name.toLowerCase().replace(/\s+/g, "-").replace(/[&]/g, "");
  };

  const toggleSection = (name: string) => {
    const sectionKey = getSectionKey(name);
    setExpandedSections((prev) => ({
      ...prev,
      [sectionKey]: !prev[sectionKey as keyof typeof expandedSections],
    }));
  };

  const isSectionExpanded = (name: string): boolean => {
    const sectionKey = getSectionKey(name);
    return (
      expandedSections[sectionKey as keyof typeof expandedSections] || false
    );
  };

  // Render navigation item (recursive for children)
  const renderNavItem = (item: any, level = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = isSectionExpanded(item.name);

    return (
      <div key={item.name}>
        <div
          className={`group flex items-center px-3 py-2 text-sm font-medium rounded-md w-full transition-colors ${
            item.current
              ? "bg-indigo-800 text-white"
              : "text-gray-300 hover:bg-gray-800 hover:text-white"
          } ${level > 0 ? "pl-8" : ""}`}
          onClick={() => {
            if (hasChildren) {
              toggleSection(item.name);
            } else {
              handleNavigation(item.href);
            }
          }}
          style={{ cursor: "pointer" }}
        >
          <item.icon
            className={`mr-3 h-5 w-5 ${
              item.current
                ? "text-white"
                : "text-gray-400 group-hover:text-white"
            }`}
          />
          <span className="flex-1">{item.name}</span>
          {hasChildren && (
            <>
              {isExpanded ? (
                <ChevronDownIcon className="h-4 w-4" />
              ) : (
                <ChevronRightIcon className="h-4 w-4" />
              )}
            </>
          )}
        </div>

        {hasChildren && isExpanded && (
          <div className="ml-4 mt-1 space-y-1">
            {item.children.map((child: any) => renderNavItem(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex h-screen bg-gray-900 overflow-hidden">
      {/* Mobile Sidebar/Drawer */}
      <div
        className={`fixed inset-0 z-50 md:hidden ${
          sidebarOpen ? "block" : "hidden"
        }`}
      >
        <div
          className="fixed inset-0 bg-gray-900 bg-opacity-80"
          onClick={() => setSidebarOpen(false)}
        />
        <div className="fixed inset-y-0 left-0 w-64 bg-gray-900 border-r border-gray-800 overflow-y-auto">
          <div className="flex items-center justify-between h-16 px-4 bg-gray-900 border-b border-gray-800">
            <div className="flex items-center">
              <div className="bg-indigo-600 rounded-lg p-2 mr-3">
                <svg
                  className="w-6 h-6 text-white"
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
              <span className="text-xl font-bold text-white">M-Takwimu</span>
            </div>
            <button
              type="button"
              className="text-gray-400 hover:text-white"
              onClick={() => setSidebarOpen(false)}
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>
          <nav className="mt-4 px-4 space-y-2">
            {navigation.map((item) => renderNavItem(item))}
            <div
              className="group flex items-center px-3 py-2 text-sm font-medium rounded-md w-full text-gray-300 hover:bg-gray-800 hover:text-white transition-colors"
              onClick={() => navigate("/logout")}
              style={{ cursor: "pointer" }}
            >
              <ArrowLeftOnRectangleIcon className="mr-3 h-5 w-5 text-gray-400 group-hover:text-white" />
              Sign out
            </div>
          </nav>
        </div>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0">
        <div className="flex flex-col flex-grow bg-gray-900 border-r border-gray-800 pt-5 overflow-y-auto">
          <div className="flex items-center flex-shrink-0 px-4">
            <div className="bg-indigo-600 rounded-lg p-2 mr-3">
              <svg
                className="w-6 h-6 text-white"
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
            <span className="text-xl font-bold text-white">M-Takwimu</span>
          </div>
          <div className="mt-8 flex-grow flex flex-col">
            <nav className="flex-1 px-4 pb-4 space-y-1">
              {navigation.map((item) => renderNavItem(item))}
            </nav>
            <div className="px-4 py-4 border-t border-gray-800">
              <div
                className="group flex items-center px-3 py-2 text-sm font-medium rounded-md w-full text-gray-300 hover:bg-gray-800 hover:text-white transition-colors"
                onClick={() => navigate("/logout")}
                style={{ cursor: "pointer" }}
              >
                <ArrowLeftOnRectangleIcon className="mr-3 h-5 w-5 text-gray-400 group-hover:text-white" />
                Sign out
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="md:pl-64 flex flex-col flex-1 w-0">
        {/* AppBar */}
        <header
          className={`sticky top-0 z-40 flex-shrink-0 flex h-16 bg-gray-900 border-b border-gray-800 transition-all duration-300 ${
            isScrolled ? "shadow-lg" : ""
          }`}
        >
          <div className="px-4 flex items-center justify-between w-full">
            <div className="flex items-center md:hidden">
              <button
                type="button"
                className="text-gray-400 hover:text-white focus:outline-none"
                onClick={() => setSidebarOpen(true)}
              >
                <Bars3Icon className="h-6 w-6" />
              </button>
            </div>

            <div className="flex-1 flex justify-between">
              <div className="flex-1 flex items-center max-w-lg">
                <div className="w-full">
                  <label htmlFor="search" className="sr-only">
                    Search
                  </label>
                  <div className="relative">
                    <div className="pointer-events-none absolute inset-y-0 left-0 pl-3 flex items-center">
                      <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="search"
                      name="search"
                      className="block w-full bg-gray-800 border border-gray-700 rounded-md py-2 pl-10 pr-3 text-sm placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="Search transactions"
                      type="search"
                    />
                  </div>
                </div>
              </div>
              <div className="ml-4 flex items-center md:ml-6">
                <button className="p-2 rounded-full text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500">
                  <BellIcon className="h-5 w-5" />
                </button>

                {/* Profile dropdown */}
                <div className="ml-3 relative">
                  <div>
                    <button className="max-w-xs flex items-center text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500">
                      <div className="h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center">
                        <span className="text-sm font-medium text-white">
                          JD
                        </span>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main content area */}
        <main className="flex-1 relative overflow-y-auto focus:outline-none bg-gray-900">
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              <Outlet />
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-gray-900 border-t border-gray-800 mt-auto">
          <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 md:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center">
                <div className="bg-indigo-600 rounded-lg p-1 mr-2">
                  <svg
                    className="w-4 h-4 text-white"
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
                <p className="text-gray-400 text-sm">
                  &copy; 2026 M-Takwimu. All rights reserved.
                </p>
              </div>
              <div className="mt-4 md:mt-0">
                <nav className="flex space-x-4">
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    Terms
                  </a>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    Privacy
                  </a>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    Support
                  </a>
                </nav>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Layout;
