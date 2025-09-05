import React, { useState } from "react";
import { X, MapPin, Phone, MessageSquare } from "lucide-react";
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
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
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
            <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="flex justify-between items-center">
                        <span>Book {service.name}</span>
                        <Button variant="ghost" size="icon" onClick={onClose}>
                            <X className="h-4 w-4" />
                        </Button>
                    </DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-6 mt-4">
                    <Card>
                        <CardContent className="p-4">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-semibold">{service.name}</h3>
                                    <p className="text-sm text-gray-600">{service.provider_name}</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold">₹{service.price.min}</p>
                                    <p className="text-xs text-gray-500">
                                        {service.rating} ★ ({service.rating_count} reviews)
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="date">Date *</Label>
                            <select
                                id="date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                className="w-full p-2 border rounded-md"
                                required
                            >
                                <option value="">Select date</option>
                                {dates.map((date) => (
                                    <option key={date} value={date}>
                                        {new Date(date).toLocaleDateString("en-IN", {
                                            weekday: "short",
                                            month: "short",
                                            day: "numeric",
                                        })}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="time">Time *</Label>
                            <select
                                id="time"
                                name="time"
                                value={formData.time}
                                onChange={handleChange}
                                className="w-full p-2 border rounded-md"
                                required
                            >
                                <option value="">Select time</option>
                                {timeSlots.map((time) => (
                                    <option key={time} value={time}>
                                        {time}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="address" className="flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            Address *
                        </Label>
                        <Textarea
                            id="address"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="Enter your complete address"
                            required
                            rows={3}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="phone" className="flex items-center gap-2">
                            <Phone className="h-4 w-4" />
                            Phone Number *
                        </Label>
                        <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+91 9876543210"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="notes" className="flex items-center gap-2">
                            <MessageSquare className="h-4 w-4" />
                            Special Instructions (Optional)
                        </Label>
                        <Textarea
                            id="notes"
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            placeholder="Any specific requirements or instructions..."
                            rows={2}
                        />
                    </div>

                    <Button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700">
                        Confirm Booking
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}