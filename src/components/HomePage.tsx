"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "./ui/button"
import { Card, CardContent } from "./ui/card"
import {
  CheckCircle2,
  Shield,
  MapPin,
  Calendar,
  Clock,
  Star,
  Users,
  Phone,
  Sparkles,
  Search,
  Heart,
  Award,
  Scissors,
  Palette,
} from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { Label } from "./ui/label"
import { Input } from "./ui/input"
import image from "../assets/modern-salon-interior-3.webp"
import nail from "../assets/nail.avif"
import hair from "../assets/hair-salon-styling.avif"
import facial from "../assets/facial.webp"
import spa from "../assets/spa.jpg"
import background from "../assets/abstract-beauty-pattern-2.jpg"
import { useNavigate } from "react-router-dom";


const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
}

const stagger = {
  animate: { transition: { staggerChildren: 0.08 } },
}

const bookingSchema = z.object({
  phone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .max(15, "Phone number cannot exceed 15 digits")
    .regex(/^\+?[1-9]\d{1,14}$/, "Please enter a valid phone number"),
  service: z.string().min(1, "Please select a service"),
})

type BookingFormData = z.infer<typeof bookingSchema>

export function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  })

  const onSubmit = async () => {
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsSubmitting(false)
    toast.success("Booking request received! We'll call you shortly.")
    reset()
    setTimeout(() => setIsModalOpen(false), 1000)
  }

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-card to-muted  ">
        <div
          className="absolute inset-0 opacity-6"
          style={{
            backgroundImage: `url(${background})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-6 pt-2 pb-6 md:pt-12 md:pb-24">
          <motion.div
            className="grid items-center gap-12 lg:grid-cols-2"
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.div className="space-y-8" variants={fadeUp}>
              <div className="space-y-4">
                <motion.div
                  className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary"
                  variants={fadeUp}
                >
                  <Sparkles className="h-4 w-4" />
                  Premium Beauty & Wellness
                </motion.div>
                <h1 className="font-heading text-4xl font-bold tracking-tight text-balance md:text-6xl lg:text-7xl">
                  Book local beauty and <span className="text-primary">wellness services</span>
                </h1>
                <p className="text-lg text-muted-foreground text-pretty md:text-xl">
                  Discover and book appointments with top-rated salons, spas, and beauty professionals in your area.
                  Trusted by thousands of satisfied customers.
                </p>
              </div>

              <motion.div
                className="flex flex-col gap-4 p-6 bg-card rounded-2xl border shadow-lg sm:flex-row"
                variants={fadeUp}
              >
                <div className="flex-1">
                  <Input placeholder="Search treatments and services..." className="h-12 text-base" />
                </div>
                <div className="flex-1">
                  <Input placeholder="Current location" className="h-12 text-base" />
                </div>
                <Button size="lg" className="h-12 px-8 font-semibold">
                  <Search className="mr-2 h-4 w-4" />
                  Search
                </Button>
              </motion.div>

              <motion.div className="flex items-center gap-6 text-sm text-muted-foreground" variants={fadeUp}>
                <div className="flex items-center gap-2">
                  <div className="text-2xl font-bold text-primary">1.2M+</div>
                  <span>appointments booked</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="h-8 w-8 rounded-full bg-primary/20 border-2 border-background" />
                    ))}
                  </div>
                  <span>Join thousands of happy customers</span>
                </div>
              </motion.div>
            </motion.div>

            <motion.div className="relative" variants={fadeUp}>
              <div className="relative">
                <motion.div
                  className="overflow-hidden rounded-3xl border-8 border-primary/10"
                  initial={{ scale: 1.03, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                >
                  <img
                    src={image}
                    alt="Modern salon interior"
                    className="h-auto w-full object-cover"
                  />
                </motion.div>

                <motion.div
                  className="absolute -top-4 -right-4 bg-primary text-primary-foreground p-4 rounded-2xl shadow-lg"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                >
                  <div className="text-center">
                    <div className="text-2xl font-bold">4.9</div>
                    <div className="flex gap-1 mt-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star key={i} className="h-3 w-3 fill-current" />
                      ))}
                    </div>
                    <div className="text-xs mt-1">Average Rating</div>
                  </div>
                </motion.div>

                <motion.div
                  className="absolute -bottom-4 -left-4 bg-accent text-accent-foreground p-4 rounded-2xl shadow-lg"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 1.5 }}
                >
                  <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    <div>
                      <div className="font-semibold">Next Available</div>
                      <div className="text-sm">Today 2:30 PM</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="bg-muted/30 py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <StatCard icon={<Users className="h-6 w-6 text-primary" />} value="15,000+" label="Beauty professionals" />
            <StatCard icon={<Star className="h-6 w-6 text-primary" />} value="4.9" label="Average rating" />
            <StatCard icon={<MapPin className="h-6 w-6 text-primary" />} value="500+" label="Cities covered" />
            <StatCard icon={<Heart className="h-6 w-6 text-primary" />} value="98%" label="Customer satisfaction" />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4">
          <motion.div
            className="text-center space-y-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl font-bold md:text-4xl lg:text-5xl">Popular Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From haircuts to spa treatments, find the perfect service for your beauty and wellness needs.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-80px" }}
          >
            <ServiceCard
              icon={<Scissors className="h-8 w-8 text-primary" />}
              title="Hair Services"
              description="Cuts, colors, styling, and treatments"
              image={hair}
            />
            <ServiceCard
              icon={<Palette className="h-8 w-8 text-primary" />}
              title="Nail Care"
              description="Manicures, pedicures, and nail art"
              image={nail}
            />
            <ServiceCard
              icon={<Sparkles className="h-8 w-8 text-primary" />}
              title="Facial Treatments"
              description="Deep cleansing, anti-aging, and skincare"
              image={facial}
            />
            <ServiceCard
              icon={<Heart className="h-8 w-8 text-primary" />}
              title="Spa & Wellness"
              description="Massages, body treatments, and relaxation"
              image={spa}
            />
          </motion.div>
        </div>
      </section>

      <section className="bg-muted/30 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4">
          <motion.h2
            className="font-heading text-3xl font-bold text-center mb-16 md:text-4xl lg:text-5xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Why choose BeautyBook?
          </motion.h2>

          <motion.div
            className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-80px" }}
          >
            <FeatureCard
              icon={<Shield className="h-6 w-6 text-primary" />}
              title="Verified Professionals"
              desc="All our beauty professionals are verified and highly rated by customers."
            />
            <FeatureCard
              icon={<Calendar className="h-6 w-6 text-primary" />}
              title="Easy Booking"
              desc="Book appointments instantly with real-time availability and confirmation."
            />
            <FeatureCard
              icon={<Award className="h-6 w-6 text-primary" />}
              title="Quality Guarantee"
              desc="We ensure the highest quality service with our satisfaction guarantee."
            />
            <FeatureCard
              icon={<Clock className="h-6 w-6 text-primary" />}
              title="Flexible Scheduling"
              desc="Choose from morning, afternoon, or evening slots that fit your schedule."
            />
            <FeatureCard
              icon={<MapPin className="h-6 w-6 text-primary" />}
              title="Nearby Locations"
              desc="Find beauty services close to your home or workplace for convenience."
            />
            <FeatureCard
              icon={<Star className="h-6 w-6 text-primary" />}
              title="Top Rated Services"
              desc="Access the best-rated salons and spas in your area with verified reviews."
            />
          </motion.div>
        </div>
      </section>

      <section className="bg-muted/30 py-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Vendor Section */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="rounded-3xl bg-gradient-to-br from-accent/20 via-primary/10 to-accent/5 p-8 md:p-10 border border-accent/20">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
                    <Users className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-bold">For Beauty Professionals</h3>
                    <p className="text-sm text-muted-foreground">Join our platform and grow your business</p>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                    <span className="text-sm">Increase your bookings by up to 300%</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                    <span className="text-sm">Manage appointments with our easy-to-use dashboard</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                    <span className="text-sm">Get paid instantly with secure payment processing</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                    <span className="text-sm">Build your reputation with verified customer reviews</span>
                  </div>
                </div>

                <Button
                  size="lg"
                  variant="outline"
                  className="w-full h-12 font-semibold border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-all duration-200 bg-transparent"
                  onClick={() => navigate("/vendor-onboarding")}
                >
                  Join as a Vendor
                </Button>
              </div>
            </motion.div>

            {/* Customer Section */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="rounded-3xl bg-gradient-to-br from-primary/20 via-primary/10 to-primary/5 p-8 md:p-10 border border-primary/20">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-bold">For Customers</h3>
                    <p className="text-sm text-muted-foreground">Book your perfect beauty appointment</p>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-sm">Browse 15,000+ verified beauty professionals</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-sm">Book instantly with real-time availability</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-sm">Read authentic reviews from real customers</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-sm">Enjoy flexible cancellation and rescheduling</span>
                  </div>
                </div>

                <Button
                  size="lg"
                  className="w-full h-12 font-semibold bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary/80 transition-all duration-200"
                  onClick={() => setIsModalOpen(true)}
                >
                  Book Your Appointment
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-md rounded-2xl border-0 p-0 shadow-2xl">
          <div className="relative overflow-hidden rounded-t-xl bg-gradient-to-r from-primary to-accent px-6 pt-8 pb-6">
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10" />
            <div className="absolute -left-4 -bottom-4 h-16 w-16 rounded-full bg-white/10" />

            <DialogHeader className="relative">
              <div className="flex items-center gap-3 text-white">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <DialogTitle className="text-xl font-semibold text-white font-heading">
                    Book Your Appointment
                  </DialogTitle>
                  <p className="text-white/90 text-sm">Get started with your beauty journey</p>
                </div>
              </div>
            </DialogHeader>
          </div>

          <div className="p-6">
            <div className="mb-6 space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>Instant booking confirmation</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Shield className="h-4 w-4 text-primary" />
                <span>Verified professionals only</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Star className="h-4 w-4 text-primary" />
                <span>Satisfaction guaranteed</span>
              </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="service">Service Type</Label>
                <select
                  id="service"
                  {...register("service")}
                  className="w-full h-12 px-3 border-2 rounded-lg border-input bg-background focus:border-primary focus:ring-primary transition-all duration-200"
                >
                  <option value="">Select a service</option>
                  <option value="haircut">Haircut & Styling</option>
                  <option value="coloring">Hair Coloring</option>
                  <option value="manicure">Manicure</option>
                  <option value="pedicure">Pedicure</option>
                  <option value="facial">Facial Treatment</option>
                  <option value="massage">Massage Therapy</option>
                </select>
                {errors.service && <p className="text-sm text-destructive">{errors.service.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="flex items-center gap-2 text-sm font-medium">
                  <Phone className="h-4 w-4 text-primary" />
                  Phone Number
                </Label>
                <Input
                  id="phone"
                  {...register("phone")}
                  placeholder="+1 (555) 123-4567"
                  disabled={isSubmitting}
                  className="h-12 border-2 focus:border-primary focus:ring-primary transition-all duration-200"
                />
                {errors.phone && <p className="text-sm text-destructive">{errors.phone.message}</p>}
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-12 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 font-semibold text-white shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Processing...
                  </div>
                ) : (
                  "Book Now"
                )}
              </Button>
            </form>

            <div className="mt-4 text-center">
              <p className="text-xs text-muted-foreground">
                By booking, you agree to our{" "}
                <button className="text-primary hover:text-primary/80 underline hover:no-underline transition-all duration-200">
                  Terms & Conditions
                </button>
              </p>
            </div>

            <div className="mt-4 pt-4 border-t border-border/50">
              <div className="flex items-center justify-center gap-6 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Shield className="h-3 w-3 text-primary" />
                  <span>Secure</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-3 w-3 text-primary" />
                  <span>15,000+ Professionals</span>
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3 text-primary" />
                  <span>Verified</span>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

/* Updated inline components for salon theme */
function StatCard({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode
  value: string
  label: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      className="text-center"
    >
      <Card className="border-0 bg-transparent">
        <CardContent className="flex flex-col items-center gap-2 p-6">
          {icon}
          <div className="text-2xl font-bold font-heading">{value}</div>
          <div className="text-sm text-muted-foreground">{label}</div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function ServiceCard({
  icon,
  title,
  description,
  image,
}: {
  icon: React.ReactNode
  title: string
  description: string
  image: string
}) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="h-full group cursor-pointer"
    >
      <Card className="h-full overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={image || "/placeholder.svg"}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-3">
            {icon}
            <h3 className="font-heading font-semibold text-lg">{title}</h3>
          </div>
          <p className="text-sm text-muted-foreground">{description}</p>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function FeatureCard({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode
  title: string
  desc: string
}) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="h-full"
    >
      <Card className="h-full border-0 bg-card/50 backdrop-blur-sm">
        <CardContent className="flex h-full items-start gap-4 p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">{icon}</div>
          <div>
            <h3 className="font-heading font-semibold mb-2">{title}</h3>
            <p className="text-sm text-muted-foreground">{desc}</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
