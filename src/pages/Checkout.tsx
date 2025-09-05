import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  MapPin,
  Clock,
  CreditCard,
  Check,
  ArrowLeft,
  Info,
  Phone,
  MessageSquare,
  Star,
  Shield,
  Gift,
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

interface Booking {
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
  { id: "upi", name: "UPI", icon: "📱", recommended: true },
  { id: "card", name: "Credit/Debit Card", icon: "💳" },
  { id: "wallet", name: "Digital Wallet", icon: "👛" },
  { id: "netbanking", name: "Net Banking", icon: "🏦" },
];

export default function CheckoutPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const booking = location.state?.booking as Booking;
  
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [selectedTip, setSelectedTip] = useState<number>(75);
  const [customTip, setCustomTip] = useState<string>("");
  const [useCustomTip, setUseCustomTip] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<string>("upi");
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const [editFormData, setEditFormData] = useState({
    address: booking?.address || "",
    phone: booking?.phone || "",
    notes: booking?.notes || "",
  });

  if (!booking) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="p-8 text-center">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              No Booking Found
            </h2>
            <Button 
              onClick={() => navigate("/book-service")}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Book a Service
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Calculate totals
  const itemTotal = booking?.price || 0;
  const taxes = Math.round(itemTotal * 0.06); // 6% tax
  const tipAmount = useCustomTip ? (parseInt(customTip) || 0) : selectedTip;
  const totalAmount = itemTotal + taxes + tipAmount;

  const handleEditField = (field: string, value: string) => {
    setEditFormData(prev => ({ ...prev, [field]: value }));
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
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsProcessing(false);
    setShowSuccess(true);
    
    // Navigate to success page after a delay
    setTimeout(() => {
      navigate("/booking-success", { state: { booking, totalAmount } });
    }, 1500);
  };

  const formatBookingDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatSlotTime = (start: string, end: string) => {
    const startTime = new Date(start);
    const endTime = new Date(end);
    
    return `${startTime.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    })} - ${endTime.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    })}`;
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="p-8 text-center">
            <div className="mx-auto w-16 h-16 bg-green-50 border border-green-200 rounded-full flex items-center justify-center mb-6">
              <Check className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">
              Payment Successful!
            </h2>
            <p className="text-gray-600 mb-6">
              Your booking has been confirmed. You'll receive a confirmation shortly.
            </p>
            <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Booking ID:</span>
                <span className="font-medium text-gray-900">{booking.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Amount Paid:</span>
                <span className="font-semibold text-gray-900">₹{totalAmount}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Clean Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="mx-auto max-w-4xl px-4 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 hover:bg-gray-100"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">Checkout</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Booking Details */}
          <div className="lg:col-span-2 space-y-4">
            {/* Service Details */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {booking.service_name}
                    </h3>
                    <p className="text-gray-600 mb-3">{booking.provider_name}</p>
                    <div className="flex items-center gap-3">
                      <Badge variant="secondary" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                        <Star className="h-3 w-3 fill-yellow-500 text-yellow-500 mr-1" />
                        4.8
                      </Badge>
                      <span className="text-sm text-gray-500">Professional</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-semibold text-gray-900">₹{booking.price}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Address Section */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      <MapPin className="h-4 w-4 text-gray-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Service Address</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">{editFormData.address}</p>
                    </div>
                  </div>
                  <Dialog open={isEditingAddress} onOpenChange={setIsEditingAddress}>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Edit Address</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 mt-4">
                        <div>
                          <Label htmlFor="address">Service Address</Label>
                          <Textarea
                            id="address"
                            value={editFormData.address}
                            onChange={(e) => handleEditField("address", e.target.value)}
                            rows={3}
                            className="mt-2"
                          />
                        </div>
                        <div className="flex gap-3">
                          <Button
                            onClick={() => setIsEditingAddress(false)}
                            className="flex-1 bg-blue-600 hover:bg-blue-700"
                          >
                            Save Changes
                          </Button>
                          <Button
                            variant="outline"
                            onClick={() => setIsEditingAddress(false)}
                            className="flex-1"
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
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      <Clock className="h-4 w-4 text-gray-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Scheduled Time</h4>
                      <p className="text-gray-600 text-sm">
                        {formatBookingDate(booking.slot_start)}
                      </p>
                      <p className="text-gray-600 text-sm">
                        {formatSlotTime(booking.slot_start, booking.slot_end)}
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Change
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardContent className="p-6">
                <h4 className="font-medium text-gray-900 mb-4">Contact Details</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-gray-500" />
                    <span className="text-gray-600">{editFormData.phone}</span>
                  </div>
                  {editFormData.notes && (
                    <div className="flex items-start gap-3">
                      <MessageSquare className="h-4 w-4 text-gray-500 mt-0.5" />
                      <span className="text-gray-600 text-sm">{editFormData.notes}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <CreditCard className="h-5 w-5" />
                  Payment Method
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
                  {PAYMENT_METHODS.map((method) => (
                    <div key={method.id} className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      <RadioGroupItem value={method.id} id={method.id} />
                      <Label htmlFor={method.id} className="flex items-center gap-3 cursor-pointer flex-1">
                        <span className="text-lg">{method.icon}</span>
                        <span className="font-medium text-gray-900">{method.name}</span>
                        {method.recommended && (
                          <Badge className="bg-blue-50 text-blue-700 border-blue-200">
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
            <Card className="sticky top-24">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg">Payment Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Service charge</span>
                    <span className="text-gray-900">₹{itemTotal}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="flex items-center gap-1 text-gray-600">
                      Taxes & fees
                      <Info className="h-3 w-3 text-gray-400" />
                    </span>
                    <span className="text-gray-900">₹{taxes}</span>
                  </div>
                </div>

                <Separator />

                <div className="flex justify-between font-medium">
                  <span>Subtotal</span>
                  <span>₹{itemTotal + taxes}</span>
                </div>

                <Separator />

                {/* Tip Section */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Gift className="h-4 w-4 text-gray-600" />
                    <span className="text-sm font-medium text-gray-900">Add tip (optional)</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {TIP_OPTIONS.map((tip) => (
                      <Button
                        key={tip.value}
                        variant={selectedTip === tip.value && !useCustomTip ? "default" : "outline"}
                        size="sm"
                        onClick={() => handleTipSelection(tip.value)}
                        className={cn(
                          "relative h-10",
                          selectedTip === tip.value && !useCustomTip && "bg-blue-600 hover:bg-blue-700"
                        )}
                      >
                        {tip.label}
                        {tip.popular && (
                          <Badge className="absolute -top-2 -right-1 bg-green-500 text-white text-xs px-1 py-0.5">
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
                        useCustomTip && "bg-blue-600 hover:bg-blue-700"
                      )}
                    >
                      Custom
                    </Button>
                    {useCustomTip && (
                      <Input
                        placeholder="₹ Amount"
                        value={customTip}
                        onChange={(e) => handleCustomTipChange(e.target.value)}
                        className="flex-1 h-9"
                      />
                    )}
                  </div>

                  <p className="text-xs text-gray-500">
                    100% of your tip goes directly to the professional
                  </p>
                </div>

                <Separator />

                <div className="flex justify-between text-lg font-semibold">
                  <span>Total Amount</span>
                  <span>₹{totalAmount}</span>
                </div>

                <Button
                  onClick={handlePayment}
                  disabled={isProcessing}
                  className="w-full bg-blue-600 hover:bg-blue-700 h-12 text-base font-medium"
                >
                  {isProcessing ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Processing Payment...
                    </div>
                  ) : (
                    `Pay ₹${totalAmount}`
                  )}
                </Button>

                <p className="text-xs text-gray-500 text-center leading-relaxed">
                  By proceeding, you agree to our{" "}
                  <button className="text-blue-600 hover:underline">Terms & Conditions</button> and{" "}
                  <button className="text-blue-600 hover:underline">Privacy Policy</button>
                </p>
              </CardContent>
            </Card>

            {/* Cancellation Policy */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Shield className="h-4 w-4 text-gray-600" />
                  Cancellation Policy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-3 leading-relaxed">
                  Free cancellation up to 3 hours before service time. 
                  Cancellation fee applies for last-minute changes.
                </p>
                <Button variant="link" className="p-0 h-auto text-sm text-blue-600 hover:text-blue-700">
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
