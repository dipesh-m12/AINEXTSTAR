import React from "react"
import { Button } from "./ui/button"
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react"

export default function SiteFooter() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="text-xl font-semibold">Urban Company-like</div>
            <p className="mt-2 max-w-xs text-sm text-muted-foreground">
              An app-based marketplace that empowers service professionals.
            </p>
          </div>
          <div>
            <div className="font-semibold">Company</div>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  About us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Community
                </a>
              </li>
            </ul>
          </div>
          <div>
            <div className="font-semibold">For Service Professionals</div>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Welfare Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Training
                </a>
              </li>
            </ul>
          </div>
          <div>
            <div className="font-semibold">Follow us</div>
            <div className="mt-3 flex gap-2">
              <Button variant="outline" size="icon" aria-label="Facebook">
                <a href="#" className="flex items-center justify-center w-full h-full">
                  <Facebook className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="outline" size="icon" aria-label="Twitter">
                <a href="#" className="flex items-center justify-center w-full h-full">
                  <Twitter className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="outline" size="icon" aria-label="Instagram">
                <a href="#" className="flex items-center justify-center w-full h-full">
                  <Instagram className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="outline" size="icon" aria-label="LinkedIn">
                <a href="#" className="flex items-center justify-center w-full h-full">
                  <Linkedin className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Your Agency Marketplace. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
