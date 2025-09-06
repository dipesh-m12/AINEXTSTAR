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
            PENDING: {
                variant: "outline" as const,
                className: "bg-amber-50 text-amber-700 border-amber-300 hover:bg-amber-100",
                icon: Clock
            },
            CONFIRMED: {
                variant: "outline" as const,
                className: "bg-primary/10 text-primary border-primary/30 hover:bg-primary/20",
                icon: CheckCircle
            },
            COMPLETED: {
                variant: "outline" as const,
                className: "bg-accent/20 text-accent-foreground border-accent/40 hover:bg-accent/30",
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
            "Hair Care": "bg-primary/15 text-primary border-primary/25",
            "Skincare": "bg-accent/25 text-accent-foreground border-accent/40",
            "Nail Care": "bg-secondary/60 text-secondary-foreground border-secondary",
            "Makeup": "bg-muted/80 text-muted-foreground border-border",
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
        <div className="min-h-screen bg-background">
            {/* Header */}
            <div className="bg-card/80 backdrop-blur-sm border-b border-border sticky top-0 z-40 shadow-sm">
                <div className="mx-auto max-w-7xl px-4 py-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="font-heading text-3xl font-bold text-foreground">
                                My Profile
                            </h1>
                            <p className="text-muted-foreground mt-2 text-lg">
                                Manage your account and beauty appointments
                            </p>
                        </div>
                        <Button
                            onClick={() => navigate("/book-service")}
                            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-200 px-6 py-2.5"
                        >
                            <Sparkles className="w-4 h-4 mr-2" />
                            Book Service
                        </Button>
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Profile Information */}
                    <div className="lg:col-span-1">
                        <Card className="shadow-lg border-border bg-card">
                            <CardHeader className="pb-4">
                                <CardTitle className="flex items-center justify-between">
                                    <span className="text-card-foreground font-semibold">Profile Information</span>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => setIsEditingProfile(true)}
                                        className="text-primary hover:text-primary/80 hover:bg-primary/10"
                                    >
                                        <Edit className="w-4 h-4 mr-2" />
                                        Edit
                                    </Button>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="flex items-center space-x-4 mb-6">
                                    <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center shadow-lg">
                                        <User className="w-10 h-10 text-primary-foreground" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-xl text-card-foreground">{user.name}</h3>
                                        <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                                            <Award className="w-3 h-3" />
                                            Member since {new Date(user.joinedDate).toLocaleDateString('en-IN')}
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center space-x-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                                        <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                                            <Mail className="w-4 h-4 text-primary" />
                                        </div>
                                        <span className="text-sm text-card-foreground">{user.email}</span>
                                    </div>
                                    <div className="flex items-center space-x-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                                        <div className="w-8 h-8 bg-accent/30 rounded-full flex items-center justify-center">
                                            <Phone className="w-4 h-4 text-accent-foreground" />
                                        </div>
                                        <span className="text-sm text-card-foreground">{user.phone}</span>
                                    </div>
                                    <div className="flex items-start space-x-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                                        <div className="w-8 h-8 bg-secondary/80 rounded-full flex items-center justify-center mt-0.5">
                                            <MapPin className="w-4 h-4 text-secondary-foreground" />
                                        </div>
                                        <span className="text-sm text-card-foreground">{user.address}</span>
                                    </div>
                                </div>

                                <div className="pt-6 border-t border-border">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="text-center p-4 bg-primary/10 rounded-lg border border-primary/20">
                                            <div className="text-2xl font-bold text-primary">{user.totalBookings}</div>
                                            <div className="text-xs text-primary/70 font-medium">Total Bookings</div>
                                        </div>
                                        <div className="text-center p-4 bg-accent/20 rounded-lg border border-accent/30">
                                            <div className="text-2xl font-bold text-accent-foreground">{upcomingBookings.length}</div>
                                            <div className="text-xs text-accent-foreground/70 font-medium">Upcoming</div>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Bookings Section */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Upcoming Bookings */}
                        <Card className="shadow-lg border-border bg-card">
                            <CardHeader className="bg-primary/5 rounded-t-lg border-b border-primary/20">
                                <CardTitle className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                                        <Calendar className="w-5 h-5 text-primary-foreground" />
                                    </div>
                                    <div>
                                        <div className="text-card-foreground font-bold">Upcoming Appointments</div>
                                        <div className="text-sm text-muted-foreground font-normal">{upcomingBookings.length} scheduled</div>
                                    </div>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-6">
                                {upcomingBookings.length === 0 ? (
                                    <div className="text-center py-12">
                                        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                                            <Calendar className="w-8 h-8 text-muted-foreground" />
                                        </div>
                                        <p className="text-muted-foreground text-lg mb-2">No upcoming appointments</p>
                                        <p className="text-muted-foreground/60 text-sm mb-6">Book your next beauty session</p>
                                        <Button
                                            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-200"
                                            onClick={() => navigate("/book-service")}
                                        >
                                            <Sparkles className="w-4 h-4 mr-2" />
                                            Book a Service
                                        </Button>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {upcomingBookings.map((booking) => (
                                            <div key={booking.id} className="group border border-border rounded-xl p-6 hover:shadow-lg hover:border-primary/30 transition-all duration-200 bg-card">
                                                <div className="flex justify-between items-start">
                                                    <div className="flex-1">
                                                        <div className="flex items-start justify-between mb-3">
                                                            <div>
                                                                <h4 className="font-bold text-lg text-card-foreground mb-1">{booking.service_name}</h4>
                                                                <p className="text-muted-foreground font-medium">{booking.provider_name}</p>
                                                            </div>
                                                            <div className="flex items-center space-x-3">
                                                                {booking.category && getCategoryBadge(booking.category)}
                                                                {getStatusBadge(booking.status)}
                                                                {canModifyBooking(booking) && (
                                                                    <DropdownMenu>
                                                                        <DropdownMenuTrigger asChild>
                                                                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-muted">
                                                                                <MoreVertical className="h-4 w-4 text-muted-foreground" />
                                                                            </Button>
                                                                        </DropdownMenuTrigger>
                                                                        <DropdownMenuContent align="end" className="w-40">
                                                                            <DropdownMenuItem
                                                                                onClick={() => {
                                                                                    setSelectedBooking(booking);
                                                                                    setRescheduleForm({
                                                                                        date: booking.date,
                                                                                        time: booking.time,
                                                                                    });
                                                                                    setShowRescheduleModal(true);
                                                                                }}
                                                                                className="text-accent-foreground hover:bg-accent/20"
                                                                            >
                                                                                <RotateCcw className="h-4 w-4 mr-2" />
                                                                                Reschedule
                                                                            </DropdownMenuItem>
                                                                            <DropdownMenuItem
                                                                                onClick={() => {
                                                                                    setSelectedBooking(booking);
                                                                                    setShowCancelDialog(true);
                                                                                }}
                                                                                className="text-destructive hover:bg-destructive/10"
                                                                            >
                                                                                <Trash2 className="h-4 w-4 mr-2" />
                                                                                Cancel
                                                                            </DropdownMenuItem>
                                                                        </DropdownMenuContent>
                                                                    </DropdownMenu>
                                                                )}
                                                            </div>
                                                        </div>

                                                        <div className="flex items-center gap-6 text-sm text-muted-foreground mb-3">
                                                            <span className="flex items-center gap-2 bg-muted px-3 py-1.5 rounded-lg">
                                                                <Calendar className="w-4 h-4 text-muted-foreground" />
                                                                {new Date(booking.date).toLocaleDateString('en-IN', {
                                                                    weekday: 'short',
                                                                    month: 'short',
                                                                    day: 'numeric'
                                                                })}
                                                            </span>
                                                            <span className="flex items-center gap-2 bg-muted px-3 py-1.5 rounded-lg">
                                                                <Clock className="w-4 h-4 text-muted-foreground" />
                                                                {booking.time}
                                                            </span>
                                                            <span className="font-bold text-lg text-primary">₹{booking.price.toLocaleString()}</span>
                                                        </div>

                                                        {booking.rating && (
                                                            <div className="flex items-center gap-1 mb-2">
                                                                <Star className="w-4 h-4 text-amber-400 fill-current" />
                                                                <span className="text-sm font-medium text-card-foreground">{booking.rating}</span>
                                                            </div>
                                                        )}

                                                        {booking.notes && (
                                                            <div className="mt-3 p-3 bg-accent/10 rounded-lg border-l-4 border-accent">
                                                                <p className="text-sm text-accent-foreground italic">Note: {booking.notes}</p>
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
                        <Card className="shadow-lg border-border bg-card">
                            <CardHeader className="bg-muted/30 rounded-t-lg border-b border-border">
                                <CardTitle className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-muted-foreground rounded-lg flex items-center justify-center">
                                        <CheckCircle className="w-5 h-5 text-background" />
                                    </div>
                                    <div>
                                        <div className="text-card-foreground font-bold">Past Appointments</div>
                                        <div className="text-sm text-muted-foreground font-normal">{pastBookings.length} completed</div>
                                    </div>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-6">
                                {pastBookings.length === 0 ? (
                                    <div className="text-center py-12">
                                        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                                            <AlertCircle className="w-8 h-8 text-muted-foreground" />
                                        </div>
                                        <p className="text-muted-foreground text-lg">No past appointments</p>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {pastBookings.slice(0, 5).map((booking) => (
                                            <div key={booking.id} className="border border-border rounded-xl p-5 bg-muted/20 hover:shadow-md transition-all duration-200">
                                                <div className="flex justify-between items-start">
                                                    <div className="flex-1">
                                                        <div className="flex items-center justify-between mb-2">
                                                            <div>
                                                                <h4 className="font-semibold text-card-foreground mb-1">{booking.service_name}</h4>
                                                                <p className="text-sm text-muted-foreground">{booking.provider_name}</p>
                                                            </div>
                                                            <div className="flex items-center gap-2">
                                                                {booking.category && getCategoryBadge(booking.category)}
                                                                {getStatusBadge(booking.status)}
                                                            </div>
                                                        </div>

                                                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                                            <span className="flex items-center gap-1">
                                                                <Calendar className="w-4 h-4" />
                                                                {new Date(booking.date).toLocaleDateString('en-IN', {
                                                                    month: 'short',
                                                                    day: 'numeric',
                                                                    year: 'numeric'
                                                                })}
                                                            </span>
                                                            <span className="font-semibold text-card-foreground">₹{booking.price.toLocaleString()}</span>
                                                            {booking.rating && (
                                                                <div className="flex items-center gap-1">
                                                                    <Star className="w-4 h-4 text-amber-400 fill-current" />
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
                <DialogContent className="sm:max-w-[500px] bg-card border-border">
                    <DialogHeader>
                        <DialogTitle className="text-xl font-bold text-card-foreground">Edit Profile</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-5 mt-6">
                        <div className="space-y-2">
                            <Label htmlFor="name" className="text-sm font-medium text-card-foreground">Full Name</Label>
                            <Input
                                id="name"
                                value={editForm.name}
                                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                className="border-input focus:border-ring focus:ring-ring bg-background"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-sm font-medium text-card-foreground">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                value={editForm.email}
                                onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                                className="border-input focus:border-ring focus:ring-ring bg-background"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="phone" className="text-sm font-medium text-card-foreground">Phone</Label>
                            <Input
                                id="phone"
                                value={editForm.phone}
                                onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                                className="border-input focus:border-ring focus:ring-ring bg-background"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="address" className="text-sm font-medium text-card-foreground">Address</Label>
                            <Textarea
                                id="address"
                                value={editForm.address}
                                onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                                rows={3}
                                className="border-input focus:border-ring focus:ring-ring bg-background"
                            />
                        </div>
                        <div className="flex gap-3 pt-6">
                            <Button
                                onClick={handleProfileSave}
                                className="bg-primary hover:bg-primary/90 text-primary-foreground flex-1"
                            >
                                Save Changes
                            </Button>
                            <Button
                                variant="outline"
                                onClick={() => setIsEditingProfile(false)}
                                className="flex-1 border-border hover:bg-muted"
                            >
                                Cancel
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>

            {/* Reschedule Modal */}
            <Dialog open={showRescheduleModal} onOpenChange={setShowRescheduleModal}>
                <DialogContent className="sm:max-w-[450px] bg-card border-border">
                    <DialogHeader>
                        <DialogTitle className="text-xl font-bold text-card-foreground">Reschedule Appointment</DialogTitle>
                    </DialogHeader>
                    {selectedBooking && (
                        <div className="space-y-5 mt-6">
                            <div className="p-4 bg-accent/10 rounded-lg border border-accent/30">
                                <p className="font-semibold text-card-foreground">{selectedBooking.service_name}</p>
                                <p className="text-sm text-muted-foreground">{selectedBooking.provider_name}</p>
                                <p className="text-sm text-accent-foreground font-medium mt-1">₹{selectedBooking.price.toLocaleString()}</p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="reschedule-date" className="text-sm font-medium text-card-foreground">New Date</Label>
                                    <select
                                        id="reschedule-date"
                                        value={rescheduleForm.date}
                                        onChange={(e) => setRescheduleForm({ ...rescheduleForm, date: e.target.value })}
                                        className="w-full p-3 border border-input rounded-lg focus:border-ring focus:ring-ring bg-background text-foreground"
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
                                    <Label htmlFor="reschedule-time" className="text-sm font-medium text-card-foreground">New Time</Label>
                                    <select
                                        id="reschedule-time"
                                        value={rescheduleForm.time}
                                        onChange={(e) => setRescheduleForm({ ...rescheduleForm, time: e.target.value })}
                                        className="w-full p-3 border border-input rounded-lg focus:border-ring focus:ring-ring bg-background text-foreground"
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
                            <div className="flex gap-3 pt-6">
                                <Button
                                    onClick={() => selectedBooking && handleRescheduleBooking(selectedBooking.id)}
                                    disabled={!rescheduleForm.date || !rescheduleForm.time}
                                    className="bg-accent hover:bg-accent/90 text-accent-foreground flex-1 disabled:opacity-50"
                                >
                                    Confirm Reschedule
                                </Button>
                                <Button
                                    variant="outline"
                                    onClick={() => setShowRescheduleModal(false)}
                                    className="flex-1 border-border hover:bg-muted"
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
                <AlertDialogContent className="bg-card border-border">
                    <AlertDialogHeader>
                        <AlertDialogTitle className="text-xl font-bold text-card-foreground">Cancel Appointment?</AlertDialogTitle>
                        <AlertDialogDescription className="text-muted-foreground">
                            Are you sure you want to cancel this appointment? This action cannot be undone.
                            {selectedBooking && (
                                <div className="mt-4 p-4 bg-destructive/10 rounded-lg border border-destructive/30">
                                    <p className="font-semibold text-destructive">{selectedBooking.service_name}</p>
                                    <p className="text-sm text-destructive/80">
                                        {new Date(selectedBooking.date).toLocaleDateString('en-IN')} at {selectedBooking.time}
                                    </p>
                                    <p className="text-sm text-destructive font-medium">₹{selectedBooking.price.toLocaleString()}</p>
                                </div>
                            )}
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel className="border-border hover:bg-muted">Keep Appointment</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={() => selectedBooking && handleCancelBooking(selectedBooking.id)}
                            className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                        >
                            Yes, Cancel Appointment
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
