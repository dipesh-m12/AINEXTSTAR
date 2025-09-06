import React, { useState } from "react";
import { X, MapPin, Phone, MessageSquare, Calendar, Clock, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import type { Service } from "@/lib/mock-service";

interface BookingModalProps {
    service: Service;
    isOpen: boolean;
    onClose: () => void;
    onBookingSubmit: (bookingData: BookingFormData) => void;
}

export interface BookingFormData {
    address: string;
    phone: string;
    notes: string;
    date: string;
    time: string;
}

export default function BookingModal({
    service,
    isOpen,
    onClose,
    onBookingSubmit,
}: BookingModalProps) {
    const [formData, setFormData] = useState<BookingFormData>({
        address: "",
        phone: "",
        notes: "",
        date: "",
        time: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onBookingSubmit(formData);
        onClose();
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Generate time slots
    const timeSlots = [];
    for (let hour = 9; hour <= 18; hour++) {
        for (let minute = 0; minute < 60; minute += 30) {
            const timeString = `${hour.toString().padStart(2, "0")}:${minute
                .toString()
                .padStart(2, "0")}`;
            timeSlots.push(timeString);
        }
    }

    // Generate dates for next 7 days
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        dates.push(date.toISOString().split("T")[0]);
    }

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent

                className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto bg-card border-border beauty-glow scrollbar-hide">
                <DialogHeader className="border-b border-border pb-4">
                    <DialogTitle className="flex justify-between items-center text-foreground">
                        <div className="flex items-center gap-2">
                            <Sparkles className="h-5 w-5 text-primary" />
                            <span className="font-heading text-xl salon-title">
                                Book {service.name}
                            </span>
                        </div>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={onClose}
                            className="text-muted-foreground hover:text-foreground hover:bg-accent/20"
                        >

                        </Button>
                    </DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-6 mt-6">
                    {/* Service Details Card */}
                    <Card className="border-primary/20 bg-secondary/30">
                        <CardContent className="p-6">
                            <div className="flex justify-between items-start">
                                <div className="flex-1">
                                    <h3 className="font-semibold text-lg text-foreground font-heading">
                                        {service.name}
                                    </h3>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        {service.provider_name}
                                    </p>
                                    <div className="flex items-center gap-2 mt-2">
                                        <div className="flex items-center text-xs">
                                            <span className="text-yellow-500">★</span>
                                            <span className="ml-1 text-muted-foreground">
                                                {service.rating} ({service.rating_count} reviews)
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="bg-primary/10 px-3 py-2 rounded-lg border border-primary/20">
                                        <p className="font-bold text-lg text-primary">
                                            ₹{service.price.min}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            Starting price
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Date & Time Selection */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-3">
                            <Label htmlFor="date" className="flex items-center gap-2 text-foreground font-medium">
                                <Calendar className="h-4 w-4 text-primary" />
                                Date *
                            </Label>
                            <select
                                id="date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                className="w-full p-3 border border-border rounded-lg bg-input text-foreground focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                                required
                            >
                                <option value="" className="text-muted-foreground">
                                    Select date
                                </option>
                                {dates.map((date) => (
                                    <option key={date} value={date} className="text-foreground">
                                        {new Date(date).toLocaleDateString("en-IN", {
                                            weekday: "short",
                                            month: "short",
                                            day: "numeric",
                                        })}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="space-y-3">
                            <Label htmlFor="time" className="flex items-center gap-2 text-foreground font-medium">
                                <Clock className="h-4 w-4 text-primary" />
                                Time *
                            </Label>
                            <select
                                id="time"
                                name="time"
                                value={formData.time}
                                onChange={handleChange}
                                className="w-full p-3 border border-border rounded-lg bg-input text-foreground focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                                required
                            >
                                <option value="" className="text-muted-foreground">
                                    Select time
                                </option>
                                {timeSlots.map((time) => (
                                    <option key={time} value={time} className="text-foreground">
                                        {time}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Address Input */}
                    <div className="space-y-3">
                        <Label htmlFor="address" className="flex items-center gap-2 text-foreground font-medium">
                            <MapPin className="h-4 w-4 text-primary" />
                            Address *
                        </Label>
                        <Textarea
                            id="address"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="Enter your complete address for the service"
                            className="bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors text-foreground placeholder:text-muted-foreground"
                            required
                            rows={3}
                        />
                    </div>

                    {/* Phone Input */}
                    <div className="space-y-3">
                        <Label htmlFor="phone" className="flex items-center gap-2 text-foreground font-medium">
                            <Phone className="h-4 w-4 text-primary" />
                            Phone Number *
                        </Label>
                        <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+91 9876543210"
                            className="bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors text-foreground placeholder:text-muted-foreground"
                            required
                        />
                    </div>

                    {/* Notes Input */}
                    <div className="space-y-3">
                        <Label htmlFor="notes" className="flex items-center gap-2 text-foreground font-medium">
                            <MessageSquare className="h-4 w-4 text-primary" />
                            Special Instructions <span className="text-muted-foreground text-sm">(Optional)</span>
                        </Label>
                        <Textarea
                            id="notes"
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            placeholder="Any specific requirements, allergies, or instructions for the beautician..."
                            className="bg-input border-border focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors text-foreground placeholder:text-muted-foreground"
                            rows={3}
                        />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-4 border-t border-border">
                        <Button
                            type="submit"
                            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3 beauty-glow transition-all duration-300"
                        >
                            <Sparkles className="h-4 w-4 mr-2" />
                            Confirm Booking
                        </Button>

                        <p className="text-xs text-muted-foreground text-center mt-3">
                            By booking, you agree to our terms and conditions
                        </p>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
