"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "./ui/sheet";
import { ChevronDown, Menu, MapPin, Sparkles } from "lucide-react";
import { cn } from "../lib/utils";
import { Link } from "react-router-dom";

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
        "sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 salon-gradient-bg beauty-glow",
        className
      )}
      role="banner"
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4 lg:px-6">
        <Link to="/" className="flex items-center space-x-2" aria-label="BeautyBook Home">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-sm beauty-glow animate-gradient">
            <Sparkles className="h-4 w-4" />
          </div>
          <span className="font-heading font-bold text-lg salon-title">BeautyBook</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          <Link
            to="/book-service"
            className="text-muted-foreground hover:text-foreground font-medium transition-colors beauty-hover"
          >
            Book Services
          </Link>
          <Link
            to="/salons"
            className="text-muted-foreground hover:text-foreground font-medium transition-colors beauty-hover"
          >
            Find Salons
          </Link>

          {/* Location Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="flex items-center space-x-1 text-muted-foreground hover:text-white font-medium beauty-hover"
                aria-label={`Current location: ${selectedCity}`}
              >
                <MapPin className="h-4 w-4" />
                <span>{selectedCity}</span>
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 bg-card text-card-foreground beauty-glow">
              {cities.map((city) => (
                <DropdownMenuItem
                  key={city}
                  onClick={() => setSelectedCity(city)}
                  className={cn(
                    "hover:bg-accent hover:text-white beauty-hover", // force white text on hover
                    selectedCity === city && "bg-accent text-white"
                  )}
                >
                  <MapPin className="w-4 h-4 mr-2" />
                  {city}
                </DropdownMenuItem>

              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <div className="flex items-center space-x-2">
            <Link to="/signin">
              <Button variant="ghost" className="font-medium beauty-hover">
                Sign In
              </Button>
            </Link>
            <Link to="/signup">
              <Button className="font-medium beauty-glow animate-gradient">
                Sign Up
              </Button>
            </Link>
          </div>
        </div>

        {/* Mobile Menu */}
        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              className="px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 md:hidden beauty-hover"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[280px] bg-card text-card-foreground beauty-glow">
            <SheetHeader>
              <SheetTitle className="text-left font-heading salon-title">Menu</SheetTitle>
            </SheetHeader>
            <div className="flex flex-col space-y-4 mt-6">
              <Link
                to="/book-service"
                className="text-muted-foreground hover:text-foreground font-medium py-2 beauty-hover"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Services
              </Link>
              <Link
                to="/salons"
                className="text-muted-foreground hover:text-foreground font-medium py-2 beauty-hover"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Find Salons
              </Link>

              {/* Mobile Location */}
              <div className="border-t pt-4">
                <div className="flex items-center space-x-2 mb-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-semibold text-foreground salon-accent">Location</span>
                </div>
                {cities.map((city) => (
                  <button
                    key={city}
                    onClick={() => {
                      setSelectedCity(city);
                      setIsMobileMenuOpen(false);
                    }}
                    className={cn(
                      "flex items-center w-full text-left py-2 px-2 rounded hover:bg-accent hover:text-accent-foreground beauty-hover",
                      selectedCity === city && "bg-accent text-accent-foreground animate-gradient"
                    )}
                  >
                    <MapPin className="w-4 h-4 mr-2" />
                    {city}
                  </button>
                ))}
              </div>

              <div className="border-t pt-4 space-y-2">
                <Link to="/signin">
                  <Button
                    variant="outline"
                    className="w-full justify-start bg-transparent beauty-hover"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Sign In
                  </Button>
                </Link>
                <Link to="/signup">
                  <Button
                    className="w-full justify-start beauty-glow animate-gradient"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Sign Up
                  </Button>
                </Link>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}