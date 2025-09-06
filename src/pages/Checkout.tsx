/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  MapPin,
  Clock,
  CreditCard,
  ArrowLeft,
  Phone,
  MessageSquare,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { z } from "zod";

interface Booking {
  provider_id: string;
  id: string;
  service_id: string;
  service_name: string;
  provider_name: string;
  price: number;
  address: string;
  phone: string;
  notes?: string;
  slot_start: string;
  slot_end: string;
  status: "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED";
}

const TIP_OPTIONS = [
  { value: 50, label: "₹50" },
  { value: 75, label: "₹75", popular: true },
  { value: 100, label: "₹100" },
];

const PAYMENT_METHODS = [
  { id: "upi", name: "UPI", recommended: true },
  { id: "card", name: "Credit/Debit Card" },
  { id: "wallet", name: "Digital Wallet" },
  { id: "netbanking", name: "Net Banking" },
];

const TIME_SLOTS = [
  { time: "09:00", label: "9:00 AM" },
  { time: "10:00", label: "10:00 AM" },
  { time: "11:00", label: "11:00 AM" },
  { time: "12:00", label: "12:00 PM" },
  { time: "13:00", label: "1:00 PM" },
  { time: "14:00", label: "2:00 PM" },
  { time: "15:00", label: "3:00 PM" },
  { time: "16:00", label: "4:00 PM" },
  { time: "17:00", label: "5:00 PM" },
  { time: "18:00", label: "6:00 PM" },
];

// Mock API function with delay
const mockPostBooking = async (bookingData: any) => {
  await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate 1000ms delay
  return {
    id: bookingData.id,
    status: "CONFIRMED",
  };
};

// Zod schema for booking validation
const bookingSchema = z.object({
  id: z.string(),
  service_id: z.string(),
  provider_id: z.string(),
  slot_start: z.string(),
});

