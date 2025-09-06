/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import {
  User,
  Building,
  FileText,
  Shield,
  MapPin,
  Clock,
  Upload,
  CheckCircle2,
  Phone,
  Mail,
  CreditCard,
  Award,
  Camera,
  Calendar,
  DollarSign,
  AlertCircle,
  ChevronDown,
  Edit3,
} from "lucide-react";
import { toast, Toaster } from "sonner";
import { cn } from "@/lib/utils";
import { TextHoverEffect } from "@/components/ui/text-hover-effect";

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
};
interface SelectItemProps {
  value: string;
  children: React.ReactNode;
}

interface CustomSelectProps {
  value: string;
  onValueChange: (value: string) => void;
  placeholder: string;
  children: React.ReactElement<SelectItemProps>[];
  error?: string;
}

// Simple custom select matching shadcn styles

const CustomSelect = ({
  value,
  onValueChange,
  placeholder,
  children,
  error,
}: CustomSelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const label = useMemo(() => {
    const child: any = children.find((c: any) => c.props.value === value);
    return child ? child.props.children : placeholder;
  }, [children, value, placeholder]);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((p) => !p)}
        className={cn(
          "flex h-10 w-full items-center justify-between rounded-md border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
          error ? "border-destructive" : "border-input"
        )}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className={value ? "" : "text-muted-foreground"}>{label}</span>
        <ChevronDown className="h-4 w-4 opacity-50" />
      </button>
      {error && (
        <p className="mt-1 text-xs text-destructive" role="alert">
          {error}
        </p>
      )}
      {isOpen && (
        <div
          className="absolute top-full z-50 mt-1 w-full rounded-md border bg-popover shadow-md max-h-60 overflow-auto scrollbar-hide"
          role="listbox"
        >
          {children.map((child: any, index) => (
            <button
              key={index}
              type="button"
              onClick={() => {
                onValueChange(child.props.value);
                setIsOpen(false);
              }}
              className="flex w-full items-center px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
              role="option"
              aria-selected={child.props.value === value}
            >
              {child.props.children}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const SelectItem = (_props: { value: string; children: React.ReactNode }) =>
  null;

// Drag & Drop file input
function FileDropzone({
  label,
  hint,
  accept,
  maxSizeMB = 5,
  onFile,
  error,
  required,
  id,
}: {
  label: React.ReactNode;
  hint: string;
  accept: string[];
  maxSizeMB?: number;
  onFile: (f: File | null) => void;
  error?: string;
  required?: boolean;
  id: string;
}) {
  const [dragOver, setDragOver] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  function validate(file: File) {
    const isAccepted = accept.some((type) => {
      if (type.endsWith("/*")) {
        const prefix = type.split("/")[0];
        return file.type.startsWith(prefix + "/");
      }
      return file.type === type;
    });
    const sizeOk = file.size <= maxSizeMB * 1024 * 1024;
    return {
      ok: isAccepted && sizeOk,
      reason: !isAccepted
        ? `Only ${accept.join(", ")} files are allowed`
        : !sizeOk
        ? `Max file size ${maxSizeMB}MB`
        : "",
    };
  }

  function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) {
      onFile(null);
      setFileName(null);
      return;
    }
    const f = files[0];
    const res = validate(f);
    if (!res.ok) {
      toast.error(res.reason);
      onFile(null);
      setFileName(null);
      return;
    }
    onFile(f);
    setFileName(f.name);
  }

  return (
    <div className="space-y-2">
      <Label className="flex items-center gap-2 font-heading" htmlFor={id}>
        {label}
        {required ? <span className="text-destructive">*</span> : null}
      </Label>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={cn(
          "rounded-lg border-2 border-dashed p-6 text-center transition-colors",
          dragOver
            ? "border-primary bg-primary/10"
            : "border-muted-foreground/25 hover:border-primary"
        )}
        role="region"
        aria-label="File uploader"
      >
        <Upload className="mx-auto h-8 w-8 text-muted-foreground" />
        <p className="mt-2 text-sm text-muted-foreground">{hint}</p>
        <div className="mt-3 flex items-center justify-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => inputRef.current?.click()}
            type="button"
            aria-describedby={id + "-help"}
            className="bg-transparent border-primary text-primary hover:accent/20"
          >
            Choose File
          </Button>
          <span className="text-xs text-muted-foreground">
            {fileName
              ? `Selected: ${fileName}`
              : `Accepted: ${accept.join(", ")} • ≤ ${maxSizeMB}MB`}
          </span>
        </div>
        <input
          id={id}
          ref={inputRef}
          type="file"
          className="hidden"
          accept={accept.join(",")}
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>
      {error && (
        <p className="text-xs text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default function VendorOnboardingBook() {
  const [currentStep, setCurrentStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Form State
  const [formData, setFormData] = useState({
    // Basic Information
    vendorType: "",
    fullName: "",
    businessName: "",
    phone: "",
    email: "",
    address: "",
    panNumber: "",
    gstin: "",

    // Service Information
    serviceCategory: "",
    experience: "",
    workingHours: "",
    serviceAreas: [] as string[],

    // Pricing (structured)
    pricingModel: "",
    currency: "INR",
    priceMin: "",
    priceMax: "",
    unit: "", // e.g., "hour", "service", "visit"
    pricingNotes: "",

    // Documents
    identityProof: null as File | null,
    addressProof: null as File | null,
    businessRegistration: null as File | null,
    bankProof: null as File | null,

    // Bank details (structured)
    bankAccountNumber: "",
    bankIfsc: "",
    bankName: "",

    // Additional Info
    portfolio: "",
    references: "",
    agreedToTerms: false,
  });

  const steps = [
    { id: 0, title: "Basic Information", icon: <User className="h-5 w-5" /> },
    { id: 1, title: "Service Details", icon: <Award className="h-5 w-5" /> },
    { id: 2, title: "Documents & KYC", icon: <FileText className="h-5 w-5" /> },
    {
      id: 3,
      title: "Review & Submit",
      icon: <CheckCircle2 className="h-5 w-5" />,
    },
  ];

  const serviceCategories = [
    { value: "hair-styling", label: "Hair Styling & Cuts" },
    { value: "beauty-treatments", label: "Beauty Treatments" },
    { value: "nail-services", label: "Nail Services" },
    { value: "massage-therapy", label: "Massage Therapy" },
    { value: "skincare-facial", label: "Skincare & Facials" },
    { value: "makeup-artist", label: "Makeup Artist" },
    { value: "eyebrow-lash", label: "Eyebrow & Lash Services" },
    { value: "spa-wellness", label: "Spa & Wellness" },
    { value: "bridal-services", label: "Bridal Services" },
    { value: "men-grooming", label: "Men's Grooming" },
  ];

  const experienceOptions = [
    { value: "0-1", label: "0-1 years" },
    { value: "2-5", label: "2-5 years" },
    { value: "6-10", label: "6-10 years" },
    { value: "10+", label: "10+ years" },
  ];

  const workingHoursOptions = [
    { value: "morning", label: "Morning (8 AM - 12 PM)" },
    { value: "afternoon", label: "Afternoon (12 PM - 6 PM)" },
    { value: "evening", label: "Evening (6 PM - 10 PM)" },
    { value: "flexible", label: "Flexible" },
  ];

  const currencyOptions = [
    { value: "INR", label: "INR (₹)" },
    { value: "USD", label: "USD ($)" },
  ];

  const pricingModels = [
    { value: "hourly", label: "Hourly" },
    { value: "fixed", label: "Fixed per job" },
    { value: "per-visit", label: "Per visit" },
  ];

  const commonUnits = [
    { value: "hour", label: "hour" },
    { value: "service", label: "service" },
    { value: "visit", label: "visit" },
  ];

  const serviceAreaSuggestions = [
    "Downtown",
    "City Center",
    "North Zone",
    "South Zone",
    "East Zone",
    "West Zone",
    "Within 5km",
    "Within 10km",
  ];

  const setField = <K extends keyof typeof formData>(
    field: K,
    value: (typeof formData)[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  function validateStep(stepIndex: number): boolean {
    const e: Record<string, string> = {};
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRe = /^\+?[0-9\s-]{10,15}$/;
    const panRe = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
    const gstinRe = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/i;
    const ifscRe = /^[A-Za-z]{4}0[A-Z0-9]{6}$/;

    if (stepIndex === 0) {
      if (!formData.vendorType) e.vendorType = "Select vendor type";
      if (!formData.fullName.trim()) e.fullName = "Full name is required";
      if (formData.vendorType === "business" && !formData.businessName.trim())
        e.businessName = "Business name is required";
      if (!formData.phone.trim()) e.phone = "Phone is required";
      else if (!phoneRe.test(formData.phone.trim()))
        e.phone = "Enter a valid phone number";
      if (!formData.email.trim()) e.email = "Email is required";
      else if (!emailRe.test(formData.email.trim()))
        e.email = "Enter a valid email";
      if (!formData.address.trim()) e.address = "Address is required";
      if (!formData.panNumber.trim()) e.panNumber = "PAN is required";
      else if (!panRe.test(formData.panNumber.trim().toUpperCase()))
        e.panNumber = "Invalid PAN format (e.g., ABCDE1234F)";
      if (formData.gstin && !gstinRe.test(formData.gstin.trim()))
        e.gstin = "Invalid GSTIN format";
    }

    if (stepIndex === 1) {
      if (!formData.serviceCategory)
        e.serviceCategory = "Select a service category";
      if (!formData.experience) e.experience = "Select experience";
      if (!formData.workingHours) e.workingHours = "Select working hours";
      if (!formData.serviceAreas.length)
        e.serviceAreas = "Add at least one service area";
      if (!formData.pricingModel) e.pricingModel = "Select a pricing model";
      if (!formData.priceMin) e.priceMin = "Enter a minimum price";
      if (formData.priceMin && Number.isNaN(Number(formData.priceMin)))
        e.priceMin = "Must be a valid number";
      if (formData.priceMax && Number.isNaN(Number(formData.priceMax)))
        e.priceMax = "Must be a valid number";
      if (
        formData.priceMin &&
        formData.priceMax &&
        Number(formData.priceMin) > Number(formData.priceMax)
      )
        e.priceMax = "Max should be greater than or equal to Min";
      if (!formData.unit) e.unit = "Enter unit (e.g., hour, visit)";
    }

    if (stepIndex === 2) {
      if (!formData.identityProof)
        e.identityProof = "Identity proof is required";
      if (!formData.addressProof) e.addressProof = "Address proof is required";
      if (formData.vendorType === "business" && !formData.businessRegistration)
        e.businessRegistration = "Business registration is required";
      if (!formData.bankProof) e.bankProof = "Bank document is required";
      if (!formData.bankAccountNumber.trim())
        e.bankAccountNumber = "Account number is required";
      if (!formData.bankIfsc.trim()) e.bankIfsc = "IFSC is required";
      else if (!ifscRe.test(formData.bankIfsc.trim().toUpperCase()))
        e.bankIfsc = "Invalid IFSC format (e.g., HDFC0001234)";
      if (!formData.bankName.trim()) e.bankName = "Bank name is required";
    }

    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      const el = document.getElementById(first);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      toast.error("Please fix the highlighted fields");
      return false;
    }
    return true;
  }

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      if (!validateStep(currentStep)) return;
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => setCurrentStep((s) => Math.max(0, s - 1));

  // Service areas add/remove
  const [areaInput, setAreaInput] = useState("");
  const addArea = () => {
    const val = areaInput.trim();
    if (!val) return;
    if (formData.serviceAreas.includes(val)) {
      setAreaInput("");
      return;
    }
    setField("serviceAreas", [...formData.serviceAreas, val]);
    setAreaInput("");
  };
  const removeArea = (val: string) =>
    setField(
      "serviceAreas",
      formData.serviceAreas.filter((a) => a !== val)
    );

  const stepsHeader = (
    <section className="mx-auto max-w-6xl px-4 py-8 md:py-12">
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="salon-title text-3xl md:text-4xl tracking-tight font-heading">
          Join Our Beauty Professional Network
        </h1>
        <p className="mt-2 text-muted-foreground md:text-lg font-sans">
          Connect with clients and grow your beauty business with our platform
        </p>
      </motion.div>

      <motion.div
        className="mt-8 flex justify-center"
        variants={stagger}
        initial="initial"
        animate="animate"
      >
        <div className="flex w-full max-w-2xl items-center justify-between">
          {steps.map((step, index) => (
            <React.Fragment key={step.id}>
              <motion.div
                variants={fadeUp}
                className="flex flex-col items-center"
                whileHover={{ scale: 1.05 }}
              >
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300",
                    index <= currentStep
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {step.icon}
                </div>
                <span className="mt-2 hidden text-xs font-medium sm:block font-sans">
                  {step.title}
                </span>
              </motion.div>
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    "h-0.5 flex-1 mx-2 transition-all duration-300",
                    index < currentStep ? "bg-primary" : "bg-muted"
                  )}
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </motion.div>
    </section>
  );

  return (
    <div className="min-h-screen salon-gradient-bg">
      <Toaster richColors position="top-center" />
      <motion.section
        className="bg-primary text-primary-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
      >
        <div className="mx-auto max-w-6xl px-4 py-2 text-center text-sm md:text-base font-sans">
          <strong className="font-heading">
            Join 48,000+ beauty professionals
          </strong>{" "}
          — start your journey to better earnings in the beauty industry
        </div>
      </motion.section>
      <div className="absolute top-10">
        <TextHoverEffect text="UC" />
      </div>
      {/* Header + Steps */}
      {stepsHeader}

      {/* Form Content */}
      <section className="mx-auto max-w-4xl px-4 pb-12">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="border-2 bg-card text-card-foreground beauty-glow">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 font-heading">
                {steps[currentStep].icon}
                {steps[currentStep].title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Step 0: Basic Information */}
              {currentStep === 0 && (
                <motion.div
                  variants={stagger}
                  initial="initial"
                  animate="animate"
                  className="space-y-6"
                >
                  <motion.div variants={fadeUp} className="space-y-4">
                    <h3 className="flex items-center gap-2 font-medium font-heading">
                      <Building className="h-4 w-4 text-primary" />
                      Professional Type
                    </h3>
                    <div id="vendorType">
                      <CustomSelect
                        value={formData.vendorType}
                        onValueChange={(value) => setField("vendorType", value)}
                        placeholder="Select professional type"
                        error={errors.vendorType}
                      >
                        <SelectItem value="individual">
                          Individual Beauty Professional
                        </SelectItem>
                        <SelectItem value="business">
                          Salon/Beauty Business
                        </SelectItem>
                      </CustomSelect>
                    </div>
                  </motion.div>

                  <Separator className="bg-border" />

                  <motion.div
                    variants={fadeUp}
                    className="grid gap-4 sm:grid-cols-2"
                  >
                    <div className="space-y-2">
                      <Label htmlFor="fullName" className="font-heading">
                        {formData.vendorType === "business"
                          ? "Contact Person Name"
                          : "Full Name"}
                      </Label>
                      <Input
                        id="fullName"
                        value={formData.fullName}
                        onChange={(e) => setField("fullName", e.target.value)}
                        placeholder="Enter your full name"
                        className="bg-input text-foreground"
                        aria-invalid={!!errors.fullName}
                      />
                      {errors.fullName && (
                        <p className="text-xs text-destructive">
                          {errors.fullName}
                        </p>
                      )}
                    </div>
                    {formData.vendorType === "business" && (
                      <div className="space-y-2">
                        <Label htmlFor="businessName" className="font-heading">
                          Salon/Business Name
                        </Label>
                        <Input
                          id="businessName"
                          value={formData.businessName}
                          onChange={(e) =>
                            setField("businessName", e.target.value)
                          }
                          placeholder="Enter salon/business name"
                          className="bg-input text-foreground"
                          aria-invalid={!!errors.businessName}
                        />
                        {errors.businessName && (
                          <p className="text-xs text-destructive">
                            {errors.businessName}
                          </p>
                        )}
                      </div>
                    )}
                  </motion.div>

                  <motion.div
                    variants={fadeUp}
                    className="grid gap-4 sm:grid-cols-2"
                  >
                    <div className="space-y-2" id="phone">
                      <Label
                        htmlFor="phoneInput"
                        className="flex items-center gap-2 font-heading"
                      >
                        <Phone className="h-4 w-4" />
                        Phone Number
                      </Label>
                      <Input
                        id="phoneInput"
                        inputMode="tel"
                        value={formData.phone}
                        onChange={(e) => setField("phone", e.target.value)}
                        placeholder="+91 98765 43210"
                        className="bg-input text-foreground"
                        aria-invalid={!!errors.phone}
                      />
                      {errors.phone && (
                        <p className="text-xs text-destructive">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2" id="email">
                      <Label
                        htmlFor="emailInput"
                        className="flex items-center gap-2 font-heading"
                      >
                        <Mail className="h-4 w-4" />
                        Email Address
                      </Label>
                      <Input
                        id="emailInput"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setField("email", e.target.value)}
                        placeholder="your.email@example.com"
                        className="bg-input text-foreground"
                        aria-invalid={!!errors.email}
                      />
                      {errors.email && (
                        <p className="text-xs text-destructive">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </motion.div>

                  <motion.div
                    variants={fadeUp}
                    className="space-y-2"
                    id="address"
                  >
                    <Label
                      htmlFor="addressInput"
                      className="flex items-center gap-2 font-heading"
                    >
                      <MapPin className="h-4 w-4" />
                      Address
                    </Label>
                    <Textarea
                      id="addressInput"
                      value={formData.address}
                      onChange={(e) => setField("address", e.target.value)}
                      placeholder="Enter your complete address"
                      rows={3}
                      className="bg-input text-foreground"
                      aria-invalid={!!errors.address}
                    />
                    {errors.address && (
                      <p className="text-xs text-destructive">
                        {errors.address}
                      </p>
                    )}
                  </motion.div>

                  <motion.div
                    variants={fadeUp}
                    className="grid gap-4 sm:grid-cols-2"
                  >
                    <div className="space-y-2" id="panNumber">
                      <Label htmlFor="pan" className="font-heading">
                        PAN Number
                      </Label>
                      <Input
                        id="pan"
                        value={formData.panNumber}
                        onChange={(e) =>
                          setField("panNumber", e.target.value.toUpperCase())
                        }
                        placeholder="ABCDE1234F"
                        maxLength={10}
                        className="bg-input text-foreground"
                        aria-invalid={!!errors.panNumber}
                      />
                      {errors.panNumber && (
                        <p className="text-xs text-destructive">
                          {errors.panNumber}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2" id="gstin">
                      <Label htmlFor="gstinInput" className="font-heading">
                        GSTIN (Optional)
                      </Label>
                      <Input
                        id="gstinInput"
                        value={formData.gstin}
                        onChange={(e) =>
                          setField("gstin", e.target.value.toUpperCase())
                        }
                        placeholder="22AAAAA0000A1Z5"
                        className="bg-input text-foreground"
                        aria-invalid={!!errors.gstin}
                      />
                      {errors.gstin && (
                        <p className="text-xs text-destructive">
                          {errors.gstin}
                        </p>
                      )}
                    </div>
                  </motion.div>
                </motion.div>
              )}

              {/* Step 1: Service Details */}
              {currentStep === 1 && (
                <motion.div
                  variants={stagger}
                  initial="initial"
                  animate="animate"
                  className="space-y-6"
                >
                  <motion.div variants={fadeUp} className="space-y-4">
                    <h3 className="flex items-center gap-2 font-medium font-heading">
                      <Award className="h-4 w-4 text-primary" />
                      Beauty Service Category
                    </h3>
                    <div id="serviceCategory">
                      <CustomSelect
                        value={formData.serviceCategory}
                        onValueChange={(value) =>
                          setField("serviceCategory", value)
                        }
                        placeholder="Select your primary beauty service"
                        error={errors.serviceCategory}
                      >
                        {serviceCategories.map((category) => (
                          <SelectItem
                            key={category.value}
                            value={category.value}
                          >
                            {category.label}
                          </SelectItem>
                        ))}
                      </CustomSelect>
                    </div>
                  </motion.div>

                  <motion.div
                    variants={fadeUp}
                    className="grid gap-4 sm:grid-cols-2"
                  >
                    <div className="space-y-2" id="experience">
                      <Label
                        htmlFor="expSel"
                        className="flex items-center gap-2 font-heading"
                      >
                        <Calendar className="h-4 w-4" />
                        Years of Experience
                      </Label>
                      <CustomSelect
                        value={formData.experience}
                        onValueChange={(value) => setField("experience", value)}
                        placeholder="Select experience"
                        error={errors.experience}
                      >
                        {experienceOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </CustomSelect>
                    </div>
                    <div className="space-y-2" id="workingHours">
                      <Label
                        htmlFor="whSel"
                        className="flex items-center gap-2 font-heading"
                      >
                        <Clock className="h-4 w-4" />
                        Preferred Working Hours
                      </Label>
                      <CustomSelect
                        value={formData.workingHours}
                        onValueChange={(value) =>
                          setField("workingHours", value)
                        }
                        placeholder="Select working hours"
                        error={errors.workingHours}
                      >
                        {workingHoursOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </CustomSelect>
                    </div>
                  </motion.div>

                  <motion.div
                    variants={fadeUp}
                    className="space-y-2"
                    id="serviceAreas"
                  >
                    <Label className="flex items-center gap-2 font-heading">
                      <MapPin className="h-4 w-4" />
                      Service Areas
                    </Label>
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-2">
                        <Input
                          value={areaInput}
                          onChange={(e) => setAreaInput(e.target.value)}
                          placeholder="Add an area (e.g., Downtown)"
                          className="bg-input text-foreground"
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              addArea();
                            }
                          }}
                          aria-invalid={!!errors.serviceAreas}
                        />
                        <Button
                          type="button"
                          variant="secondary"
                          onClick={addArea}
                          className="bg-secondary text-secondary-foreground hover:bg-secondary/80"
                        >
                          Add
                        </Button>
                      </div>
                      {errors.serviceAreas && (
                        <p className="text-xs text-destructive">
                          {errors.serviceAreas}
                        </p>
                      )}
                      <div className="flex flex-wrap gap-2">
                        {formData.serviceAreas.map((area) => (
                          <span
                            key={area}
                            className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs text-accent-foreground"
                          >
                            {area}
                            <button
                              type="button"
                              className="text-accent-foreground hover:text-accent-foreground/80"
                              onClick={() => removeArea(area)}
                              aria-label={`Remove ${area}`}
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {serviceAreaSuggestions.map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => {
                              if (!formData.serviceAreas.includes(s)) {
                                setField("serviceAreas", [
                                  ...formData.serviceAreas,
                                  s,
                                ]);
                              }
                            }}
                            className="rounded-full border border-muted px-2 py-1 text-xs text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>

                  <motion.div variants={fadeUp} className="space-y-4">
                    <Label className="flex items-center gap-2 font-heading">
                      <DollarSign className="h-4 w-4" />
                      Pricing
                    </Label>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div id="pricingModel">
                        <CustomSelect
                          value={formData.pricingModel}
                          onValueChange={(v) => setField("pricingModel", v)}
                          placeholder="Select pricing model"
                          error={errors.pricingModel}
                        >
                          {pricingModels.map((m) => (
                            <SelectItem key={m.value} value={m.value}>
                              {m.label}
                            </SelectItem>
                          ))}
                        </CustomSelect>
                      </div>
                      <div>
                        <CustomSelect
                          value={formData.currency}
                          onValueChange={(v) => setField("currency", v)}
                          placeholder="Currency"
                        >
                          {currencyOptions.map((c) => (
                            <SelectItem key={c.value} value={c.value}>
                              {c.label}
                            </SelectItem>
                          ))}
                        </CustomSelect>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                      <div className="space-y-2" id="priceMin">
                        <Label htmlFor="priceMinInput" className="font-heading">
                          Min Price
                        </Label>
                        <Input
                          id="priceMinInput"
                          inputMode="numeric"
                          value={formData.priceMin}
                          onChange={(e) => setField("priceMin", e.target.value)}
                          placeholder="e.g., 500"
                          className="bg-input text-foreground"
                          aria-invalid={!!errors.priceMin}
                        />
                        {errors.priceMin && (
                          <p className="text-xs text-destructive">
                            {errors.priceMin}
                          </p>
                        )}
                      </div>
                      <div className="space-y-2" id="priceMax">
                        <Label htmlFor="priceMaxInput" className="font-heading">
                          Max Price (optional)
                        </Label>
                        <Input
                          id="priceMaxInput"
                          inputMode="numeric"
                          value={formData.priceMax}
                          onChange={(e) => setField("priceMax", e.target.value)}
                          placeholder="e.g., 2000"
                          className="bg-input text-foreground"
                          aria-invalid={!!errors.priceMax}
                        />
                        {errors.priceMax && (
                          <p className="text-xs text-destructive">
                            {errors.priceMax}
                          </p>
                        )}
                      </div>
                      <div className="space-y-2" id="unit">
                        <Label htmlFor="unitInput" className="font-heading">
                          Unit
                        </Label>
                        <CustomSelect
                          value={formData.unit}
                          onValueChange={(v) => setField("unit", v)}
                          placeholder="Select unit"
                          error={errors.unit}
                        >
                          {commonUnits.map((u) => (
                            <SelectItem key={u.value} value={u.value}>
                              {u.label}
                            </SelectItem>
                          ))}
                        </CustomSelect>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="pricingNotes" className="font-heading">
                        Notes (optional)
                      </Label>
                      <Textarea
                        id="pricingNotes"
                        value={formData.pricingNotes}
                        onChange={(e) =>
                          setField("pricingNotes", e.target.value)
                        }
                        placeholder="Add clarifications, inclusions/exclusions, visit charges, etc."
                        rows={3}
                        className="bg-input text-foreground"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="portfolio"
                        className="flex items-center gap-2 font-heading"
                      >
                        <Camera className="h-4 w-4" />
                        Portfolio/Past Work (Optional)
                      </Label>
                      <Textarea
                        id="portfolio"
                        value={formData.portfolio}
                        onChange={(e) => setField("portfolio", e.target.value)}
                        placeholder="Describe your notable work or achievements"
                        rows={3}
                        className="bg-input text-foreground"
                      />
                    </div>
                  </motion.div>
                </motion.div>
              )}

              {/* Step 2: Documents & KYC */}
              {currentStep === 2 && (
                <motion.div
                  variants={stagger}
                  initial="initial"
                  animate="animate"
                  className="space-y-6"
                >
                  <motion.div variants={fadeUp} className="space-y-4">
                    <h3 className="flex items-center gap-2 font-medium font-heading">
                      <FileText className="h-4 w-4 text-primary" />
                      Required Documents
                    </h3>
                    <div className="rounded-lg border border-muted bg-muted/10 p-4">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="mt-0.5 h-5 w-5 text-destructive" />
                        <div className="text-sm">
                          <p className="font-medium text-destructive font-heading">
                            Document Requirements
                          </p>
                          <p className="text-muted-foreground">
                            Please ensure all documents are clear, in
                            PDF/JPG/PNG format (max 5MB each).
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    variants={fadeUp}
                    className="grid gap-6 sm:grid-cols-2"
                  >
                    <div id="identityProof">
                      <FileDropzone
                        id="identityProofInput"
                        label={
                          <>
                            <Shield className="h-4 w-4" />
                            <span>Identity Proof</span>
                          </>
                        }
                        hint="Upload Aadhaar, Passport, or Driver's License"
                        accept={["application/pdf", "image/jpeg", "image/png"]}
                        required
                        onFile={(f) => setField("identityProof", f)}
                        error={errors.identityProof}
                      />
                    </div>

                    <div id="addressProof">
                      <FileDropzone
                        id="addressProofInput"
                        label={
                          <>
                            <MapPin className="h-4 w-4" />
                            <span>Address Proof</span>
                          </>
                        }
                        hint="Upload Utility Bill or Rental Agreement"
                        accept={["application/pdf", "image/jpeg", "image/png"]}
                        required
                        onFile={(f) => setField("addressProof", f)}
                        error={errors.addressProof}
                      />
                    </div>

                    {formData.vendorType === "business" && (
                      <div id="businessRegistration">
                        <FileDropzone
                          id="businessRegInput"
                          label={
                            <>
                              <Building className="h-4 w-4" />
                              <span>Business Registration</span>
                            </>
                          }
                          hint="Upload Certificate of Incorporation or MSME"
                          accept={[
                            "application/pdf",
                            "image/jpeg",
                            "image/png",
                          ]}
                          required
                          onFile={(f) => setField("businessRegistration", f)}
                          error={errors.businessRegistration}
                        />
                      </div>
                    )}

                    <div id="bankProof">
                      <FileDropzone
                        id="bankProofInput"
                        label={
                          <>
                            <CreditCard className="h-4 w-4" />
                            <span>Bank Document</span>
                          </>
                        }
                        hint="Upload Cancelled Cheque or Bank Statement"
                        accept={["application/pdf", "image/jpeg", "image/png"]}
                        required
                        onFile={(f) => setField("bankProof", f)}
                        error={errors.bankProof}
                      />
                    </div>
                  </motion.div>

                  <motion.div
                    variants={fadeUp}
                    className="grid gap-4 sm:grid-cols-3"
                  >
                    <div className="space-y-2" id="bankAccountNumber">
                      <Label htmlFor="accNo" className="font-heading">
                        Account Number
                      </Label>
                      <Input
                        id="accNo"
                        inputMode="numeric"
                        value={formData.bankAccountNumber}
                        onChange={(e) =>
                          setField("bankAccountNumber", e.target.value)
                        }
                        placeholder="XXXXXXXXXXXX"
                        className="bg-input text-foreground"
                        aria-invalid={!!errors.bankAccountNumber}
                      />
                      {errors.bankAccountNumber && (
                        <p className="text-xs text-destructive">
                          {errors.bankAccountNumber}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2" id="bankIfsc">
                      <Label htmlFor="ifsc" className="font-heading">
                        IFSC
                      </Label>
                      <Input
                        id="ifsc"
                        value={formData.bankIfsc}
                        onChange={(e) =>
                          setField("bankIfsc", e.target.value.toUpperCase())
                        }
                        placeholder="HDFC0001234"
                        className="bg-input text-foreground"
                        aria-invalid={!!errors.bankIfsc}
                      />
                      {errors.bankIfsc && (
                        <p className="text-xs text-destructive">
                          {errors.bankIfsc}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2" id="bankName">
                      <Label htmlFor="bankNameInput" className="font-heading">
                        Bank Name
                      </Label>
                      <Input
                        id="bankNameInput"
                        value={formData.bankName}
                        onChange={(e) => setField("bankName", e.target.value)}
                        placeholder="HDFC Bank"
                        className="bg-input text-foreground"
                        aria-invalid={!!errors.bankName}
                      />
                      {errors.bankName && (
                        <p className="text-xs text-destructive">
                          {errors.bankName}
                        </p>
                      )}
                    </div>
                  </motion.div>
                </motion.div>
              )}

              {/* Step 3: Review & Submit */}
              {currentStep === 3 && (
                <motion.div
                  variants={stagger}
                  initial="initial"
                  animate="animate"
                  className="space-y-6"
                >
                  <motion.div variants={fadeUp}>
                    <h3 className="flex items-center gap-2 font-medium font-heading">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      Review Your Information
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground font-sans">
                      Please review all information before submitting your
                      application.
                    </p>
                  </motion.div>

                  <motion.div variants={fadeUp} className="space-y-4">
                    <Card className="bg-card text-card-foreground">
                      <CardHeader className="pb-3 flex items-center justify-between">
                        <CardTitle className="text-lg font-heading">
                          Basic Information{" "}
                          <span className="text-sm text-muted-foreground font-sans">
                            (Step 1)
                          </span>
                        </CardTitle>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setCurrentStep(0)}
                          className="gap-2 bg-transparent border-primary text-primary hover:accent/10"
                        >
                          <Edit3 className="h-4 w-4" /> Edit
                        </Button>
                      </CardHeader>
                      <CardContent className="space-y-2 text-sm font-sans">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Type:</span>
                          <span>{formData.vendorType || "Not provided"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Name:</span>
                          <span>{formData.fullName || "Not provided"}</span>
                        </div>
                        {formData.vendorType === "business" && (
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">
                              Business:
                            </span>
                            <span>
                              {formData.businessName || "Not provided"}
                            </span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Phone:</span>
                          <span>{formData.phone || "Not provided"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Email:</span>
                          <span>{formData.email || "Not provided"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">PAN:</span>
                          <span>{formData.panNumber || "Not provided"}</span>
                        </div>
                        {formData.gstin && (
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">
                              GSTIN:
                            </span>
                            <span>{formData.gstin}</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">
                            Address:
                          </span>
                          <span className="text-right">
                            {formData.address || "Not provided"}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  <motion.div variants={fadeUp} className="space-y-4">
                    <Card className="bg-card text-card-foreground">
                      <CardHeader className="pb-3 flex items-center justify-between">
                        <CardTitle className="text-lg font-heading">
                          Service Details{" "}
                          <span className="text-sm text-muted-foreground font-sans">
                            (Step 2)
                          </span>
                        </CardTitle>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setCurrentStep(1)}
                          className="gap-2 bg-transparent border-primary text-primary hover:accent/10"
                        >
                          <Edit3 className="h-4 w-4" /> Edit
                        </Button>
                      </CardHeader>
                      <CardContent className="space-y-2 text-sm font-sans">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">
                            Category:
                          </span>
                          <span>
                            {serviceCategories.find(
                              (c) => c.value === formData.serviceCategory
                            )?.label || "Not provided"}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">
                            Experience:
                          </span>
                          <span>
                            {experienceOptions.find(
                              (e) => e.value === formData.experience
                            )?.label || "Not provided"}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">
                            Working Hours:
                          </span>
                          <span>
                            {workingHoursOptions.find(
                              (w) => w.value === formData.workingHours
                            )?.label || "Not provided"}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">
                            Service Areas:
                          </span>
                          <span className="text-right">
                            {formData.serviceAreas.join(", ") || "Not provided"}
                          </span>
                        </div>
                        <Separator className="bg-border" />
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">
                            Pricing:
                          </span>
                          <span className="text-right">
                            {formData.currency} {formData.priceMin}
                            {formData.priceMax
                              ? ` - ${formData.priceMax}`
                              : ""}{" "}
                            per {formData.unit} (
                            {formData.pricingModel || "N/A"})
                          </span>
                        </div>
                        {formData.pricingNotes && (
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">
                              Notes:
                            </span>
                            <span className="text-right">
                              {formData.pricingNotes}
                            </span>
                          </div>
                        )}
                        {formData.portfolio && (
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">
                              Portfolio:
                            </span>
                            <span className="text-right">
                              {formData.portfolio}
                            </span>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>

                  <motion.div variants={fadeUp} className="space-y-4">
                    <Card className="bg-card text-card-foreground">
                      <CardHeader className="pb-3 flex items-center justify-between">
                        <CardTitle className="text-lg font-heading">
                          Documents & KYC{" "}
                          <span className="text-sm text-muted-foreground font-sans">
                            (Step 3)
                          </span>
                        </CardTitle>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setCurrentStep(2)}
                          className="gap-2 bg-transparent border-primary text-primary hover:accent/10"
                        >
                          <Edit3 className="h-4 w-4" /> Edit
                        </Button>
                      </CardHeader>
                      <CardContent className="space-y-2 text-sm font-sans">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">
                            Identity Proof:
                          </span>
                          <span>
                            {formData.identityProof
                              ? formData.identityProof.name
                              : "Not uploaded"}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">
                            Address Proof:
                          </span>
                          <span>
                            {formData.addressProof
                              ? formData.addressProof.name
                              : "Not uploaded"}
                          </span>
                        </div>
                        {formData.vendorType === "business" && (
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">
                              Business Registration:
                            </span>
                            <span>
                              {formData.businessRegistration
                                ? formData.businessRegistration.name
                                : "Not uploaded"}
                            </span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">
                            Bank Document:
                          </span>
                          <span>
                            {formData.bankProof
                              ? formData.bankProof.name
                              : "Not uploaded"}
                          </span>
                        </div>
                        <Separator className="bg-border" />
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">
                            Bank Name:
                          </span>
                          <span>{formData.bankName || "Not provided"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">
                            Account No.:
                          </span>
                          <span>
                            {formData.bankAccountNumber || "Not provided"}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">IFSC:</span>
                          <span>{formData.bankIfsc || "Not provided"}</span>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  <motion.div variants={fadeUp} className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="terms"
                        checked={formData.agreedToTerms}
                        onCheckedChange={(checked) =>
                          setField("agreedToTerms", !!checked)
                        }
                      />
                      <Label
                        htmlFor="terms"
                        className="text-sm leading-none font-sans"
                      >
                        I agree to the terms and conditions, privacy policy, and
                        code of conduct
                      </Label>
                    </div>

                    <div className="rounded-lg bg-primary text-accent-foreground p-4 ">
                      <h4 className="font-medium font-heading text-accent">
                        What happens next?
                      </h4>
                      <ul className="mt-2 space-y-1 text-sm font-sans">
                        <li>• Document verification (1-2 business days)</li>
                        <li>• Background check and approval</li>
                        <li>• Platform training and onboarding</li>
                        <li>• Start receiving service requests</li>
                      </ul>
                    </div>
                  </motion.div>
                </motion.div>
              )}

              <motion.div
                variants={fadeUp}
                className="flex flex-col gap-3 pt-6 sm:flex-row sm:justify-between"
              >
                <Button
                  variant="outline"
                  onClick={prevStep}
                  disabled={currentStep === 0}
                  className="sm:w-auto bg-transparent border-primary text-primary hover:bg-primary/10"
                >
                  Previous
                </Button>

                {currentStep < steps.length - 1 ? (
                  <Button
                    onClick={nextStep}
                    className="bg-primary text-primary-foreground sm:w-auto beauty-glow animate-gradient"
                  >
                    Continue
                  </Button>
                ) : (
                  <Button
                    onClick={() => {
                      if (!validateStep(2)) {
                        setCurrentStep(2);
                        return;
                      }
                      if (!formData.agreedToTerms) {
                        toast.error(
                          "Please agree to the terms and conditions to proceed."
                        );
                        return;
                      }
                      console.log(
                        "[v0] Submitted beauty professional application:",
                        formData
                      );
                      toast.success(
                        "Application submitted successfully! We'll contact you within 48 hours."
                      );
                    }}
                    disabled={!formData.agreedToTerms}
                    className="bg-primary text-primary-foreground sm:w-auto beauty-glow animate-gradient"
                  >
                    Submit Application
                  </Button>
                )}
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      <section className="bg-secondary mt-12">
        <motion.div
          className="mx-auto max-w-6xl px-4 py-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-xl md:text-2xl font-heading text-accent">
            Need Help?
          </h2>
          <p className="mt-2 text-muted-foreground font-sans">
            Our team is here to support you through the beauty professional
            onboarding process
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button
              variant="outline"
              className="flex items-center gap-2 bg-transparent border-primary text-primary hover:bg-primary/10"
            >
              <Phone className="h-4 w-4" />
              Call Support
            </Button>
            <Button
              variant="outline"
              className="flex items-center gap-2 bg-transparent border-primary text-primary hover:bg-primary/10"
            >
              <Mail className="h-4 w-4" />
              Email Us
            </Button>
          </div>
        </motion.div>
      </section>

      <div className="fixed top-10 left-10 opacity-20 pointer-events-none">
        <div className="w-20 h-20 bg-primary/50 rounded-full animate-float" />
      </div>
      <div className="fixed bottom-10 right-10 opacity-20 pointer-events-none">
        <div
          className="w-16 h-16 bg-secondary/50 rounded-full animate-float"
          style={{ animationDelay: "1s" }}
        />
      </div>
      <div className="fixed top-1/3 right-20 opacity-20 pointer-events-none">
        <div
          className="w-12 h-12 bg-accent/50 rounded-full animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>
    </div>
  );
}
