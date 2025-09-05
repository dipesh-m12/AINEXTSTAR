import { Button } from "./ui/button"
import { Facebook, Twitter, Instagram, Linkedin, Sparkles, Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="font-heading text-xl font-semibold">BeautyBook</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4 max-w-xs">
              Your trusted platform for booking premium beauty and wellness services. Connecting you with top-rated
              professionals in your area.
            </p>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>1-800-BEAUTY-1</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>hello@beautybook.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>Available in 500+ cities</span>
              </div>
            </div>
          </div>

          <div>
            <div className="font-heading font-semibold mb-4">Services</div>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Hair Services
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Nail Care
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Facial Treatments
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Spa & Wellness
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Massage Therapy
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-heading font-semibold mb-4">For Professionals</div>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Join as Professional
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Business Dashboard
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Professional Resources
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Training & Certification
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Success Stories
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-heading font-semibold mb-4">Company</div>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Press & Media
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/50">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} BeautyBook. All rights reserved. Made with ❤️ for beauty professionals.
            </div>

            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">Follow us:</span>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent" aria-label="Facebook">
                  <a href="#" className="flex items-center justify-center w-full h-full">
                    <Facebook className="h-4 w-4" />
                  </a>
                </Button>
                <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent" aria-label="Twitter">
                  <a href="#" className="flex items-center justify-center w-full h-full">
                    <Twitter className="h-4 w-4" />
                  </a>
                </Button>
                <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent" aria-label="Instagram">
                  <a href="#" className="flex items-center justify-center w-full h-full">
                    <Instagram className="h-4 w-4" />
                  </a>
                </Button>
                <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent" aria-label="LinkedIn">
                  <a href="#" className="flex items-center justify-center w-full h-full">
                    <Linkedin className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
