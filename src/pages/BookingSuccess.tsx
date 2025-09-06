import { useLocation } from "react-router-dom";
import { Check, MapPin, Clock, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function BookingSuccess() {
  const location = useLocation();
  const { booking, totalAmount } = location.state || {};

  if (!booking) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md w-full text-center">
          <CardContent className="p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              No Booking Found
            </h2>
            <Button onClick={() => (window.location.href = "/book-service")}>
              Book a Service
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50 flex items-center justify-center p-4">
      <Card className="max-w-md w-full border-2 border-emerald-500 bg-emerald-50/30 backdrop-blur-sm shadow-2xl">
        <CardContent className="p-8">
          {/* Success Icon with Shimmer */}
          <div className="text-center mb-6">
            <div className="mx-auto w-20 h-20 bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 rounded-full flex items-center justify-center mb-6 relative overflow-hidden">
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
              <Check
                className="h-10 w-10 text-white relative z-10"
                strokeWidth={3}
              />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Booking Confirmed!
            </h2>
            <p className="text-gray-600">
              Your service has been successfully booked.
            </p>
          </div>

          {/* Booking Details */}
          <div className="space-y-4 mb-6 bg-white/50 rounded-lg p-4 border border-emerald-200">
            <div className="flex justify-between">
              <span className="text-gray-600">Booking ID:</span>
              <span className="font-medium text-gray-900">{booking.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Service:</span>
              <span className="font-medium text-gray-900">
                {booking.service_name}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Amount Paid:</span>
              <span className="font-bold text-emerald-700 text-lg">
                ₹{totalAmount}
              </span>
            </div>
          </div>

          {/* Appointment Details */}
          <div className="border-t border-emerald-200 pt-4 space-y-4 bg-white/30 rounded-lg p-4 mb-6">
            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-gray-700">
                <div className="font-medium">
                  {new Date(booking.slot_start).toLocaleDateString("en-IN", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </div>
                <div className="text-emerald-700 font-semibold">
                  {new Date(booking.slot_start).toLocaleTimeString("en-IN", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  })}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-gray-700">{booking.address}</span>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-emerald-600 flex-shrink-0" />
              <span className="text-sm text-gray-700">{booking.phone}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 shadow-lg hover:shadow-xl transition-all duration-200"
              onClick={() => (window.location.href = "/profile")}
            >
              View Profile
            </Button>

            <Button
              variant="outline"
              className="w-full border-2 border-emerald-500 text-emerald-700 hover:bg-emerald-50 font-semibold py-3 hover:text-emerald-700"
              onClick={() => (window.location.href = "/book-service")}
            >
              Book Another Service
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-emerald-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-green-200/20 rounded-full blur-3xl"></div>
        <div className="absolute top-3/4 left-1/2 w-48 h-48 bg-purple-200/20 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
}
