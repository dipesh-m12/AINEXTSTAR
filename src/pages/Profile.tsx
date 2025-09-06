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
    Sparkles,
    Star,
    Award,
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

// Mock bookings data with enhanced data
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
        rating: 4.8,
        category: "Hair Care"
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
        rating: 4.9,
        category: "Skincare"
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
        rating: 4.6,
        category: "Nail Care"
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
        rating: 4.7,
        category: "Hair Care"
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
        rating: 5.0,
        category: "Makeup"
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
    rating?: number;
    category?: string;
}

export default function ProfilePage() {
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
            PENDING: {
                variant: "outline" as const,
                className: "bg-yellow-50 text-yellow-700 border-yellow-300 hover:bg-yellow-100 dark:bg-yellow-950/20 dark:text-yellow-400 dark:border-yellow-800",
                icon: Clock
            },
            CONFIRMED: {
                variant: "outline" as const,
                className: "bg-primary/10 text-primary border-primary/30 hover:bg-primary/20",
                icon: CheckCircle
            },
            COMPLETED: {
                variant: "outline" as const,
                className: "bg-green-50 text-green-700 border-green-300 hover:bg-green-100 dark:bg-green-950/20 dark:text-green-400 dark:border-green-800",
                icon: CheckCircle
            },
            CANCELLED: {
                variant: "outline" as const,
                className: "bg-destructive/10 text-destructive border-destructive/30 hover:bg-destructive/20",
                icon: X
            },
        };

        const config = statusConfig[status];
        const Icon = config.icon;

        return (
            <Badge variant={config.variant} className={config.className}>
                <Icon className="w-3 h-3 mr-1" />
                {status}
            </Badge>
        );
    };

    const getCategoryBadge = (category: string) => {
        const categoryColors = {
            "Hair Care": "bg-purple-100 text-purple-800 border-purple-300 dark:bg-purple-950/30 dark:text-purple-300 dark:border-purple-700",
            "Skincare": "bg-pink-100 text-pink-800 border-pink-300 dark:bg-pink-950/30 dark:text-pink-300 dark:border-pink-700",
            "Nail Care": "bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950/30 dark:text-rose-300 dark:border-rose-700",
            "Makeup": "bg-violet-100 text-violet-800 border-violet-300 dark:bg-violet-950/30 dark:text-violet-300 dark:border-violet-700",
        };

        return (
            <Badge variant="outline" className={`${categoryColors[category as keyof typeof categoryColors] || "bg-muted text-muted-foreground border-border"} font-medium`}>
                {category}
            </Badge>
        );
    };

    const canModifyBooking = (booking: Booking) => {
        const bookingDate = new Date(`${booking.date}T${booking.time}`);
        const now = new Date();
        const timeDiff = bookingDate.getTime() - now.getTime();
        const hoursDiff = timeDiff / (1000 * 3600);

        return (booking.status === "CONFIRMED" || booking.status === "PENDING") && hoursDiff > 2;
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
        <div className="min-h-screen salon-gradient-bg">
            {/* Header */}
            <div className="bg-card/90 backdrop-blur-md border-b border-border/50 sticky top-0 z-40 shadow-lg">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="py-4 sm:py-6 lg:py-8">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <div className="text-center sm:text-left">
                                <h1 className="salon-title text-2xl sm:text-3xl lg:text-4xl font-bold mb-1 sm:mb-2">
                                    My Profile
                                </h1>
                                <p className="text-muted-foreground text-sm sm:text-base lg:text-lg salon-accent">
                                    Manage your beauty journey
                                </p>
                            </div>
                            <Button
                                onClick={() => {/* navigate("/book-service") */ }}
                                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-xl hover:shadow-2xl transition-all duration-300 px-4 sm:px-6 lg:px-8 py-2 sm:py-3 text-sm sm:text-base font-medium w-full sm:w-auto"
                            >
                                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                                Book Service
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
                    {/* Profile Information */}
                    <div className="xl:col-span-1">
                        <Card className="border-border/50 bg-card/95 backdrop-blur-sm">
                            <CardHeader className="pb-4 sm:pb-6 bg-gradient-to-br from-primary/10 to-secondary/20 rounded-t-lg border-b border-border/30">
                                <CardTitle className="flex items-center justify-between">
                                    <span className="text-card-foreground font-heading text-lg sm:text-xl">Profile Information</span>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => setIsEditingProfile(true)}
                                        className="text-primary hover:text-primary/80 hover:bg-primary/10 rounded-full"
                                    >
                                        <Edit className="w-4 h-4 mr-2" />
                                        <span className="hidden sm:inline">Edit</span>
                                    </Button>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6 sm:space-y-8 p-4 sm:p-6 lg:p-8">
                                <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-6 sm:mb-8">
                                    <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-xl">
                                        <User className="w-10 h-10 sm:w-12 sm:h-12 text-primary-foreground" />
                                    </div>
                                    <div className="text-center sm:text-left">
                                        <h3 className="font-heading font-bold text-xl sm:text-2xl text-card-foreground mb-1">{user.name}</h3>
                                        <p className="text-xs sm:text-sm text-muted-foreground flex items-center justify-center sm:justify-start gap-2 mt-2">
                                            <Award className="w-4 h-4 text-primary" />
                                            Member since {new Date(user.joinedDate).toLocaleDateString('en-IN')}
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-4 sm:space-y-5">
                                    <div className="flex items-center space-x-3 sm:space-x-4 p-3 sm:p-4 rounded-xl bg-gradient-to-r from-primary/5 to-secondary/10 hover:from-primary/10 hover:to-secondary/15 transition-all duration-200 border border-primary/20">
                                        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary/20 rounded-full flex items-center justify-center">
                                            <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                                        </div>
                                        <span className="text-xs sm:text-sm text-card-foreground font-medium break-all">{user.email}</span>
                                    </div>
                                    <div className="flex items-center space-x-3 sm:space-x-4 p-3 sm:p-4 rounded-xl bg-gradient-to-r from-secondary/5 to-primary/10 hover:from-secondary/10 hover:to-primary/15 transition-all duration-200 border border-secondary/20">
                                        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-secondary/30 rounded-full flex items-center justify-center">
                                            <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-secondary-foreground" />
                                        </div>
                                        <span className="text-xs sm:text-sm text-card-foreground font-medium">{user.phone}</span>
                                    </div>
                                    <div className="flex items-start space-x-3 sm:space-x-4 p-3 sm:p-4 rounded-xl bg-gradient-to-r from-muted/30 to-secondary/10 hover:from-muted/40 hover:to-secondary/15 transition-all duration-200 border border-muted/30">
                                        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-muted/50 rounded-full flex items-center justify-center mt-1">
                                            <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
                                        </div>
                                        <span className="text-xs sm:text-sm text-card-foreground font-medium leading-relaxed">{user.address}</span>
                                    </div>
                                </div>

                                <div className="pt-6 sm:pt-8 border-t border-border/30">
                                    <div className="grid grid-cols-2 gap-4 sm:gap-6">
                                        <div className="text-center p-4 sm:p-6 bg-gradient-to-br from-primary/15 to-primary/10 rounded-xl border border-primary/30">
                                            <div className="text-2xl sm:text-3xl font-heading font-bold text-primary mb-1">{user.totalBookings}</div>
                                            <div className="text-xs text-primary/70 font-medium uppercase tracking-wide">Total Services</div>
                                        </div>
                                        <div className="text-center p-4 sm:p-6 bg-gradient-to-br from-secondary/15 to-secondary/10 rounded-xl border border-secondary/30">
                                            <div className="text-2xl sm:text-3xl font-heading font-bold text-secondary-foreground mb-1">{upcomingBookings.length}</div>
                                            <div className="text-xs text-secondary-foreground/70 font-medium uppercase tracking-wide">Upcoming</div>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Bookings Section */}
                    <div className="xl:col-span-2 space-y-6 sm:space-y-8 lg:space-y-10">
                        {/* Upcoming Bookings */}
                        <Card className="border-border/50 bg-card/95 backdrop-blur-sm">
                            <CardHeader className="bg-gradient-to-br from-primary/15 to-secondary/10 rounded-t-lg border-b border-border/30 p-4 sm:p-6 lg:p-8">
                                <CardTitle className="flex items-center gap-3 sm:gap-4">
                                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg">
                                        <Calendar className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-primary-foreground" />
                                    </div>
                                    <div>
                                        <div className="text-card-foreground font-heading text-lg sm:text-xl lg:text-2xl font-bold">Upcoming Appointments</div>
                                        <div className="text-sm sm:text-base text-muted-foreground font-normal">{upcomingBookings.length} scheduled sessions</div>
                                    </div>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-4 sm:p-6 lg:p-8">
                                {upcomingBookings.length === 0 ? (
                                    <div className="text-center py-12 sm:py-16">
                                        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-muted/50 to-muted/30 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                                            <Calendar className="w-8 h-8 sm:w-10 sm:h-10 text-muted-foreground" />
                                        </div>
                                        <p className="text-muted-foreground text-lg sm:text-xl mb-2 sm:mb-3 font-heading">No upcoming appointments</p>
                                        <p className="text-muted-foreground/60 text-sm sm:text-base mb-6 sm:mb-8 salon-accent">Time for your next beauty session</p>
                                        <Button
                                            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-xl hover:shadow-2xl transition-all duration-300 px-6 sm:px-8 py-2 sm:py-3 text-sm sm:text-base font-medium"
                                            onClick={() => {/* navigate("/book-service") */ }}
                                        >
                                            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                                            Book a Service
                                        </Button>
                                    </div>
                                ) : (
                                    <div className="space-y-4 sm:space-y-6">
                                        {upcomingBookings.map((booking) => (
                                            <div key={booking.id} className="group border border-border/50 rounded-2xl p-4 sm:p-6 lg:p-8 hover:shadow-xl hover:border-primary/40 transition-all duration-300 bg-gradient-to-br from-card/80 to-card/60 backdrop-blur-sm">
                                                <div className="flex justify-between items-start">
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-3 sm:mb-4 gap-3 sm:gap-4">
                                                            <div className="min-w-0 flex-1">
                                                                <h4 className="font-heading font-bold text-lg sm:text-xl text-card-foreground mb-1 sm:mb-2 truncate">{booking.service_name}</h4>
                                                                <p className="text-muted-foreground font-medium text-sm sm:text-base">{booking.provider_name}</p>
                                                            </div>
                                                            <div className="flex items-center justify-between sm:justify-end space-x-2 sm:space-x-4 flex-wrap gap-2">
                                                                {booking.category && getCategoryBadge(booking.category)}
                                                                {getStatusBadge(booking.status)}
                                                                {canModifyBooking(booking) && (
                                                                    <DropdownMenu>
                                                                        <DropdownMenuTrigger asChild>
                                                                            <Button variant="ghost" size="sm" className="h-8 w-8 sm:h-10 sm:w-10 p-0 hover:bg-muted/50 rounded-full">
                                                                                <MoreVertical className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />
                                                                            </Button>
                                                                        </DropdownMenuTrigger>
                                                                        <DropdownMenuContent align="end" className="w-48 bg-card border-border shadow-xl">
                                                                            <DropdownMenuItem
                                                                                onClick={() => {
                                                                                    setSelectedBooking(booking);
                                                                                    setRescheduleForm({
                                                                                        date: booking.date,
                                                                                        time: booking.time,
                                                                                    });
                                                                                    setShowRescheduleModal(true);
                                                                                }}
                                                                                className="text-secondary-foreground hover:bg-secondary/20 py-3"
                                                                            >
                                                                                <RotateCcw className="h-4 w-4 mr-3" />
                                                                                Reschedule
                                                                            </DropdownMenuItem>
                                                                            <DropdownMenuItem
                                                                                onClick={() => {
                                                                                    setSelectedBooking(booking);
                                                                                    setShowCancelDialog(true);
                                                                                }}
                                                                                className="text-destructive hover:bg-destructive/10 py-3"
                                                                            >
                                                                                <Trash2 className="h-4 w-4 mr-3" />
                                                                                Cancel
                                                                            </DropdownMenuItem>
                                                                        </DropdownMenuContent>
                                                                    </DropdownMenu>
                                                                )}
                                                            </div>
                                                        </div>

                                                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-8 text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">
                                                            <span className="flex items-center gap-2 sm:gap-3 bg-muted/30 px-3 sm:px-4 py-2 rounded-lg">
                                                                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                                                                <span className="whitespace-nowrap">
                                                                    {new Date(booking.date).toLocaleDateString('en-IN', {
                                                                        weekday: 'short',
                                                                        month: 'short',
                                                                        day: 'numeric'
                                                                    })}
                                                                </span>
                                                            </span>
                                                            <span className="flex items-center gap-2 sm:gap-3 bg-muted/30 px-3 sm:px-4 py-2 rounded-lg">
                                                                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-secondary-foreground" />
                                                                {booking.time}
                                                            </span>
                                                            <span className="font-heading font-bold text-base sm:text-xl text-primary">₹{booking.price.toLocaleString()}</span>
                                                        </div>

                                                        {booking.rating && (
                                                            <div className="flex items-center gap-2 mb-3">
                                                                <Star className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 fill-current" />
                                                                <span className="text-xs sm:text-sm font-medium text-card-foreground">{booking.rating}</span>
                                                                <span className="text-xs text-muted-foreground">rating</span>
                                                            </div>
                                                        )}

                                                        {booking.notes && (
                                                            <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl border-l-4 border-primary">
                                                                <p className="text-xs sm:text-sm text-card-foreground italic font-medium">Note: {booking.notes}</p>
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
                        <Card className="border-border/50 bg-card/95 backdrop-blur-sm">
                            <CardHeader className="bg-gradient-to-br from-muted/20 to-secondary/10 rounded-t-lg border-b border-border/30 p-4 sm:p-6 lg:p-8">
                                <CardTitle className="flex items-center gap-3 sm:gap-4">
                                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-muted-foreground rounded-xl flex items-center justify-center shadow-lg">
                                        <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-background" />
                                    </div>
                                    <div>
                                        <div className="text-card-foreground font-heading text-lg sm:text-xl lg:text-2xl font-bold">Past Appointments</div>
                                        <div className="text-sm sm:text-base text-muted-foreground font-normal">{pastBookings.length} completed sessions</div>
                                    </div>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-4 sm:p-6 lg:p-8">
                                {pastBookings.length === 0 ? (
                                    <div className="text-center py-12 sm:py-16">
                                        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-muted/50 to-muted/30 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                                            <AlertCircle className="w-8 h-8 sm:w-10 sm:h-10 text-muted-foreground" />
                                        </div>
                                        <p className="text-muted-foreground text-lg sm:text-xl font-heading">No past appointments</p>
                                    </div>
                                ) : (
                                    <div className="space-y-4 sm:space-y-5">
                                        {pastBookings.slice(0, 5).map((booking) => (
                                            <div key={booking.id} className="border border-border/40 rounded-xl p-4 sm:p-6 bg-gradient-to-br from-muted/10 to-muted/5 hover:shadow-lg transition-all duration-300">
                                                <div className="flex justify-between items-start">
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 sm:mb-3 gap-2 sm:gap-3">
                                                            <div className="min-w-0 flex-1">
                                                                <h4 className="font-heading font-semibold text-base sm:text-lg text-card-foreground mb-1 truncate">{booking.service_name}</h4>
                                                                <p className="text-xs sm:text-sm text-muted-foreground">{booking.provider_name}</p>
                                                            </div>
                                                            <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-3 flex-wrap">
                                                                {booking.category && getCategoryBadge(booking.category)}
                                                                {getStatusBadge(booking.status)}
                                                            </div>
                                                        </div>

                                                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-6 text-xs sm:text-sm text-muted-foreground">
                                                            <span className="flex items-center gap-2">
                                                                <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                                                                {new Date(booking.date).toLocaleDateString('en-IN', {
                                                                    month: 'short',
                                                                    day: 'numeric',
                                                                    year: 'numeric'
                                                                })}
                                                            </span>
                                                            <span className="font-heading font-semibold text-sm sm:text-base text-card-foreground">₹{booking.price.toLocaleString()}</span>
                                                            {booking.rating && (
                                                                <div className="flex items-center gap-1">
                                                                    <Star className="w-3 h-3 sm:w-4 sm:h-4 text-amber-400 fill-current" />
                                                                    <span className="font-medium">{booking.rating}</span>
                                                                </div>
                                                            )}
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
                <DialogContent className="sm:max-w-[500px] bg-card/95 backdrop-blur-sm border-border shadow-2xl mx-4">
                    <DialogHeader className="pb-4 sm:pb-6">
                        <DialogTitle className="font-heading text-xl sm:text-2xl font-bold text-card-foreground">Edit Profile</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 sm:space-y-6 mt-4 sm:mt-6">
                        <div className="space-y-2 sm:space-y-3">
                            <Label htmlFor="name" className="text-sm font-medium text-card-foreground">Full Name</Label>
                            <Input
                                id="name"
                                value={editForm.name}
                                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                className="border-input focus:border-primary focus:ring-primary/20 bg-background/80 backdrop-blur-sm"
                            />
                        </div>
                        <div className="space-y-2 sm:space-y-3">
                            <Label htmlFor="email" className="text-sm font-medium text-card-foreground">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                value={editForm.email}
                                onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                                className="border-input focus:border-primary focus:ring-primary/20 bg-background/80 backdrop-blur-sm"
                            />
                        </div>
                        <div className="space-y-2 sm:space-y-3">
                            <Label htmlFor="phone" className="text-sm font-medium text-card-foreground">Phone</Label>
                            <Input
                                id="phone"
                                value={editForm.phone}
                                onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                                className="border-input focus:border-primary focus:ring-primary/20 bg-background/80 backdrop-blur-sm"
                            />
                        </div>
                        <div className="space-y-2 sm:space-y-3">
                            <Label htmlFor="address" className="text-sm font-medium text-card-foreground">Address</Label>
                            <Textarea
                                id="address"
                                value={editForm.address}
                                onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                                rows={3}
                                className="border-input focus:border-primary focus:ring-primary/20 bg-background/80 backdrop-blur-sm"
                            />
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4 sm:pt-6">
                            <Button
                                onClick={handleProfileSave}
                                className="bg-primary hover:bg-primary/90 text-primary-foreground flex-1"
                            >
                                Save Changes
                            </Button>
                            <Button
                                variant="outline"
                                onClick={() => setIsEditingProfile(false)}
                                className="flex-1 border-border hover:bg-muted/50"
                            >
                                Cancel
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>

            {/* Reschedule Modal */}
            <Dialog open={showRescheduleModal} onOpenChange={setShowRescheduleModal}>
                <DialogContent className="sm:max-w-[500px] bg-card/95 backdrop-blur-sm border-border shadow-2xl mx-4">
                    <DialogHeader className="pb-4 sm:pb-6">
                        <DialogTitle className="font-heading text-xl sm:text-2xl font-bold text-card-foreground">Reschedule Appointment</DialogTitle>
                    </DialogHeader>
                    {selectedBooking && (
                        <div className="space-y-4 sm:space-y-6 mt-4 sm:mt-6">
                            <div className="p-4 sm:p-6 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl border border-primary/30">
                                <p className="font-heading font-semibold text-base sm:text-lg text-card-foreground truncate">{selectedBooking.service_name}</p>
                                <p className="text-xs sm:text-sm text-muted-foreground">{selectedBooking.provider_name}</p>
                                <p className="text-sm sm:text-base text-primary font-bold mt-2">₹{selectedBooking.price.toLocaleString()}</p>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                                <div className="space-y-2 sm:space-y-3">
                                    <Label htmlFor="reschedule-date" className="text-sm font-medium text-card-foreground">New Date</Label>
                                    <select
                                        id="reschedule-date"
                                        value={rescheduleForm.date}
                                        onChange={(e) => setRescheduleForm({ ...rescheduleForm, date: e.target.value })}
                                        className="w-full p-2 sm:p-3 border border-input rounded-lg focus:border-primary focus:ring-primary/20 bg-background/80 text-foreground backdrop-blur-sm text-sm"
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
                                <div className="space-y-2 sm:space-y-3">
                                    <Label htmlFor="reschedule-time" className="text-sm font-medium text-card-foreground">New Time</Label>
                                    <select
                                        id="reschedule-time"
                                        value={rescheduleForm.time}
                                        onChange={(e) => setRescheduleForm({ ...rescheduleForm, time: e.target.value })}
                                        className="w-full p-2 sm:p-3 border border-input rounded-lg focus:border-primary focus:ring-primary/20 bg-background/80 text-foreground backdrop-blur-sm text-sm"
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
                            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4 sm:pt-6">
                                <Button
                                    onClick={() => selectedBooking && handleRescheduleBooking(selectedBooking.id)}
                                    disabled={!rescheduleForm.date || !rescheduleForm.time}
                                    className="bg-secondary hover:bg-secondary/90 text-secondary-foreground flex-1 disabled:opacity-50"
                                >
                                    Confirm Reschedule
                                </Button>
                                <Button
                                    variant="outline"
                                    onClick={() => setShowRescheduleModal(false)}
                                    className="flex-1 border-border hover:bg-muted/50"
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
                <AlertDialogContent className="bg-card/95 backdrop-blur-sm border-border shadow-2xl mx-4 max-w-lg">
                    <AlertDialogHeader>
                        <AlertDialogTitle className="font-heading text-xl sm:text-2xl font-bold text-card-foreground">Cancel Appointment?</AlertDialogTitle>
                        <AlertDialogDescription className="text-muted-foreground text-sm sm:text-base">
                            Are you sure you want to cancel this appointment? This action cannot be undone.
                            {selectedBooking && (
                                <div className="mt-4 sm:mt-6 p-4 sm:p-6 bg-destructive/10 rounded-xl border border-destructive/30">
                                    <p className="font-heading font-semibold text-base sm:text-lg text-destructive truncate">{selectedBooking.service_name}</p>
                                    <p className="text-xs sm:text-sm text-destructive/80 mt-1">
                                        {new Date(selectedBooking.date).toLocaleDateString('en-IN')} at {selectedBooking.time}
                                    </p>
                                    <p className="text-sm sm:text-base text-destructive font-bold mt-2">₹{selectedBooking.price.toLocaleString()}</p>
                                </div>
                            )}
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter className="flex-col sm:flex-row gap-2 sm:gap-0">
                        <AlertDialogCancel className="border-border hover:bg-muted/50 w-full sm:w-auto">Keep Appointment</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={() => selectedBooking && handleCancelBooking(selectedBooking.id)}
                            className="bg-destructive hover:bg-destructive/90 text-destructive-foreground w-full sm:w-auto"
                        >
                            Yes, Cancel Appointment
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}