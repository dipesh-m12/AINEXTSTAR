import React, { useState } from "react";
import {
    User,
    Calendar,
    MapPin,
    Phone,
    Mail,
    Edit,
    Clock,
    X,
    CheckCircle,
    AlertCircle,
    MoreVertical,
    Trash2,
    RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useNavigate } from "react-router-dom";

// Mock user data
const mockUser = {
    id: "user_001",
    name: "Priya Sharma",
    email: "priya.sharma@email.com",
    phone: "+91 9876543210",
    address: "123, Brigade Road, Bangalore, Karnataka 560001",
    joinedDate: "2023-01-15",
    totalBookings: 12,
    profileImage: null,
};

// Mock bookings data
const mockBookings = [
    {
        id: "booking_001",
        service_name: "Women's Haircut & Blowdry",
        provider_name: "Glamour Studio",
        price: 899,
        date: "2025-09-08",
        time: "14:00",
        status: "CONFIRMED" as const,
        address: "123, Brigade Road, Bangalore",
        phone: "+91 9876543210",
        notes: "Please use organic products",
        created_at: "2025-09-01",
    },
    {
        id: "booking_002",
        service_name: "Facial - Deep Cleansing",
        provider_name: "Glow Beauty Clinic",
        price: 1299,
        date: "2025-09-06",
        time: "11:30",
        status: "COMPLETED" as const,
        address: "123, Brigade Road, Bangalore",
        phone: "+91 9876543210",
        notes: "",
        created_at: "2025-08-30",
    },
    {
        id: "booking_003",
        service_name: "Manicure & Pedicure",
        provider_name: "Nail Art Studio",
        price: 699,
        date: "2025-09-10",
        time: "16:00",
        status: "PENDING" as const,
        address: "123, Brigade Road, Bangalore",
        phone: "+91 9876543210",
        notes: "French manicure preferred",
        created_at: "2025-09-02",
    },
    {
        id: "booking_004",
        service_name: "Hair Color & Highlights",
        provider_name: "Color Studio",
        price: 2499,
        date: "2025-08-25",
        time: "10:00",
        status: "CANCELLED" as const,
        address: "123, Brigade Road, Bangalore",
        phone: "+91 9876543210",
        notes: "Balayage technique",
        created_at: "2025-08-20",
    },
    {
        id: "booking_005",
        service_name: "Bridal Makeup Package",
        provider_name: "Bridal Beauty Studio",
        price: 6999,
        date: "2025-08-15",
        time: "09:00",
        status: "COMPLETED" as const,
        address: "123, Brigade Road, Bangalore",
        phone: "+91 9876543210",
        notes: "Traditional look with heavy jewelry",
        created_at: "2025-08-01",
    },
];

type BookingStatus = "PENDING" | "CONFIRMED" | "COMPLETED" | "CANCELLED";

interface Booking {
    id: string;
    service_name: string;
    provider_name: string;
    price: number;
    date: string;
    time: string;
    status: BookingStatus;
    address: string;
    phone: string;
    notes: string;
    created_at: string;
}

