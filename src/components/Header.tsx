import { useState } from "react";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "./ui/sheet";
import { ChevronDown, Menu, MapPin } from "lucide-react";
import { cn } from "../lib/utils";

interface HeaderProps {
  className?: string;
}

export default function Header({ className }: HeaderProps) {
  const [selectedCity, setSelectedCity] = useState("Mumbai");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const cities = ["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai", "Pune"];

  return (
    <header 
      className={cn(
        "sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60",
        className
      )}
      role="banner"
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4 lg:px-6">
        
        {/* Logo */}
        <a 
          href="/" 
          className="flex items-center space-x-2"
          aria-label="Urban Company Home"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded bg-purple-600 text-white font-bold text-sm">
            UC
          </div>
          <span className="font-bold text-lg text-gray-900">
            Urban Company
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          <a 
            href="/book-service"
            className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
          >
            Book a service
          </a>
          
          <a 
            href="/about"
            className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
          >
            About us
          </a>

          {/* Location Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="ghost" 
                className="flex items-center space-x-1 text-gray-700 hover:text-gray-900 font-medium"
                aria-label={`Current location: ${selectedCity}`}
              >
                <img 
                  src="https://flagcdn.com/w20/in.png" 
                  alt="India flag" 
                  className="w-5 h-4 rounded"
                />
                <span>{selectedCity}</span>
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              {cities.map((city) => (
                <DropdownMenuItem
                  key={city}
                  onClick={() => setSelectedCity(city)}
                  className={selectedCity === city ? "bg-accent" : ""}
                >
                  <img 
                    src="https://flagcdn.com/w20/in.png" 
                    alt="India flag" 
                    className="w-4 h-3 rounded mr-2"
                  />
                  {city}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Mobile Menu */}
        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              className="px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 md:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[280px]">
            <SheetHeader>
              <SheetTitle className="text-left">Menu</SheetTitle>
            </SheetHeader>
            <div className="flex flex-col space-y-4 mt-6">
              <a 
                href="/book-service"
                className="text-gray-700 hover:text-gray-900 font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Book a service
              </a>
              
              <a 
                href="/about"
                className="text-gray-700 hover:text-gray-900 font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About us
              </a>

              {/* Mobile Location */}
              <div className="border-t pt-4">
                <div className="flex items-center space-x-2 mb-2">
                  <MapPin className="h-4 w-4 text-gray-500" />
                  <span className="text-sm font-semibold text-gray-900">Location</span>
                </div>
                {cities.map((city) => (
                  <button
                    key={city}
                    onClick={() => {
                      setSelectedCity(city);
                      setIsMobileMenuOpen(false);
                    }}
                    className={cn(
                      "flex items-center w-full text-left py-2 px-2 rounded hover:bg-gray-50",
                      selectedCity === city && "bg-purple-50 text-purple-700"
                    )}
                  >
                    <img 
                      src="https://flagcdn.com/w20/in.png" 
                      alt="India flag" 
                      className="w-4 h-3 rounded mr-2"
                    />
                    {city}
                  </button>
                ))}
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
