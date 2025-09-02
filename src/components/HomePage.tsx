import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import {
  CheckCircle2,
  Shield,
  MapPin,
  GraduationCap,
  AlarmCheck,
  HeartHandshake,
  Star,
  Users,
  Phone,
  Clock,
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Label } from "./ui/label";
import { Input } from "./ui/input";

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.08 } },
};

// Zod schema for phone number validation
const phoneSchema = z.object({
  phone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .max(15, "Phone number cannot exceed 15 digits")
    .regex(/^\+?[1-9]\d{1,14}$/, "Please enter a valid phone number"),
});

type PhoneFormData = z.infer<typeof phoneSchema>;

export function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<PhoneFormData>({
    resolver: zodResolver(phoneSchema),
  });

  const onSubmit = async (data: PhoneFormData) => {
    setIsSubmitting(true);
    // Simulate API call with timeout
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    toast.success("You'll receive a call from our team!");
    reset();
    // Close modal after 1 second
    setTimeout(() => setIsModalOpen(false), 1000);
  };

  return (
    <>
      {/* Top value strip */}
      <motion.section
        className="bg-indigo-600 text-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
        aria-label="Announcement"
      >
        <div className="mx-auto max-w-6xl px-4 py-2 text-center text-sm md:text-base">
          <strong>Start earning today</strong> — join trusted professionals in
          your city
        </div>
      </motion.section>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 py-10 md:py-16">
        <motion.div
          className="grid items-center gap-8 md:grid-cols-2"
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.div className="space-y-6" variants={fadeUp}>
            <h1 className="text-balance text-3xl font-semibold tracking-tight md:text-5xl">
              Earn More. Earn Respect. Safety Ensured.
            </h1>
            <p className="text-pretty text-muted-foreground md:text-lg">
              Join 48,000+ service professionals across India and beyond. Work
              on your schedule with reliable earnings and dedicated support.
            </p>

            <ul className="space-y-3">
              <motion.li className="flex items-start gap-3" variants={fadeUp}>
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 text-emerald-600"
                  aria-hidden
                />
                <span>Double earnings compared to industry standard</span>
              </motion.li>
              <motion.li className="flex items-start gap-3" variants={fadeUp}>
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 text-emerald-600"
                  aria-hidden
                />
                <span>Insurance for you and your family</span>
              </motion.li>
              <motion.li className="flex items-start gap-3" variants={fadeUp}>
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 text-emerald-600"
                  aria-hidden
                />
                <span>Jobs near home at your convenience</span>
              </motion.li>
            </ul>

            <motion.div
              className="flex flex-col items-start gap-3 sm:flex-row"
              variants={fadeUp}
            >
              <Button
                size="lg"
                className="bg-indigo-600 hover:bg-indigo-700"
                onClick={() => setIsModalOpen(true)}
              >
                Join Us
              </Button>
              <p className="text-sm text-muted-foreground">
                Step towards a better and respectful life.
              </p>
            </motion.div>
          </motion.div>

          {/* Visual area */}
          <motion.div className="relative" variants={fadeUp}>
            <div className="overflow-hidden rounded-xl border">
              <motion.img
                src="src/assets/image-uc.jpg"
                alt="Skilled service professionals illustration"
                className="h-auto w-full"
                initial={{ scale: 1.03, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                onError={(e) => {
                  e.currentTarget.src =
                    "data:image/svg+xml,%3Csvg width='400' height='300' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='100%25' height='100%25' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%236b7280'%3EService Professionals%3C/text%3E%3C/svg%3E";
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      </section>
      {/* Stats */}
      <section className="bg-muted/30">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 py-8 sm:grid-cols-3">
          <StatCard
            icon={<Users className="h-6 w-6 text-emerald-600" aria-hidden />}
            value="48,000+"
            label="Active service professionals"
          />
          <StatCard
            icon={<Star className="h-6 w-6 text-emerald-600" aria-hidden />}
            value="4.8"
            label="Average customer rating"
          />
          <StatCard
            icon={
              <HeartHandshake
                className="h-6 w-6 text-emerald-600"
                aria-hidden
              />
            }
            value="13M+"
            label="Unique customers globally"
          />
        </div>
      </section>
      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <motion.h2
          className="text-balance text-center text-2xl font-semibold md:text-3xl"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          Why professionals choose us
        </motion.h2>
        <motion.p
          className="mx-auto mt-2 max-w-2xl text-center text-muted-foreground"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.4 }}
        >
          Designed to grow your income, keep you safe, and build long-term
          respect for your work.
        </motion.p>

        <motion.div
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-80px" }}
        >
          <FeatureCard
            icon={<Shield className="h-6 w-6 text-indigo-600" />}
            title="Insurance for you & family"
            desc="Comprehensive coverage for health and emergencies."
          />
          <FeatureCard
            icon={<MapPin className="h-6 w-6 text-indigo-600" />}
            title="Jobs near home"
            desc="Pick tasks close to your location and schedule."
          />
          <FeatureCard
            icon={<GraduationCap className="h-6 w-6 text-indigo-600" />}
            title="Training from experts"
            desc="Upskill with certified trainers and best practices."
          />
          <FeatureCard
            icon={<AlarmCheck className="h-6 w-6 text-indigo-600" />}
            title="SOS helpline for safety"
            desc="24×7 support available during jobs."
          />
          <FeatureCard
            icon={<CheckCircle2 className="h-6 w-6 text-indigo-600" />}
            title="Double earnings"
            desc="Earn more than typical industry payouts."
          />
          <FeatureCard
            icon={<HeartHandshake className="h-6 w-6 text-indigo-600" />}
            title="Respectful career path"
            desc="Step towards a better, dignified professional life."
          />
        </motion.div>
      </section>
      {/* Join Us CTA */}
      <section id="join-us" className="bg-indigo-50">
        <motion.div
          className="mx-auto max-w-6xl px-4 py-12 md:py-16"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <div className="rounded-xl border bg-card p-8 md:p-10">
            <h2 className="text-balance text-2xl font-semibold md:text-3xl">
              Ready to get started?
            </h2>
            <p className="mt-2 max-w-2xl text-muted-foreground md:text-lg">
              Join our community of skilled professionals and unlock steady
              income, safety, and growth.
            </p>
            <div className="mt-6">
              <Button
                size="lg"
                className="bg-indigo-600 hover:bg-indigo-700"
                onClick={() => setIsModalOpen(true)}
              >
                Join Us
              </Button>
            </div>
          </div>
        </motion.div>
      </section>
      {/* Phone Number Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-md rounded-2xl border-0 p-0 shadow-2xl">
          {/* Header with gradient */}
          <div className="relative overflow-hidden rounded-t-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 pt-8 pb-6">
            {/* Decorative elements */}
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10" />
            <div className="absolute -left-4 -bottom-4 h-16 w-16 rounded-full bg-white/10" />

            <DialogHeader className="relative">
              <div className="flex items-center gap-3 text-white">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <DialogTitle className="text-xl font-semibold text-white">
                    Join Our Community
                  </DialogTitle>
                  <p className="text-indigo-100 text-sm">
                    Start your professional journey today
                  </p>
                </div>
              </div>
            </DialogHeader>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Benefits */}
            <div className="mb-6 space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Double industry standard earnings</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Shield className="h-4 w-4 text-emerald-600" />
                <span>Comprehensive insurance coverage</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Clock className="h-4 w-4 text-emerald-600" />
                <span>Flexible working hours</span>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label
                  htmlFor="phone"
                  className="flex items-center gap-2 text-sm font-medium"
                >
                  <Phone className="h-4 w-4 text-indigo-600" />
                  Phone Number
                </Label>
                <Input
                  id="phone"
                  {...register("phone")}
                  placeholder="+91 123 456 7890"
                  disabled={isSubmitting}
                  className="h-12 border-2 focus:border-indigo-500 focus:ring-indigo-500 transition-all duration-200"
                />
                {errors.phone && (
                  <p className="text-sm text-red-600 flex items-center gap-1">
                    {errors.phone.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-12 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 font-medium text-white shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Submitting...
                  </div>
                ) : (
                  "Get Started Now"
                )}
              </Button>
            </form>

            {/* Footer note */}
            <div className="mt-4 text-center">
              <p className="text-xs text-muted-foreground">
                By submitting, you agree to our{" "}
                <button className="text-indigo-600 hover:text-indigo-700 underline hover:no-underline transition-all duration-200">
                  Terms & Conditions
                </button>
              </p>
            </div>

            {/* Trust indicators */}
            <div className="mt-4 pt-4 border-t border-border/50">
              <div className="flex items-center justify-center gap-6 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Shield className="h-3 w-3 text-emerald-500" />
                  <span>Secure</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-3 w-3 text-indigo-500" />
                  <span>48,000+ Members</span>
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                  <span>Verified</span>
                </div>
              </div>
            </div>

            {/* Call to action helper */}
            <div className="mt-4 rounded-lg bg-indigo-50 p-3 border border-indigo-100">
              <div className="flex items-start gap-2">
                <Phone className="h-4 w-4 text-indigo-600 mt-0.5" />
                <div className="text-xs text-indigo-700">
                  <p className="font-medium">What happens next?</p>
                  <p>
                    Our team will call you within 2 hours to get you started
                  </p>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>{" "}
    </>
  );
}

/* Inline components */
function StatCard({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
    >
      <Card>
        <CardContent className="flex items-center gap-3 p-6">
          {icon}
          <div>
            <div className="text-2xl font-semibold">{value}</div>
            <div className="text-sm text-muted-foreground">{label}</div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function FeatureCard({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="h-full"
    >
      <Card className="h-full">
        <CardContent className="flex h-full items-start gap-3 p-6">
          <span aria-hidden>{icon}</span>
          <div>
            <h3 className="font-medium">{title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
