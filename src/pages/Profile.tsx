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
    Star,
    TrendingUp,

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
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50/30">
            {/* Header with gradient */}
            <div className="bg-gradient-to-r from-white via-teal-50/50 to-white border-b border-teal-100 sticky top-0 z-40 backdrop-blur-sm">
                <div className="mx-auto max-w-7xl px-4 py-6 sm:py-8">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
                                Welcome back, {user.name.split(' ')[0]}
                            </h1>
                            <p className="text-teal-600 mt-2 text-base sm:text-lg font-medium">
                                Manage your beauty journey
                            </p>
                        </div>
                        <Button
                            size="lg"
                            className="bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
                        >
                            Book New Service
                        </Button>
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Enhanced Profile Card */}
                    <div className="lg:col-span-1 space-y-6">
                        <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
                            <CardHeader className="text-center pb-2">
                                <div className="relative">
                                    <div className="w-24 h-24 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center mx-auto shadow-lg">
                                        <User className="w-12 h-12 text-white" />
                                    </div>
                                    <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-amber-400 to-amber-500 text-white px-2 py-1 rounded-full text-xs font-semibold shadow-md">
                                        {user.membershipTier}
                                    </div>
                                </div>
                                <CardTitle className="mt-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xl font-bold">{user.name}</span>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => setIsEditingProfile(true)}
                                            className="text-teal-600 hover:text-teal-700 hover:bg-teal-50"
                                        >
                                            <Edit className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </CardTitle>
                                <p className="text-sm text-gray-500 font-medium">
                                    Member since {new Date(user.joinedDate).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
                                </p>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="space-y-4">
                                    <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-teal-50 transition-colors">
                                        <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center">
                                            <Mail className="w-4 h-4 text-teal-600" />
                                        </div>
                                        <span className="text-sm font-medium">{user.email}</span>
                                    </div>
                                    <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-teal-50 transition-colors">
                                        <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center">
                                            <Phone className="w-4 h-4 text-teal-600" />
                                        </div>
                                        <span className="text-sm font-medium">{user.phone}</span>
                                    </div>
                                    <div className="flex items-start space-x-3 p-2 rounded-lg hover:bg-teal-50 transition-colors">
                                        <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center mt-0.5">
                                            <MapPin className="w-4 h-4 text-teal-600" />
                                        </div>
                                        <span className="text-sm font-medium leading-relaxed">{user.address}</span>
                                    </div>
                                </div>

                                {/* Stats Grid */}
                                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                                    <div className="text-center p-3 bg-gradient-to-br from-teal-50 to-teal-100 rounded-lg">
                                        <div className="flex items-center justify-center mb-1">
                                            <Calendar className="w-4 h-4 text-teal-600 mr-1" />
                                        </div>
                                        <div className="text-lg font-bold text-teal-700">{user.totalBookings}</div>
                                        <div className="text-xs text-teal-600 font-medium">Total Visits</div>
                                    </div>
                                    <div className="text-center p-3 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg">
                                        <div className="flex items-center justify-center mb-1">
                                            <TrendingUp className="w-4 h-4 text-emerald-600 mr-1" />
                                        </div>
                                        <div className="text-lg font-bold text-emerald-700">₹{totalSpent.toLocaleString()}</div>
                                        <div className="text-xs text-emerald-600 font-medium">Total Spent</div>
                                    </div>
                                </div>

                                {averageRating > 0 && (
                                    <div className="p-3 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg border border-amber-200">
                                        <div className="flex items-center justify-center space-x-2">
                                            <Star className="w-5 h-5 text-amber-500 fill-current" />
                                            <span className="text-lg font-bold text-amber-700">{averageRating.toFixed(1)}</span>
                                            <span className="text-sm text-amber-600 font-medium">Average Rating</span>
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    {/* Enhanced Bookings Section */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Upcoming Bookings */}
                        <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm overflow-hidden">
                            <CardHeader className="bg-gradient-to-r from-teal-600 to-teal-700 text-white">
                                <CardTitle className="flex items-center gap-3 text-xl">
                                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                                        <Calendar className="w-5 h-5" />
                                    </div>
                                    Upcoming Appointments
                                    <Badge variant="secondary" className="bg-white/20 text-white border-white/20 ml-auto">
                                        {upcomingBookings.length}
                                    </Badge>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-6">
                                {upcomingBookings.length === 0 ? (
                                    <div className="text-center py-12">
                                        <div className="w-20 h-20 bg-gradient-to-br from-teal-100 to-teal-200 rounded-full flex items-center justify-center mx-auto mb-6">
                                            <Calendar className="w-10 h-10 text-teal-600" />
                                        </div>
                                        <h3 className="text-lg font-semibold text-gray-900 mb-2">No upcoming appointments</h3>
                                        <p className="text-gray-500 mb-6">Ready for your next beauty session?</p>
                                        <Button size="lg" className="bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white shadow-lg">
                                            Book a Service
                                        </Button>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {upcomingBookings.map((booking) => (
                                            <div key={booking.id} className="group border border-gray-100 rounded-xl p-6 hover:shadow-lg hover:border-teal-200 transition-all duration-200 bg-gradient-to-r from-white to-gray-50/50">
                                                <div className="flex justify-between items-start">
                                                    <div className="flex-1">
                                                        <div className="flex items-start justify-between mb-3">
                                                            <div>
                                                                <h4 className="font-bold text-gray-900 text-lg mb-1">{booking.service_name}</h4>
                                                                <p className="text-teal-600 font-medium">{booking.provider_name}</p>
                                                            </div>
                                                            <div className="flex items-center space-x-2">
                                                                {getStatusBadge(booking.status)}
                                                                {canModifyBooking(booking) && (
                                                                    <DropdownMenu>
                                                                        <DropdownMenuTrigger asChild>
                                                                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                                <MoreVertical className="h-4 w-4" />
                                                                            </Button>
                                                                        </DropdownMenuTrigger>
                                                                        <DropdownMenuContent align="end" className="w-48">
                                                                            <DropdownMenuItem
                                                                                onClick={() => {
                                                                                    setSelectedBooking(booking);
                                                                                    setRescheduleForm({
                                                                                        date: booking.date,
                                                                                        time: booking.time,
                                                                                    });
                                                                                    setShowRescheduleModal(true);
                                                                                }}
                                                                                className="text-teal-600"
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
                                                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                                                            <div className="flex items-center gap-2 text-gray-600">
                                                                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                                                                    <Calendar className="w-3 h-3 text-blue-600" />
                                                                </div>
                                                                <span className="font-medium">
                                                                    {new Date(booking.date).toLocaleDateString('en-IN', {
                                                                        weekday: 'short',
                                                                        month: 'short',
                                                                        day: 'numeric'
                                                                    })}
                                                                </span>
                                                            </div>
                                                            <div className="flex items-center gap-2 text-gray-600">
                                                                <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center">
                                                                    <Clock className="w-3 h-3 text-purple-600" />
                                                                </div>
                                                                <span className="font-medium">{booking.time}</span>
                                                            </div>
                                                            <div className="flex items-center gap-2">
                                                                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                                                                    <span className="text-xs font-bold text-green-600">₹</span>
                                                                </div>
                                                                <span className="font-bold text-gray-900">₹{booking.price.toLocaleString()}</span>
                                                            </div>
                                                        </div>
                                                        {booking.notes && (
                                                            <div className="mt-3 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                                                                <p className="text-xs text-amber-700 font-medium">
                                                                    <span className="font-semibold">Note:</span> {booking.notes}
                                                                </p>
                                                            </div>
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
                        <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm overflow-hidden">
                            <CardHeader className="bg-gradient-to-r from-gray-700 to-gray-800 text-white">
                                <CardTitle className="flex items-center gap-3 text-xl">
                                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                                        <CheckCircle className="w-5 h-5" />
                                    </div>
                                    Appointment History
                                    <Badge variant="secondary" className="bg-white/20 text-white border-white/20 ml-auto">
                                        {pastBookings.length}
                                    </Badge>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-6">
                                {pastBookings.length === 0 ? (
                                    <div className="text-center py-12">
                                        <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
                                            <AlertCircle className="w-10 h-10 text-gray-600" />
                                        </div>
                                        <h3 className="text-lg font-semibold text-gray-900 mb-2">No appointment history</h3>
                                        <p className="text-gray-500">Your completed appointments will appear here</p>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {pastBookings.slice(0, 5).map((booking) => (
                                            <div key={booking.id} className="border border-gray-100 rounded-xl p-6 bg-gradient-to-r from-gray-50 to-white hover:shadow-md transition-shadow">
                                                <div className="flex justify-between items-start">
                                                    <div className="flex-1">
                                                        <div className="flex items-start justify-between mb-3">
                                                            <div>
                                                                <h4 className="font-semibold text-gray-900 text-lg mb-1">{booking.service_name}</h4>
                                                                <p className="text-gray-600 font-medium">{booking.provider_name}</p>
                                                            </div>
                                                            <div className="flex items-center space-x-2">
                                                                {getStatusBadge(booking.status)}
                                                                {booking.rating && booking.status === "COMPLETED" && (
                                                                    <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-full border border-amber-200">
                                                                        <Star className="w-3 h-3 text-amber-500 fill-current" />
                                                                        <span className="text-xs font-semibold text-amber-700">{booking.rating}</span>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </div>
                                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-600">
                                                            <div className="flex items-center gap-2">
                                                                <Calendar className="w-4 h-4 text-gray-400" />
                                                                <span className="font-medium">
                                                                    {new Date(booking.date).toLocaleDateString('en-IN', {
                                                                        month: 'short',
                                                                        day: 'numeric',
                                                                        year: 'numeric'
                                                                    })}
                                                                </span>
                                                            </div>
                                                            <div className="flex items-center gap-2">
                                                                <span className="font-bold text-gray-900">₹{booking.price.toLocaleString()}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                        {pastBookings.length > 5 && (
                                            <Button variant="outline" className="w-full mt-4 border-gray-300 hover:bg-gray-50">
                                                View All History ({pastBookings.length - 5} more)
                                            </Button>
                                        )}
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