export default function ProfilePage() {
    const navigate = useNavigate();
    const [user, setUser] = useState(mockUser);
    const [bookings, setBookings] = useState<Booking[]>(mockBookings);
    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [editForm, setEditForm] = useState({
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address,
    });
    const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
    const [showCancelDialog, setShowCancelDialog] = useState(false);
    const [showRescheduleModal, setShowRescheduleModal] = useState(false);
    const [rescheduleForm, setRescheduleForm] = useState({
        date: "",
        time: "",
    });

    const handleProfileSave = () => {
        setUser({ ...user, ...editForm });
        setIsEditingProfile(false);
    };

    const handleCancelBooking = (bookingId: string) => {
        setBookings(prev =>
            prev.map(booking =>
                booking.id === bookingId
                    ? { ...booking, status: "CANCELLED" as const }
                    : booking
            )
        );
        setShowCancelDialog(false);
        setSelectedBooking(null);
    };

    const handleRescheduleBooking = (bookingId: string) => {
        if (rescheduleForm.date && rescheduleForm.time) {
            setBookings(prev =>
                prev.map(booking =>
                    booking.id === bookingId
                        ? {
                            ...booking,
                            date: rescheduleForm.date,
                            time: rescheduleForm.time,
                            status: "CONFIRMED" as const,
                        }
                        : booking
                )
            );
            setShowRescheduleModal(false);
            setSelectedBooking(null);
            setRescheduleForm({ date: "", time: "" });
        }
    };

    const getStatusBadge = (status: BookingStatus) => {
        const statusConfig = {
            PENDING: { variant: "secondary" as const, color: "bg-yellow-50 text-yellow-700 border-yellow-200", icon: Clock },
            CONFIRMED: { variant: "secondary" as const, color: "bg-teal-50 text-teal-700 border-teal-200", icon: CheckCircle },
            COMPLETED: { variant: "secondary" as const, color: "bg-green-50 text-green-700 border-green-200", icon: CheckCircle },
            CANCELLED: { variant: "secondary" as const, color: "bg-red-50 text-red-700 border-red-200", icon: X },
        };

        const config = statusConfig[status];
        const Icon = config.icon;

        return (
            <Badge variant={config.variant} className={config.color}>
                <Icon className="w-3 h-3 mr-1" />
                {status}
            </Badge>
        );
    };

    const canModifyBooking = (booking: Booking) => {
        const bookingDate = new Date(`${booking.date}T${booking.time}`);
        const now = new Date();
        const timeDiff = bookingDate.getTime() - now.getTime();
        const hoursDiff = timeDiff / (1000 * 3600);

        return booking.status === "CONFIRMED" || booking.status === "PENDING" && hoursDiff > 2;
    };

    const upcomingBookings = bookings.filter(b => {
        const bookingDate = new Date(`${b.date}T${b.time}`);
        const now = new Date();
        return bookingDate > now && (b.status === "CONFIRMED" || b.status === "PENDING");
    });

    const pastBookings = bookings.filter(b => {
        const bookingDate = new Date(`${b.date}T${b.time}`);
        const now = new Date();
        return bookingDate <= now || b.status === "COMPLETED" || b.status === "CANCELLED";
    });

    // Generate time slots for rescheduling
    const timeSlots = [];
    for (let hour = 9; hour <= 18; hour++) {
        for (let minute = 0; minute < 60; minute += 30) {
            const timeString = `${hour.toString().padStart(2, "0")}:${minute
                .toString()
                .padStart(2, "0")}`;
            timeSlots.push(timeString);
        }
    }

    // Generate dates for next 14 days
    const availableDates = [];
    const today = new Date();
    for (let i = 1; i <= 14; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        availableDates.push(date.toISOString().split("T")[0]);
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
                <div className="mx-auto max-w-7xl px-4 py-4 sm:py-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900">
                                My Profile
                            </h1>
                            <p className="text-gray-600 mt-1 text-sm sm:text-base">
                                Manage your account and bookings
                            </p>
                        </div>
                        <Button
                            variant="outline"
                            onClick={() => navigate("/book-service")}
                            className="border-gray-300 hover:bg-gray-50"
                        >
                            Book Service
                        </Button>
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-4 py-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Profile Information */}
                    <div className="lg:col-span-1">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center justify-between">
                                    <span>Profile Information</span>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => setIsEditingProfile(true)}
                                        className="text-teal-600 hover:text-teal-700"
                                    >
                                        <Edit className="w-4 h-4 mr-1" />
                                        Edit
                                    </Button>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center space-x-4 mb-6">
                                    <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center">
                                        <User className="w-8 h-8 text-teal-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg">{user.name}</h3>
                                        <p className="text-sm text-gray-500">
                                            Member since {new Date(user.joinedDate).toLocaleDateString('en-IN')}
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex items-center space-x-3">
                                        <Mail className="w-4 h-4 text-gray-400" />
                                        <span className="text-sm">{user.email}</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <Phone className="w-4 h-4 text-gray-400" />
                                        <span className="text-sm">{user.phone}</span>
                                    </div>
                                    <div className="flex items-start space-x-3">
                                        <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                                        <span className="text-sm">{user.address}</span>
                                    </div>
                                </div>

                                <div className="pt-4 border-t">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-500">Total Bookings</span>
                                        <span className="font-semibold">{user.totalBookings}</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Bookings Section */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Upcoming Bookings */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Calendar className="w-5 h-5 text-teal-600" />
                                    Upcoming Appointments ({upcomingBookings.length})
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                {upcomingBookings.length === 0 ? (
                                    <div className="text-center py-8">
                                        <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                                        <p className="text-gray-500">No upcoming appointments</p>
                                        <Button
                                            className="mt-4 bg-teal-600 hover:bg-teal-700"
                                            onClick={() => navigate("/book-service")}
                                        >
                                            Book a Service
                                        </Button>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {upcomingBookings.map((booking) => (
                                            <div key={booking.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
                                                <div className="flex justify-between items-start">
                                                    <div className="flex-1">
                                                        <div className="flex items-center justify-between mb-2">
                                                            <h4 className="font-semibold text-gray-900">{booking.service_name}</h4>
                                                            <div className="flex items-center space-x-2">
                                                                {getStatusBadge(booking.status)}
                                                                {canModifyBooking(booking) && (
                                                                    <DropdownMenu>
                                                                        <DropdownMenuTrigger asChild>
                                                                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                                                                <MoreVertical className="h-4 w-4" />
                                                                            </Button>
                                                                        </DropdownMenuTrigger>
                                                                        <DropdownMenuContent align="end">
                                                                            <DropdownMenuItem
                                                                                onClick={() => {
                                                                                    setSelectedBooking(booking);
                                                                                    setRescheduleForm({
                                                                                        date: booking.date,
                                                                                        time: booking.time,
                                                                                    });
                                                                                    setShowRescheduleModal(true);
                                                                                }}
                                                                            >
                                                                                <RotateCcw className="h-4 w-4 mr-2" />
                                                                                Reschedule
                                                                            </DropdownMenuItem>
                                                                            <DropdownMenuItem
                                                                                onClick={() => {
                                                                                    setSelectedBooking(booking);
                                                                                    setShowCancelDialog(true);
                                                                                }}
                                                                                className="text-red-600"
                                                                            >
                                                                                <Trash2 className="h-4 w-4 mr-2" />
                                                                                Cancel
                                                                            </DropdownMenuItem>
                                                                        </DropdownMenuContent>
                                                                    </DropdownMenu>
                                                                )}
                                                            </div>
                                                        </div>
                                                        <p className="text-sm text-gray-600 mb-2">{booking.provider_name}</p>
                                                        <div className="flex items-center gap-4 text-sm text-gray-500">
                                                            <span className="flex items-center gap-1">
                                                                <Calendar className="w-4 h-4" />
                                                                {new Date(booking.date).toLocaleDateString('en-IN', {
                                                                    weekday: 'short',
                                                                    month: 'short',
                                                                    day: 'numeric'
                                                                })}
                                                            </span>
                                                            <span className="flex items-center gap-1">
                                                                <Clock className="w-4 h-4" />
                                                                {booking.time}
                                                            </span>
                                                            <span className="font-semibold text-gray-900">₹{booking.price}</span>
                                                        </div>
                                                        {booking.notes && (
                                                            <p className="text-xs text-gray-500 mt-2 italic">Note: {booking.notes}</p>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* Past Bookings */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <CheckCircle className="w-5 h-5 text-gray-500" />
                                    Past Appointments ({pastBookings.length})
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                {pastBookings.length === 0 ? (
                                    <div className="text-center py-8">
                                        <AlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                                        <p className="text-gray-500">No past appointments</p>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {pastBookings.slice(0, 5).map((booking) => (
                                            <div key={booking.id} className="border border-gray-100 rounded-lg p-4 bg-gray-50/50">
                                                <div className="flex justify-between items-start">
                                                    <div className="flex-1">
                                                        <div className="flex items-center justify-between mb-2">
                                                            <h4 className="font-medium text-gray-900">{booking.service_name}</h4>
                                                            {getStatusBadge(booking.status)}
                                                        </div>
                                                        <p className="text-sm text-gray-600 mb-2">{booking.provider_name}</p>
                                                        <div className="flex items-center gap-4 text-sm text-gray-500">
                                                            <span className="flex items-center gap-1">
                                                                <Calendar className="w-4 h-4" />
                                                                {new Date(booking.date).toLocaleDateString('en-IN', {
                                                                    month: 'short',
                                                                    day: 'numeric',
                                                                    year: 'numeric'
                                                                })}
                                                            </span>
                                                            <span className="font-semibold">₹{booking.price}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>

            {/* Edit Profile Modal */}
            <Dialog open={isEditingProfile} onOpenChange={setIsEditingProfile}>
                <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                        <DialogTitle>Edit Profile</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 mt-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Full Name</Label>
                            <Input
                                id="name"
                                value={editForm.name}
                                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                value={editForm.email}
                                onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="phone">Phone</Label>
                            <Input
                                id="phone"
                                value={editForm.phone}
                                onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="address">Address</Label>
                            <Textarea
                                id="address"
                                value={editForm.address}
                                onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                                rows={3}
                            />
                        </div>
                        <div className="flex gap-3 pt-4">
                            <Button onClick={handleProfileSave} className="bg-teal-600 hover:bg-teal-700 flex-1">
                                Save Changes
                            </Button>
                            <Button variant="outline" onClick={() => setIsEditingProfile(false)} className="flex-1">
                                Cancel
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>

            {/* Reschedule Modal */}
            <Dialog open={showRescheduleModal} onOpenChange={setShowRescheduleModal}>
                <DialogContent className="sm:max-w-[400px]">
                    <DialogHeader>
                        <DialogTitle>Reschedule Appointment</DialogTitle>
                    </DialogHeader>
                    {selectedBooking && (
                        <div className="space-y-4 mt-4">
                            <div className="p-3 bg-gray-50 rounded-lg">
                                <p className="font-medium">{selectedBooking.service_name}</p>
                                <p className="text-sm text-gray-600">{selectedBooking.provider_name}</p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="reschedule-date">New Date</Label>
                                    <select
                                        id="reschedule-date"
                                        value={rescheduleForm.date}
                                        onChange={(e) => setRescheduleForm({ ...rescheduleForm, date: e.target.value })}
                                        className="w-full p-2 border rounded-md"
                                    >
                                        <option value="">Select date</option>
                                        {availableDates.map((date) => (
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
                                    <Label htmlFor="reschedule-time">New Time</Label>
                                    <select
                                        id="reschedule-time"
                                        value={rescheduleForm.time}
                                        onChange={(e) => setRescheduleForm({ ...rescheduleForm, time: e.target.value })}
                                        className="w-full p-2 border rounded-md"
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
                            <div className="flex gap-3 pt-4">
                                <Button
                                    onClick={() => selectedBooking && handleRescheduleBooking(selectedBooking.id)}
                                    disabled={!rescheduleForm.date || !rescheduleForm.time}
                                    className="bg-teal-600 hover:bg-teal-700 flex-1"
                                >
                                    Confirm Reschedule
                                </Button>
                                <Button
                                    variant="outline"
                                    onClick={() => setShowRescheduleModal(false)}
                                    className="flex-1"
                                >
                                    Cancel
                                </Button>
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>

            {/* Cancel Confirmation Dialog */}
            <AlertDialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Cancel Appointment?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Are you sure you want to cancel this appointment? This action cannot be undone.
                            {selectedBooking && (
                                <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                                    <p className="font-medium">{selectedBooking.service_name}</p>
                                    <p className="text-sm text-gray-600">
                                        {new Date(selectedBooking.date).toLocaleDateString('en-IN')} at {selectedBooking.time}
                                    </p>
                                </div>
                            )}
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Keep Appointment</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={() => selectedBooking && handleCancelBooking(selectedBooking.id)}
                            className="bg-red-600 hover:bg-red-700"
                        >
                            Yes, Cancel Appointment
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}