export default function CheckoutPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const booking = location.state?.booking as Booking;

  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [isChangingTime, setIsChangingTime] = useState(false);
  const [selectedTip, setSelectedTip] = useState<number>(75);
  const [customTip, setCustomTip] = useState<string>("");
  const [useCustomTip, setUseCustomTip] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<string>("upi");
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [editFormData, setEditFormData] = useState({
    address: booking?.address || "",
    phone: booking?.phone || "",
    notes: booking?.notes || "",
  });

  const [timeSlotData, setTimeSlotData] = useState({
    date: booking?.slot_start
      ? new Date(booking.slot_start).toISOString().split("T")[0]
      : "",
    time: booking?.slot_start
      ? new Date(booking.slot_start).toTimeString().substring(0, 5)
      : "",
  });

  if (!booking) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full border-border">
          <CardContent className="p-8 text-center">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              No Booking Found
            </h2>
            <Button
              onClick={() => navigate("/book-service")}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Book a Service
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Generate available dates (next 14 days)
  const availableDates = [];
  const today = new Date();
  for (let i = 1; i <= 14; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    availableDates.push({
      value: date.toISOString().split("T")[0],
      label: date.toLocaleDateString("en-IN", {
        weekday: "short",
        month: "short",
        day: "numeric",
      }),
    });
  }

  // Calculate totals
  const itemTotal = booking?.price || 0;
  const taxes = Math.round(itemTotal * 0.06); // 6% tax
  const tipAmount = useCustomTip ? parseInt(customTip) || 0 : selectedTip;
  const totalAmount = itemTotal + taxes + tipAmount;

  const handleEditField = (field: string, value: string) => {
    setEditFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleTimeSlotChange = (field: string, value: string) => {
    setTimeSlotData((prev) => ({ ...prev, [field]: value }));
  };

  const handleTipSelection = (tip: number) => {
    setSelectedTip(tip);
    setUseCustomTip(false);
    setCustomTip("");
  };

  const handleCustomTipChange = (value: string) => {
    setCustomTip(value);
    setUseCustomTip(true);
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    setError(null);

    try {
      // Validate booking data
      const validatedBooking = bookingSchema.parse({
        id: booking.id,
        service_id: booking.service_id,
        provider_id: booking.provider_id || "prov_1", // Fallback provider_id
        slot_start: `${timeSlotData.date}T${timeSlotData.time}:00Z`,
      });

      // Simulate booking creation with mock API
      const bookingResponse = await mockPostBooking({
        ...validatedBooking,
        address: editFormData.address,
        phone: editFormData.phone,
        notes: editFormData.notes,
      });

      if (bookingResponse.status !== "CONFIRMED") {
        throw new Error("Booking confirmation failed");
      }

      // Load Razorpay checkout.js
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      document.body.appendChild(script);

      script.onload = () => {
        const options = {
          key: "rzp_test_RE5WmV6Etpx7or", // Razorpay test key
          amount: totalAmount * 100, // Amount in paise
          currency: "INR",
          name: "Service Booking",
          description: `Payment for ${booking.service_name}`,
          handler: async function () {
            try {
              // Simulate payment verification with delay
              await new Promise((resolve) => setTimeout(resolve, 1000));

              // Navigate to success page with updated booking and totalAmount
              navigate("/booking-success", {
                state: {
                  booking: {
                    ...booking,
                    status: "CONFIRMED",
                    address: editFormData.address,
                    phone: editFormData.phone,
                    notes: editFormData.notes,
                    slot_start: `${timeSlotData.date}T${timeSlotData.time}:00Z`,
                  },
                  totalAmount,
                },
              });
            } catch (e) {
              console.log(e);
              setError("Payment verification failed");
              setIsProcessing(false);
            }
          },
          prefill: {
            contact: editFormData.phone,
            method: paymentMethod,
          },
          theme: {
            color: "#3b82f6", // Tailwind blue-500
          },
          modal: {
            ondismiss: () => {
              setIsProcessing(false);
              setError("Payment cancelled by user");
            },
          },
        };

        const rzp = new (window as any).Razorpay(options);
        rzp.open();
      };

      script.onerror = () => {
        throw new Error("Failed to load Razorpay SDK");
      };
    } catch (err: any) {
      setError(err.message || "Payment processing failed");
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border sticky top-0 z-40">
        <div className="mx-auto max-w-4xl px-4 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 hover:bg-muted"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <div>
              <h1 className="font-heading text-xl font-semibold text-foreground">
                Checkout
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-6">
        {error && (
          <div className="mb-4 p-4 bg-destructive/10 text-destructive rounded-lg text-sm">
            {error}
          </div>
        )}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Booking Details */}
          <div className="lg:col-span-2 space-y-4">
            {/* Service Details */}
            <Card className="border-border">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      {booking.service_name}
                    </h3>
                    <p className="text-muted-foreground mb-3">
                      {booking.provider_name}
                    </p>
                    <div className="flex items-center gap-3">
                      <Badge
                        variant="outline"
                        className="bg-accent/20 text-accent-foreground border-accent/40"
                      >
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400 mr-1" />
                        4.8
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        Professional
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-semibold text-foreground">
                      ₹{booking.price}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Address Section */}
            <Card className="border-border">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <MapPin className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-1">
                        Service Address
                      </h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {editFormData.address}
                      </p>
                    </div>
                  </div>
                  <Dialog
                    open={isEditingAddress}
                    onOpenChange={setIsEditingAddress}
                  >
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-border hover:bg-muted"
                      >
                        Edit
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-card border-border">
                      <DialogHeader>
                        <DialogTitle className="text-foreground">
                          Edit Address
                        </DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 mt-4">
                        <div>
                          <Label htmlFor="address" className="text-foreground">
                            Service Address
                          </Label>
                          <Textarea
                            id="address"
                            value={editFormData.address}
                            onChange={(e) =>
                              handleEditField("address", e.target.value)
                            }
                            rows={3}
                            className="mt-2 border-input focus:border-ring bg-background"
                          />
                        </div>
                        <div className="flex gap-3">
                          <Button
                            onClick={() => setIsEditingAddress(false)}
                            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                          >
                            Save Changes
                          </Button>
                          <Button
                            variant="outline"
                            onClick={() => setIsEditingAddress(false)}
                            className="flex-1 border-border hover:bg-muted"
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>

            {/* Time Slot Section */}
            <Card className="border-border">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-accent/20 rounded-lg">
                      <Clock className="h-4 w-4 text-accent-foreground" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-1">
                        Scheduled Time
                      </h4>
                      <p className="text-muted-foreground text-sm">
                        {timeSlotData.date &&
                          new Date(timeSlotData.date).toLocaleDateString(
                            "en-IN",
                            {
                              weekday: "short",
                              month: "short",
                              day: "numeric",
                            }
                          )}
                      </p>
                      <p className="text-muted-foreground text-sm">
                        {timeSlotData.time &&
                          `${timeSlotData.time} - ${(
                            parseInt(timeSlotData.time.split(":")[0]) + 1
                          )
                            .toString()
                            .padStart(2, "0")}:${
                            timeSlotData.time.split(":")[1]
                          }`}
                      </p>
                    </div>
                  </div>
                  <Dialog
                    open={isChangingTime}
                    onOpenChange={setIsChangingTime}
                  >
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-border hover:bg-muted"
                      >
                        Change
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-card border-border">
                      <DialogHeader>
                        <DialogTitle className="text-foreground">
                          Change Time Slot
                        </DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 mt-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label
                              htmlFor="change-date"
                              className="text-foreground"
                            >
                              Select Date
                            </Label>
                            <select
                              id="change-date"
                              value={timeSlotData.date}
                              onChange={(e) =>
                                handleTimeSlotChange("date", e.target.value)
                              }
                              className="w-full p-3 border border-input rounded-lg focus:border-ring focus:ring-ring bg-background text-foreground mt-2"
                            >
                              <option value="">Select date</option>
                              {availableDates.map((date) => (
                                <option key={date.value} value={date.value}>
                                  {date.label}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <Label
                              htmlFor="change-time"
                              className="text-foreground"
                            >
                              Select Time
                            </Label>
                            <select
                              id="change-time"
                              value={timeSlotData.time}
                              onChange={(e) =>
                                handleTimeSlotChange("time", e.target.value)
                              }
                              className="w-full p-3 border border-input rounded-lg focus:border-ring focus:ring-ring bg-background text-foreground mt-2"
                            >
                              <option value="">Select time</option>
                              {TIME_SLOTS.map((slot) => (
                                <option key={slot.time} value={slot.time}>
                                  {slot.label}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <Button
                            onClick={() => setIsChangingTime(false)}
                            disabled={!timeSlotData.date || !timeSlotData.time}
                            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50"
                          >
                            Update Time
                          </Button>
                          <Button
                            variant="outline"
                            onClick={() => setIsChangingTime(false)}
                            className="flex-1 border-border hover:bg-muted"
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card className="border-border">
              <CardContent className="p-6">
                <h4 className="font-medium text-foreground mb-4">
                  Contact Details
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">
                      {editFormData.phone}
                    </span>
                  </div>
                  {editFormData.notes && (
                    <div className="flex items-start gap-3">
                      <MessageSquare className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <span className="text-muted-foreground text-sm">
                        {editFormData.notes}
                      </span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card className="border-border">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-lg text-foreground">
                  <CreditCard className="h-5 w-5" />
                  Payment Method
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={paymentMethod}
                  onValueChange={setPaymentMethod}
                  className="space-y-3"
                >
                  {PAYMENT_METHODS.map((method) => (
                    <div
                      key={method.id}
                      className="flex items-center space-x-3 p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <RadioGroupItem value={method.id} id={method.id} />
                      <Label
                        htmlFor={method.id}
                        className="flex items-center gap-3 cursor-pointer flex-1"
                      >
                        <span className="font-medium text-foreground">
                          {method.name}
                        </span>
                        {method.recommended && (
                          <Badge className="bg-primary/20 text-primary border-primary/30">
                            Recommended
                          </Badge>
                        )}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Payment Summary */}
          <div className="space-y-4">
            {/* Payment Summary */}
            <Card className="sticky top-24 border-border">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg text-foreground">
                  Payment Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      Service charge
                    </span>
                    <span className="text-foreground">₹{itemTotal}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Taxes & fees</span>
                    <span className="text-foreground">₹{taxes}</span>
                  </div>
                </div>

                <Separator className="bg-border" />

                <div className="flex justify-between font-medium">
                  <span className="text-foreground">Subtotal</span>
                  <span className="text-foreground">₹{itemTotal + taxes}</span>
                </div>

                <Separator className="bg-border" />

                {/* Tip Section */}
                <div className="space-y-4">
                  <span className="text-sm font-medium text-foreground">
                    Add tip (optional)
                  </span>

                  <div className="grid grid-cols-3 gap-2">
                    {TIP_OPTIONS.map((tip) => (
                      <Button
                        key={tip.value}
                        variant={
                          selectedTip === tip.value && !useCustomTip
                            ? "default"
                            : "outline"
                        }
                        size="sm"
                        onClick={() => handleTipSelection(tip.value)}
                        className={cn(
                          "relative h-10",
                          selectedTip === tip.value && !useCustomTip
                            ? "bg-primary hover:bg-primary/90 text-primary-foreground"
                            : "border-border hover:bg-muted"
                        )}
                      >
                        {tip.label}
                        {tip.popular && (
                          <Badge className="absolute -top-2 -right-1 bg-accent text-accent-foreground text-xs px-1 py-0.5">
                            Popular
                          </Badge>
                        )}
                      </Button>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant={useCustomTip ? "default" : "outline"}
                      size="sm"
                      onClick={() => setUseCustomTip(!useCustomTip)}
                      className={cn(
                        "flex-1",
                        useCustomTip
                          ? "bg-primary hover:bg-primary/90 text-primary-foreground"
                          : "border-border hover:bg-muted"
                      )}
                    >
                      Custom
                    </Button>
                    {useCustomTip && (
                      <Input
                        placeholder="₹ Amount"
                        value={customTip}
                        onChange={(e) => handleCustomTipChange(e.target.value)}
                        className="flex-1 h-9 border-input focus:border-ring bg-background"
                      />
                    )}
                  </div>

                  <p className="text-xs text-muted-foreground">
                    100% of your tip goes directly to the professional
                  </p>
                </div>

                <Separator className="bg-border" />

                <div className="flex justify-between text-lg font-semibold">
                  <span className="text-foreground">Total Amount</span>
                  <span className="text-foreground">₹{totalAmount}</span>
                </div>

                <Button
                  onClick={handlePayment}
                  disabled={isProcessing}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-12 text-base font-medium"
                >
                  {isProcessing ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                      Processing Payment...
                    </div>
                  ) : (
                    `Pay ₹${totalAmount}`
                  )}
                </Button>

                <p className="text-xs text-muted-foreground text-center leading-relaxed">
                  By proceeding, you agree to our{" "}
                  <button className="text-primary hover:underline">
                    Terms & Conditions
                  </button>{" "}
                  and{" "}
                  <button className="text-primary hover:underline">
                    Privacy Policy
                  </button>
                </p>
              </CardContent>
            </Card>

            {/* Cancellation Policy */}
            <Card className="border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-base text-foreground">
                  Cancellation Policy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                  Free cancellation up to 3 hours before service time.
                  Cancellation fee applies for last-minute changes.
                </p>
                <Button
                  variant="link"
                  className="p-0 h-auto text-sm text-primary hover:text-primary/80"
                >
                  View full policy
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
