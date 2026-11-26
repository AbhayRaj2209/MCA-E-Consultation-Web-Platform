import React from "react";
import { MessageCircle, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Link, useNavigate } from "react-router-dom";
import { GOI_LOGO as goiLogo } from "@/config/constants";

export const Header = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = React.useState("");

  const handleSearch = (e) => {
    if (e.key === "Enter" || e.type === "click") {
      if (searchQuery.trim()) {
        navigate(`/consultation-listing?search=${encodeURIComponent(searchQuery.trim())}`);
      }
    }
  };

  return (
    <header className="bg-background border-b">
      {/* Top header with logo and search */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <img
              src={goiLogo}
              alt="Project Saaransh Logo"
              className="h-10 w-10 object-cover"
            />
            <div>
              <h1 className="text-2xl font-bold text-gov-blue">Project Saaransh</h1>
              <p className="text-xs text-slate-600">AI-powered E-Consultation sentiment analysis Platform</p>
            </div>
          </div>
          <div className="text-right">
            <h2 className="text-lg font-semibold text-foreground">EMPOWERING BUSINESS, PROTECTING INVESTORS</h2>
            <div className="flex space-x-2 text-xs mt-1">
              <span className="text-gov-orange">REGULATOR</span>
              <span>•</span>
              <span className="text-gov-green">INTEGRATOR</span>
              <span>•</span>
              <span className="text-gov-red">FACILITATOR</span>
              <span>•</span>
              <span className="text-gov-blue">EDUCATOR</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                className="pl-10 w-64"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleSearch}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation bar */}
      <nav className="bg-gov-blue-dark">
        <div className="container mx-auto px-4">
          <ul className="flex space-x-0">
            <li>
              <Link to="/econsultation-landing" className="block px-4 py-3 text-white hover:bg-gov-blue text-sm">
                Home
              </Link>
            </li>
            <li>
              <Link to="/consultation-listing" className="block px-4 py-3 text-white hover:bg-gov-blue text-sm">
                Consultation Listing
              </Link>
            </li>
            <li>
              <Link to="/assistant" className="block px-4 py-3 text-white hover:bg-gov-blue text-sm">
                Ask Saaransh
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      <button
        type="button"
        onClick={() => navigate("/assistant")}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-gov-orange px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gov-orange focus-visible:ring-offset-2"
        aria-label="Open Saaransh chatbot"
        title="Ask Saaransh"
      >
        <MessageCircle className="h-5 w-5" />
        <span>Ask Saaransh</span>
      </button>
    </header>
  );
};