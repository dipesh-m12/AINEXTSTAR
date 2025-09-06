/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import type React from "react";
import { useEffect, useMemo, useState } from "react";
import {
    LayoutDashboard,
    BarChart2,
    UsersIcon,
    Building2,
    FileText,
    Phone,
    Download,
    StickyNote,
    ChevronDown,
    Menu,
    Settings,
    LogOut,
    Wand2,
    CheckCircle2,
    XCircle,
    CircleHelp,
    Filter,
    Search,
    MoreHorizontal,
    NotebookPen,
    BadgeCheck,
    Loader2,
} from "lucide-react";
import { toast } from "sonner";

// shadcn/ui
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from "@/components/ui/dialog";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
} from "@/components/ui/sheet";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
    Table,
    TableHead,
    TableRow,
    TableHeader,
    TableBody,
    TableCell,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import {
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandSeparator,
} from "@/components/ui/command";
import { Separator } from "@/components/ui/separator";

// Charts (Recharts) - enhanced
import {
    Area,
    AreaChart,
    Bar,
    BarChart,
    CartesianGrid,
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
    Pie,
    PieChart,
    Cell,
    Legend,
} from "recharts";

// Color system (aligned with index.css):
const COLORS = ["oklch(0.55 0.18 320)", "oklch(0.75 0.15 305)", "oklch(0.65 0.12 310)", "oklch(0.85 0.08 315)", "oklch(0.3 0.03 320)"];

// Types
type CallStatus = "pending" | "reviewed" | "cleared" | "rejected";
type OnboardingStatus = "pending" | "approved" | "rejected";

type Onboarding = {
    id: number;
    name: string;
    businessName: string;
    serviceCategory: string;
    experience: string;
    status: OnboardingStatus;
    fullData: {
        vendorType: "business" | "individual";
        fullName: string;
        businessName: string;
        phone: string;
        email: string;
        address: string;
        panNumber: string;
        gstin?: string;
        serviceCategory: string;
        experience: string;
        workingHours: string;
        serviceAreas: string[];
        pricingModel: "hourly" | "fixed";
        currency: "INR";
        priceMin: string;
        priceMax?: string;
        unit: string;
        pricingNotes?: string;
        identityProof?: { name: string } | null;
        addressProof?: { name: string } | null;
        businessRegistration?: { name: string } | null;
        bankProof?: { name: string } | null;
        bankAccountNumber: string;
        bankIfsc: string;
        bankName: string;
        portfolio?: string;
    };
};

type CallRequest = {
    id: number;
    name: string;
    phone: string;
    email: string;
    requestedAt: string;
    notes: string;
    status: CallStatus;
};

// Mock Data (updated for beauty salon context)
const mockOnboardings: Onboarding[] = [
    {
        id: 1,
        name: "Aman Sharma",
        businessName: "Sharma Salon",
        serviceCategory: "Hair Styling",
        experience: "5 years",
        status: "pending",
        fullData: {
            vendorType: "business",
            fullName: "Aman Sharma",
            businessName: "Sharma Salon",
            phone: "9876543210",
            email: "aman@salon.com",
            address: "123 Beauty Lane, Delhi",
            panNumber: "ABCDE1234F",
            gstin: "07ABCDE1234F1Z5",
            serviceCategory: "Hair Styling",
            experience: "5 years",
            workingHours: "9 AM - 6 PM",
            serviceAreas: ["Delhi", "Noida"],
            pricingModel: "hourly",
            currency: "INR",
            priceMin: "500",
            unit: "hour",
            pricingNotes: "Includes hair wash and styling",
            identityProof: { name: "id-proof.pdf" },
            addressProof: { name: "address-proof.pdf" },
            businessRegistration: { name: "reg.pdf" },
            bankProof: { name: "bank-proof.pdf" },
            bankAccountNumber: "1234567890",
            bankIfsc: "HDFC0001234",
            bankName: "HDFC Bank",
            portfolio: "https://sharmasalon.com/portfolio",
        },
    },
    {
        id: 2,
        name: "Priya Verma",
        businessName: "Verma Beauty Studio",
        serviceCategory: "Makeup Artist",
        experience: "8 years",
        status: "approved",
        fullData: {
            vendorType: "business",
            fullName: "Priya Verma",
            businessName: "Verma Beauty Studio",
            phone: "9876501234",
            email: "priya@beauty.com",
            address: "Bandra West, Mumbai",
            panNumber: "PQRSX1234L",
            serviceCategory: "Makeup Artist",
            experience: "8 years",
            workingHours: "10 AM - 7 PM",
            serviceAreas: ["Mumbai"],
            pricingModel: "fixed",
            currency: "INR",
            priceMin: "10000",
            unit: "session",
            identityProof: { name: "id.pdf" },
            addressProof: { name: "address.pdf" },
            businessRegistration: { name: "gst.pdf" },
            bankProof: null,
            bankAccountNumber: "9988776655",
            bankIfsc: "ICIC0004321",
            bankName: "ICICI Bank",
            portfolio: "https://vermabeauty.com",
        },
    },
];

const mockCallRequests: CallRequest[] = [
    {
        id: 101,
        name: "Rohit Kumar",
        phone: "9998887777",
        email: "rohit@client.com",
        requestedAt: "2025-08-09 14:30",
        notes: "Wants callback for bridal makeup inquiry",
        status: "pending",
    },
    {
        id: 102,
        name: "Neha Gupta",
        phone: "8887776666",
        email: "neha@client.com",
        requestedAt: "2025-08-08 12:00",
        notes: "Asking for spa service pricing",
        status: "reviewed",
    },
    {
        id: 103,
        name: "Arjun Mehta",
        phone: "7776665555",
        email: "arjun@client.com",
        requestedAt: "2025-08-07 10:45",
        notes: "",
        status: "pending",
    },
];

// Chart data (updated labels for beauty salon context)
const kpiTrends = [
    { day: "Mon", revenue: 120, clients: 30, professionals: 10 },
    { day: "Tue", revenue: 160, clients: 45, professionals: 12 },
    { day: "Wed", revenue: 140, clients: 38, professionals: 11 },
    { day: "Thu", revenue: 220, clients: 60, professionals: 15 },
    { day: "Fri", revenue: 200, clients: 55, professionals: 14 },
    { day: "Sat", revenue: 260, clients: 70, professionals: 18 },
    { day: "Sun", revenue: 180, clients: 48, professionals: 12 },
];

const categoryDistribution = [
    { name: "Hair Styling", value: 22 },
    { name: "Makeup", value: 18 },
    { name: "Spa Services", value: 14 },
    { name: "Nail Services", value: 12 },
    { name: "Other", value: 34 },
];

function Spinner({ className }: { className?: string }) {
    return (
        <Loader2
            className={`h-4 w-4 animate-spin ${className ?? ""}`}
            aria-hidden="true"
        />
    );
}

function StatusBadge({ status }: { status: CallStatus | OnboardingStatus }) {
    if (status === "pending") {
        return <Badge className="bg-primary text-primary-foreground">Pending</Badge>;
    }
    if (status === "approved" || status === "cleared" || status === "reviewed") {
        return <Badge className="bg-accent text-accent-foreground">OK</Badge>;
    }
    return <Badge className="bg-destructive text-destructive-foreground">Rejected</Badge>;
}

function SectionHeader({
    title,
    description,
    actions,
}: {
    title: string;
    description?: string;
    actions?: React.ReactNode;
}) {
    return (
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
            <div>
                <h2 className="text-foreground text-xl font-semibold font-heading salon-title">{title}</h2>
                {description ? (
                    <p className="text-muted-foreground text-sm font-sans">{description}</p>
                ) : null}
            </div>
            {actions}
        </div>
    );
}

function OnboardingReviewSheet({
    open,
    setOpen,
    data,
    loading,
    onApprove,
    onReject,
}: {
    open: boolean;
    setOpen: (v: boolean) => void;
    data: Onboarding | null;
    loading: boolean;
    onApprove: (id: number) => Promise<void> | void;
    onReject: (id: number) => Promise<void> | void;
}) {
    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetContent className="w-[560px] max-w-full p-0 bg-card text-card-foreground">
                <SheetHeader className="px-6 py-4 border-b border-border">
                    <SheetTitle className="text-foreground font-heading">Onboarding Review</SheetTitle>
                    <SheetDescription className="text-muted-foreground font-sans">
                        Verify details and approve or reject the beauty professional.
                    </SheetDescription>
                </SheetHeader>
                <ScrollArea className="h-[calc(100vh-8rem)]">
                    <div className="px-6 py-4 space-y-4">
                        {!data ? (
                            <div className="text-muted-foreground font-sans">
                                Select a record to review.
                            </div>
                        ) : (
                            <>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <Label className="text-foreground font-heading">Vendor Type</Label>
                                        <p className="text-foreground font-sans">{data.fullData.vendorType}</p>
                                    </div>
                                    <div>
                                        <Label className="text-foreground font-heading">Full Name</Label>
                                        <p className="text-foreground font-sans">{data.fullData.fullName}</p>
                                    </div>
                                    <div>
                                        <Label className="text-foreground font-heading">Business</Label>
                                        <p className="text-foreground font-sans">{data.fullData.businessName}</p>
                                    </div>
                                    <div>
                                        <Label className="text-foreground font-heading">Category</Label>
                                        <p className="text-foreground font-sans">{data.fullData.serviceCategory}</p>
                                    </div>
                                    <div>
                                        <Label className="text-foreground font-heading">Phone</Label>
                                        <p className="text-foreground font-sans">{data.fullData.phone}</p>
                                    </div>
                                    <div>
                                        <Label className="text-foreground font-heading">Email</Label>
                                        <p className="text-foreground font-sans">{data.fullData.email}</p>
                                    </div>
                                    <div className="md:col-span-2">
                                        <Label className="text-foreground font-heading">Address</Label>
                                        <p className="text-foreground font-sans">{data.fullData.address}</p>
                                    </div>
                                    <div>
                                        <Label className="text-foreground font-heading">PAN</Label>
                                        <p className="text-foreground font-sans">{data.fullData.panNumber}</p>
                                    </div>
                                    {data.fullData.gstin ? (
                                        <div>
                                            <Label className="text-foreground font-heading">GSTIN</Label>
                                            <p className="text-foreground font-sans">{data.fullData.gstin}</p>
                                        </div>
                                    ) : null}
                                    <div>
                                        <Label className="text-foreground font-heading">Experience</Label>
                                        <p className="text-foreground font-sans">{data.fullData.experience}</p>
                                    </div>
                                    <div>
                                        <Label className="text-foreground font-heading">Working Hours</Label>
                                        <p className="text-foreground font-sans">{data.fullData.workingHours}</p>
                                    </div>
                                    <div>
                                        <Label className="text-foreground font-heading">Service Areas</Label>
                                        <p className="text-foreground font-sans">{data.fullData.serviceAreas.join(", ")}</p>
                                    </div>
                                    <div>
                                        <Label className="text-foreground font-heading">Pricing Model</Label>
                                        <p className="text-foreground font-sans">{data.fullData.pricingModel} ({data.fullData.currency})</p>
                                    </div>
                                    <div>
                                        <Label className="text-foreground font-heading">Price</Label>
                                        <p className="text-foreground font-sans">
                                            ₹{data.fullData.priceMin}
                                            {data.fullData.priceMax ? ` - ₹${data.fullData.priceMax}` : ""} / {data.fullData.unit}
                                        </p>
                                    </div>
                                    {data.fullData.pricingNotes ? (
                                        <div className="md:col-span-2">
                                            <Label className="text-foreground font-heading">Pricing Notes</Label>
                                            <p className="text-foreground font-sans">{data.fullData.pricingNotes}</p>
                                        </div>
                                    ) : null}
                                    <div className="md:col-span-2">
                                        <Label className="text-foreground font-heading">Bank</Label>
                                        <p className="text-foreground font-sans">
                                            {data.fullData.bankName} — A/C {data.fullData.bankAccountNumber} — IFSC {data.fullData.bankIfsc}
                                        </p>
                                    </div>
                                    {data.fullData.portfolio ? (
                                        <div className="md:col-span-2">
                                            <Label className="text-foreground font-heading">Portfolio</Label>
                                            <a
                                                href={data.fullData.portfolio}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="text-primary underline font-sans"
                                            >
                                                {data.fullData.portfolio}
                                            </a>
                                        </div>
                                    ) : null}
                                </div>
                                <div className="flex gap-2 pt-2">
                                    <Button
                                        className="bg-accent text-accent-foreground hover:bg-accent/90 beauty-glow animate-gradient"
                                        disabled={loading}
                                        onClick={() => onApprove(data.id)}
                                        aria-disabled={loading}
                                    >
                                        {loading ? <Spinner className="mr-2" /> : <CheckCircle2 className="h-4 w-4 mr-2" />}
                                        Approve
                                    </Button>
                                    <Button
                                        variant="destructive"
                                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90 beauty-glow"
                                        disabled={loading}
                                        onClick={() => onReject(data.id)}
                                        aria-disabled={loading}
                                    >
                                        {loading ? <Spinner className="mr-2" /> : <XCircle className="h-4 w-4 mr-2" />}
                                        Reject
                                    </Button>
                                </div>
                            </>
                        )}
                    </div>
                </ScrollArea>
            </SheetContent>
        </Sheet>
    );
}

export default function Page() {
    const [active, setActive] = useState<
        | "dashboard"
        | "analytics"
        | "users"
        | "vendors"
        | "onboarding"
        | "calls"
        | "audit"
    >("dashboard");
    const [navOpen, setNavOpen] = useState(false);
    const [onboardings, setOnboardings] = useState<Onboarding[]>(mockOnboardings);
    const [callRequests, setCallRequests] = useState<CallRequest[]>(mockCallRequests);
    const [isLoading, setIsLoading] = useState(false);
    const [isExporting, setIsExporting] = useState(false);
    const [reviewLoading, setReviewLoading] = useState(false);
    const [noteOpen, setNoteOpen] = useState(false);
    const [note, setNote] = useState("");
    const [savingNote, setSavingNote] = useState(false);
    const [cmdOpen, setCmdOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [callFilter, setCallFilter] = useState<"all" | CallStatus>("all");
    const [selectedIds, setSelectedIds] = useState<number[]>([]);
    const [notesOpen, setNotesOpen] = useState(false);
    const [selectedCall, setSelectedCall] = useState<CallRequest | null>(null);
    const [notesDraft, setNotesDraft] = useState("");
    const [reviewOpen, setReviewOpen] = useState(false);
    const [reviewItem, setReviewItem] = useState<Onboarding | null>(null);

    useEffect(() => {
        try {
            const saved = typeof window !== "undefined" ? localStorage.getItem("admin:note") : null;
            if (saved) setNote(saved);
        } catch {
            // ignore storage errors
        }
    }, []);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                setCmdOpen((s) => !s);
            }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);

    const simulateLoad = async (cb: () => void, ms = 600) => {
        setIsLoading(true);
        await new Promise((res) => setTimeout(res, ms));
        try {
            cb();
        } finally {
            setIsLoading(false);
        }
    };

    const saveNote = async () => {
        setSavingNote(true);
        await new Promise((res) => setTimeout(res, 400));
        try {
            localStorage.setItem("admin:note", note);
            toast.success("Sticky note updated.");
            setNoteOpen(false);
        } catch {
            toast.error("Failed to save note.");
        } finally {
            setSavingNote(false);
        }
    };

    const go = (tab: typeof active) => {
        setActive(tab);
        setCmdOpen(false);
        setNavOpen(false);
    };

    const toggleRow = (id: number, checked: boolean | string) => {
        setSelectedIds((prev) =>
            checked ? [...new Set([...prev, id])] : prev.filter((x) => x !== id)
        );
    };

    const toggleAll = (checked: boolean | string, rows: CallRequest[]) => {
        setSelectedIds(checked ? rows.map((r) => r.id) : []);
    };

    const filteredCalls = useMemo(() => {
        const term = searchTerm.trim().toLowerCase();
        return callRequests.filter((r) => {
            const termMatch =
                !term ||
                r.name.toLowerCase().includes(term) ||
                r.email.toLowerCase().includes(term) ||
                r.phone.toLowerCase().includes(term);
            const statusMatch = callFilter === "all" ? true : r.status === callFilter;
            return termMatch && statusMatch;
        });
    }, [callRequests, searchTerm, callFilter]);

    const allSelectedVisible =
        filteredCalls.length > 0 &&
        filteredCalls.every((r) => selectedIds.includes(r.id));

    const bulkClear = () => {
        if (!selectedIds.length) return;
        simulateLoad(() => {
            setCallRequests((prev) =>
                prev.map((r) =>
                    selectedIds.includes(r.id) ? { ...r, status: "cleared" } : r
                )
            );
            setSelectedIds([]);
            toast.success("Selected requests marked as cleared.");
        });
    };

    const bulkReject = () => {
        if (!selectedIds.length) return;
        simulateLoad(() => {
            setCallRequests((prev) =>
                prev.map((r) =>
                    selectedIds.includes(r.id) ? { ...r, status: "rejected" } : r
                )
            );
            setSelectedIds([]);
            toast.success("Selected requests rejected.");
        });
    };

    const openCallNotes = (r: CallRequest) => {
        setSelectedCall(r);
        setNotesDraft(r.notes ?? "");
        setNotesOpen(true);
    };

    const saveCallNote = () => {
        if (!selectedCall) return;
        simulateLoad(() => {
            setCallRequests((prev) =>
                prev.map((r) =>
                    r.id === selectedCall.id ? { ...r, notes: notesDraft } : r
                )
            );
            setNotesOpen(false);
            toast.success("Notes saved to call.");
        }, 400);
    };

    const startReview = (o: Onboarding) => {
        setReviewItem(o);
        setReviewOpen(true);
    };

    const approveOnboarding = async (id: number) => {
        setReviewLoading(true);
        await new Promise((r) => setTimeout(r, 600));
        setOnboardings((prev) =>
            prev.map((o) => (o.id === id ? { ...o, status: "approved" } : o))
        );
        setReviewLoading(false);
        toast.success("Onboarding approved.");
        setReviewOpen(false);
    };

    const rejectOnboarding = async (id: number) => {
        setReviewLoading(true);
        await new Promise((r) => setTimeout(r, 600));
        setOnboardings((prev) =>
            prev.map((o) => (o.id === id ? { ...o, status: "rejected" } : o))
        );
        setReviewLoading(false);
        toast.success("Onboarding rejected.");
        setReviewOpen(false);
    };

    const exportKpis = async () => {
        setIsExporting(true);
        await new Promise((r) => setTimeout(r, 700));
        setIsExporting(false);
        toast.success("KPI export started (CSV).");
    };

    const totalRevenue = useMemo(
        () => kpiTrends.reduce((a, b) => a + b.revenue, 0),
        []
    );
    const newClients = useMemo(
        () => kpiTrends.reduce((a, b) => a + b.clients, 0),
        []
    );
    const newProfessionals = useMemo(
        () => kpiTrends.reduce((a, b) => a + b.professionals, 0),
        []
    );

    return (
        <div className="min-h-screen salon-gradient-bg text-foreground">
            <header className="sticky top-0 z-30 bg-card border-b border-border">
                <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="icon"
                            className="md:hidden bg-transparent border-primary text-primary hover:bg-primary/10"
                            onClick={() => setNavOpen(true)}
                            aria-label="Open navigation"
                        >
                            <Menu className="h-5 w-5" />
                        </Button>
                        <div className="flex items-center gap-2">
                            <BadgeCheck
                                className="h-5 w-5 text-primary"
                                aria-hidden="true"
                            />
                            <span className="font-semibold font-heading salon-title">Beauty Admin Console</span>
                        </div>
                    </div>
                    <div className="hidden md:flex items-center gap-2">
                        <div className="relative">
                            <Search className="h-4 w-4 absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                placeholder="Search…"
                                className="pl-8 w-64 bg-input text-foreground"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                aria-label="Search"
                            />
                        </div>
                        <Button
                            variant="outline"
                            className="border-primary text-primary hover:bg-primary/10 bg-transparent"
                            onClick={() => setNoteOpen(true)}
                        >
                            <StickyNote className="h-4 w-4 mr-2" />
                            Note
                        </Button>
                        <Button
                            className="bg-primary text-primary-foreground hover:bg-primary/90 beauty-glow animate-gradient"
                            onClick={exportKpis}
                            disabled={isExporting}
                            aria-disabled={isExporting}
                        >
                            {isExporting ? (
                                <Spinner className="mr-2" />
                            ) : (
                                <Download className="h-4 w-4 mr-2" />
                            )}
                            Export
                        </Button>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="gap-2 text-foreground">
                                    <Settings className="h-4 w-4" />
                                    Settings
                                    <ChevronDown className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="bg-card text-card-foreground">
                                <DropdownMenuLabel className="font-heading">Preferences</DropdownMenuLabel>
                                <DropdownMenuItem
                                    onClick={() => toast.message("Profile opened")}
                                    className="font-sans"
                                >
                                    Profile
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    onClick={() => toast.message("Notifications opened")}
                                    className="font-sans"
                                >
                                    Notifications
                                </DropdownMenuItem>
                                <DropdownMenuSeparator className="bg-border" />
                                <DropdownMenuItem
                                    onClick={() => toast.message("Dark mode is not enabled here")}
                                    className="font-sans"
                                >
                                    Toggle Theme
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                        <Button
                            variant="ghost"
                            onClick={() => toast.message("Logged out")}
                            className="text-foreground"
                        >
                            <LogOut className="h-4 w-4 mr-2" />
                            Logout
                        </Button>
                    </div>
                </div>
            </header>

            <Sheet open={navOpen} onOpenChange={setNavOpen}>
                <SheetContent side="left" className="w-[300px] sm:w-[360px] bg-card text-card-foreground">
                    <SheetHeader>
                        <SheetTitle className="text-foreground font-heading">Navigation</SheetTitle>
                        <SheetDescription className="text-muted-foreground font-sans">
                            Quick access to sections
                        </SheetDescription>
                    </SheetHeader>
                    <nav className="mt-4 flex flex-col gap-1">
                        {[
                            { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
                            { id: "analytics", label: "Analytics", icon: BarChart2 },
                            { id: "users", label: "Clients", icon: UsersIcon },
                            { id: "vendors", label: "Professionals", icon: Building2 },
                            { id: "onboarding", label: "Onboarding", icon: FileText },
                            { id: "calls", label: "Calls", icon: Phone },
                            { id: "audit", label: "Audit", icon: BadgeCheck },
                        ].map((item) => {
                            const Icon = item.icon;
                            return (
                                <Button
                                    key={item.id}
                                    variant={active === item.id ? "secondary" : "ghost"}
                                    className="justify-start bg-secondary text-secondary-foreground hover:bg-secondary/80"
                                    onClick={() => go(item.id as any)}
                                >
                                    <Icon className="h-4 w-4 mr-2" />
                                    {item.label}
                                </Button>
                            );
                        })}
                    </nav>
                </SheetContent>
            </Sheet>

            <main className="mx-auto max-w-6xl px-4 py-6">
                <Tabs value={active} onValueChange={(v) => setActive(v as any)}>
                    <TabsList className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-2 w-full bg-muted text-muted-foreground">
                        <TabsTrigger value="dashboard" className="font-sans">Dashboard</TabsTrigger>
                        <TabsTrigger value="analytics" className="font-sans">Analytics</TabsTrigger>
                        <TabsTrigger value="users" className="font-sans">Clients</TabsTrigger>
                        <TabsTrigger value="vendors" className="font-sans">Professionals</TabsTrigger>
                        <TabsTrigger value="onboarding" className="font-sans">Onboarding</TabsTrigger>
                        <TabsTrigger value="calls" className="font-sans">Calls</TabsTrigger>
                        <TabsTrigger value="audit" className="font-sans">Audit</TabsTrigger>
                    </TabsList>

                    <TabsContent value="dashboard" className="space-y-6 mt-6">
                        <SectionHeader
                            title="Overview"
                            description="Key metrics for this week"
                            actions={
                                <Button
                                    className="bg-primary text-primary-foreground hover:bg-primary/90 beauty-glow animate-gradient"
                                    onClick={() => toast.message("Regenerated KPIs")}
                                    disabled={isLoading}
                                    aria-disabled={isLoading}
                                >
                                    {isLoading ? <Spinner className="mr-2" /> : <Wand2 className="h-4 w-4 mr-2" />}
                                    Regenerate
                                </Button>
                            }
                        />
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            <Card className="bg-card text-card-foreground beauty-glow">
                                <CardHeader>
                                    <CardTitle className="text-sm text-muted-foreground font-heading">
                                        Revenue (wk)
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="flex items-end justify-between">
                                    <div>
                                        <div className="text-2xl font-semibold text-foreground font-sans">
                                            ₹{totalRevenue}k
                                        </div>
                                        <div className="text-xs text-accent mt-1 font-sans">+12% WoW</div>
                                    </div>
                                    <Badge className="bg-primary text-primary-foreground">Active</Badge>
                                </CardContent>
                            </Card>
                            <Card className="bg-card text-card-foreground beauty-glow">
                                <CardHeader>
                                    <CardTitle className="text-sm text-muted-foreground font-heading">
                                        New Clients
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="flex items-end justify-between">
                                    <div>
                                        <div className="text-2xl font-semibold text-foreground font-sans">
                                            {newClients}
                                        </div>
                                        <div className="text-xs text-accent mt-1 font-sans">+8% WoW</div>
                                    </div>
                                    <UsersIcon className="h-6 w-6 text-primary" aria-hidden="true" />
                                </CardContent>
                            </Card>
                            <Card className="bg-card text-card-foreground beauty-glow">
                                <CardHeader>
                                    <CardTitle className="text-sm text-muted-foreground font-heading">
                                        New Professionals
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="flex items-end justify-between">
                                    <div>
                                        <div className="text-2xl font-semibold text-foreground font-sans">
                                            {newProfessionals}
                                        </div>
                                        <div className="text-xs text-accent mt-1 font-sans">+5% WoW</div>
                                    </div>
                                    <Building2 className="h-6 w-6 text-primary" aria-hidden="true" />
                                </CardContent>
                            </Card>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Card className="bg-card text-card-foreground beauty-glow">
                                <CardHeader>
                                    <CardTitle className="text-sm font-heading">Revenue Trend</CardTitle>
                                </CardHeader>
                                <CardContent className="h-[260px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={kpiTrends}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.9 0.01 315)" />
                                            <XAxis dataKey="day" stroke="oklch(0.3 0.03 320)" />
                                            <YAxis stroke="oklch(0.3 0.03 320)" />
                                            <Tooltip />
                                            <Area
                                                type="monotone"
                                                dataKey="revenue"
                                                stroke="oklch(0.55 0.18 320)"
                                                fill="oklch(0.75 0.15 305)"
                                            />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </CardContent>
                            </Card>
                            <Card className="bg-card text-card-foreground beauty-glow">
                                <CardHeader>
                                    <CardTitle className="text-sm font-heading">Clients vs Professionals</CardTitle>
                                </CardHeader>
                                <CardContent className="h-[260px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={kpiTrends}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.9 0.01 315)" />
                                            <XAxis dataKey="day" stroke="oklch(0.3 0.03 320)" />
                                            <YAxis stroke="oklch(0.3 0.03 320)" />
                                            <Tooltip />
                                            <Legend />
                                            <Bar dataKey="clients" fill="oklch(0.55 0.18 320)" name="Clients" />
                                            <Bar dataKey="professionals" fill="oklch(0.75 0.15 305)" name="Professionals" />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </CardContent>
                            </Card>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Card className="bg-card text-card-foreground beauty-glow">
                                <CardHeader>
                                    <CardTitle className="text-sm font-heading">Category Distribution</CardTitle>
                                </CardHeader>
                                <CardContent className="h-[260px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={categoryDistribution}
                                                dataKey="value"
                                                nameKey="name"
                                                innerRadius={50}
                                                outerRadius={90}
                                                paddingAngle={4}
                                                stroke="oklch(0.99 0.008 320)"
                                            >
                                                {categoryDistribution.map((_entry, index) => (
                                                    <Cell
                                                        key={`cell-${index}`}
                                                        fill={COLORS[index % COLORS.length]}
                                                    />
                                                ))}
                                            </Pie>
                                            <Tooltip />
                                            <Legend />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </CardContent>
                            </Card>
                            <Card className="bg-card text-card-foreground beauty-glow">
                                <CardHeader>
                                    <CardTitle className="text-sm font-heading">Clients Growth Trend</CardTitle>
                                </CardHeader>
                                <CardContent className="h-[260px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <LineChart data={kpiTrends}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.9 0.01 315)" />
                                            <XAxis dataKey="day" stroke="oklch(0.3 0.03 320)" />
                                            <YAxis stroke="oklch(0.3 0.03 320)" />
                                            <Tooltip />
                                            <Line
                                                type="monotone"
                                                dataKey="clients"
                                                stroke="oklch(0.55 0.18 320)"
                                                strokeWidth={2}
                                            />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    <TabsContent value="analytics" className="space-y-6 mt-6">
                        <SectionHeader
                            title="Analytics"
                            description="Deep dive into beauty salon performance"
                            actions={
                                <Button
                                    variant="outline"
                                    className="border-primary text-primary hover:bg-primary/10 bg-transparent"
                                    onClick={() => toast.message("Filters coming soon")}
                                >
                                    <Filter className="h-4 w-4 mr-2" />
                                    Filters
                                </Button>
                            }
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Card className="bg-card text-card-foreground beauty-glow">
                                <CardHeader>
                                    <CardTitle className="text-sm font-heading">Revenue & Clients</CardTitle>
                                </CardHeader>
                                <CardContent className="h-[280px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <ComposedRevenueClients />
                                    </ResponsiveContainer>
                                </CardContent>
                            </Card>
                            <Card className="bg-card text-card-foreground beauty-glow">
                                <CardHeader>
                                    <CardTitle className="text-sm font-heading">Professionals Trend</CardTitle>
                                </CardHeader>
                                <CardContent className="h-[280px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={kpiTrends}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.9 0.01 315)" />
                                            <XAxis dataKey="day" stroke="oklch(0.3 0.03 320)" />
                                            <YAxis stroke="oklch(0.3 0.03 320)" />
                                            <Tooltip />
                                            <Area
                                                type="monotone"
                                                dataKey="professionals"
                                                stroke="oklch(0.75 0.15 305)"
                                                fill="oklch(0.85 0.08 315)"
                                            />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    <TabsContent value="users" className="space-y-6 mt-6">
                        <SectionHeader title="Clients" description="Manage client accounts" />
                        <Card className="bg-card text-card-foreground beauty-glow">
                            <CardContent className="py-10 text-center text-muted-foreground font-sans">
                                Client management coming soon.
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="vendors" className="space-y-6 mt-6">
                        <SectionHeader title="Professionals" description="Manage beauty professional profiles" />
                        <Card className="bg-card text-card-foreground beauty-glow">
                            <CardContent className="py-10 text-center text-muted-foreground font-sans">
                                Professional management coming soon.
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="onboarding" className="space-y-6 mt-6">
                        <SectionHeader
                            title="Onboarding"
                            description="Review and verify beauty professional applications"
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {onboardings.map((o) => (
                                <Card key={o.id} className="bg-card text-card-foreground beauty-glow">
                                    <CardHeader className="flex-row items-center justify-between">
                                        <div>
                                            <CardTitle className="text-base font-heading">{o.businessName}</CardTitle>
                                            <div className="text-sm text-muted-foreground font-sans">
                                                {o.name} • {o.serviceCategory} • {o.experience}
                                            </div>
                                        </div>
                                        <StatusBadge status={o.status} />
                                    </CardHeader>
                                    <CardContent className="flex items-center justify-between gap-2">
                                        <Button
                                            variant="outline"
                                            className="border-primary text-primary hover:bg-primary/10 bg-transparent"
                                            onClick={() => startReview(o)}
                                        >
                                            <NotebookPen className="h-4 w-4 mr-2" />
                                            Review
                                        </Button>
                                        <div className="flex gap-2">
                                            <Button
                                                className="bg-accent text-accent-foreground hover:bg-accent/90 beauty-glow animate-gradient"
                                                disabled={isLoading}
                                                onClick={() => simulateLoad(() => approveOnboarding(o.id))}
                                                aria-disabled={isLoading}
                                            >
                                                {isLoading ? <Spinner className="mr-2" /> : <CheckCircle2 className="h-4 w-4 mr-2" />}
                                                Approve
                                            </Button>
                                            <Button
                                                variant="destructive"
                                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90 beauty-glow"
                                                disabled={isLoading}
                                                onClick={() => simulateLoad(() => rejectOnboarding(o.id))}
                                                aria-disabled={isLoading}
                                            >
                                                {isLoading ? <Spinner className="mr-2" /> : <XCircle className="h-4 w-4 mr-2" />}
                                                Reject
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </TabsContent>

                    <TabsContent value="calls" className="space-y-6 mt-6">
                        <SectionHeader
                            title="Call Requests"
                            description="Track and manage incoming call-back requests"
                            actions={
                                <div className="flex items-center gap-2">
                                    <Button
                                        variant="outline"
                                        className="border-accent text-accent-foreground hover:bg-accent/10 bg-transparent"
                                        disabled={isLoading || selectedIds.length === 0}
                                        onClick={bulkClear}
                                        aria-disabled={isLoading || selectedIds.length === 0}
                                    >
                                        {isLoading ? <Spinner className="mr-2" /> : <CheckCircle2 className="h-4 w-4 mr-2" />}
                                        Mark Cleared
                                    </Button>
                                    <Button
                                        variant="destructive"
                                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90 beauty-glow"
                                        disabled={isLoading || selectedIds.length === 0}
                                        onClick={bulkReject}
                                        aria-disabled={isLoading || selectedIds.length === 0}
                                    >
                                        {isLoading ? <Spinner className="mr-2" /> : <XCircle className="h-4 w-4 mr-2" />}
                                        Reject
                                    </Button>
                                </div>
                            }
                        />
                        <Card className="bg-card text-card-foreground beauty-glow">
                            <CardContent className="pt-6">
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
                                    <div className="flex items-center gap-2">
                                        <div className="relative">
                                            <Search className="h-4 w-4 absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground" />
                                            <Input
                                                placeholder="Search by name, email or phone"
                                                className="pl-8 w-[260px] bg-input text-foreground"
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                                aria-label="Search calls"
                                            />
                                        </div>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button
                                                    variant="outline"
                                                    className="gap-2 bg-transparent border-primary text-primary hover:bg-primary/10"
                                                >
                                                    <Filter className="h-4 w-4" />
                                                    {callFilter === "all" ? "All" : callFilter}
                                                    <ChevronDown className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="start" className="bg-card text-card-foreground">
                                                <DropdownMenuItem onClick={() => setCallFilter("all")} className="font-sans">
                                                    All
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => setCallFilter("pending")} className="font-sans">
                                                    Pending
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => setCallFilter("reviewed")} className="font-sans">
                                                    Reviewed
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => setCallFilter("cleared")} className="font-sans">
                                                    Cleared
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => setCallFilter("rejected")} className="font-sans">
                                                    Rejected
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </div>
                                    <div className="text-sm text-muted-foreground font-sans">
                                        {selectedIds.length} selected • {filteredCalls.length} shown
                                    </div>
                                </div>
                                <ScrollArea className="max-h-[480px] rounded border border-border">
                                    <Table>
                                        <TableHeader className="sticky top-0 bg-card">
                                            <TableRow>
                                                <TableHead className="w-12">
                                                    <Checkbox
                                                        checked={allSelectedVisible}
                                                        onCheckedChange={(v) => toggleAll(Boolean(v), filteredCalls)}
                                                        aria-label="Select all visible"
                                                    />
                                                </TableHead>
                                                <TableHead className="font-heading">Name</TableHead>
                                                <TableHead className="font-heading">Phone</TableHead>
                                                <TableHead className="font-heading">Email</TableHead>
                                                <TableHead className="font-heading">Requested</TableHead>
                                                <TableHead className="font-heading">Status</TableHead>
                                                <TableHead className="w-20" />
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {filteredCalls.map((r) => {
                                                const checked = selectedIds.includes(r.id);
                                                return (
                                                    <TableRow
                                                        key={r.id}
                                                        data-state={checked ? "selected" : undefined}
                                                    >
                                                        <TableCell>
                                                            <Checkbox
                                                                checked={checked}
                                                                onCheckedChange={(v) => toggleRow(r.id, Boolean(v))}
                                                                aria-label={`Select request ${r.id}`}
                                                            />
                                                        </TableCell>
                                                        <TableCell className="font-medium font-sans">{r.name}</TableCell>
                                                        <TableCell className="font-sans">{r.phone}</TableCell>
                                                        <TableCell className="font-sans">{r.email}</TableCell>
                                                        <TableCell className="whitespace-nowrap font-sans">{r.requestedAt}</TableCell>
                                                        <TableCell>
                                                            <StatusBadge status={r.status} />
                                                        </TableCell>
                                                        <TableCell>
                                                            <DropdownMenu>
                                                                <DropdownMenuTrigger asChild>
                                                                    <Button
                                                                        variant="ghost"
                                                                        size="icon"
                                                                        aria-label="Open row actions"
                                                                    >
                                                                        <MoreHorizontal className="h-4 w-4" />
                                                                    </Button>
                                                                </DropdownMenuTrigger>
                                                                <DropdownMenuContent align="end" className="bg-card text-card-foreground">
                                                                    <DropdownMenuItem
                                                                        onClick={() => openCallNotes(r)}
                                                                        className="font-sans"
                                                                    >
                                                                        <NotebookPen className="h-4 w-4 mr-2" />
                                                                        Notes
                                                                    </DropdownMenuItem>
                                                                    <DropdownMenuSeparator className="bg-border" />
                                                                    <DropdownMenuItem
                                                                        onClick={() =>
                                                                            simulateLoad(() =>
                                                                                setCallRequests((prev) =>
                                                                                    prev.map((x) =>
                                                                                        x.id === r.id ? { ...x, status: "cleared" } : x
                                                                                    )
                                                                                )
                                                                            )
                                                                        }
                                                                        className="font-sans"
                                                                    >
                                                                        <CheckCircle2 className="h-4 w-4 mr-2" />
                                                                        Mark Cleared
                                                                    </DropdownMenuItem>
                                                                    <DropdownMenuItem
                                                                        onClick={() =>
                                                                            simulateLoad(() =>
                                                                                setCallRequests((prev) =>
                                                                                    prev.map((x) =>
                                                                                        x.id === r.id ? { ...x, status: "rejected" } : x
                                                                                    )
                                                                                )
                                                                            )
                                                                        }
                                                                        className="font-sans"
                                                                    >
                                                                        <XCircle className="h-4 w-4 mr-2" />
                                                                        Reject
                                                                    </DropdownMenuItem>
                                                                </DropdownMenuContent>
                                                            </DropdownMenu>
                                                        </TableCell>
                                                    </TableRow>
                                                );
                                            })}
                                            {filteredCalls.length === 0 ? (
                                                <TableRow>
                                                    <TableCell
                                                        colSpan={7}
                                                        className="text-center text-muted-foreground font-sans"
                                                    >
                                                        No results found.
                                                    </TableCell>
                                                </TableRow>
                                            ) : null}
                                        </TableBody>
                                    </Table>
                                </ScrollArea>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="audit" className="space-y-6 mt-6">
                        <SectionHeader
                            title="Audit"
                            description="Safety checks and system health"
                        />
                        <Card className="bg-card text-card-foreground beauty-glow">
                            <CardHeader>
                                <CardTitle className="text-base font-heading">Quick Audit</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <CircleHelp className="h-4 w-4 text-primary" />
                                        <span className="font-sans">LocalStorage access</span>
                                    </div>
                                    <Badge className="bg-accent text-accent-foreground">OK</Badge>
                                </div>
                                <Separator className="bg-border" />
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <CircleHelp className="h-4 w-4 text-primary" />
                                        <span className="font-sans">Type safety (TS unions)</span>
                                    </div>
                                    <Badge className="bg-accent text-accent-foreground">OK</Badge>
                                </div>
                                <Separator className="bg-border" />
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <CircleHelp className="h-4 w-4 text-primary" />
                                        <span className="font-sans">UI render stability</span>
                                    </div>
                                    <Badge className="bg-accent text-accent-foreground">OK</Badge>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </main>

            <OnboardingReviewSheet
                open={reviewOpen}
                setOpen={setReviewOpen}
                data={reviewItem}
                loading={reviewLoading}
                onApprove={approveOnboarding}
                onReject={rejectOnboarding}
            />

            <Dialog open={noteOpen} onOpenChange={setNoteOpen}>
                <DialogContent aria-describedby={undefined} className="bg-card text-card-foreground">
                    <DialogHeader>
                        <DialogTitle className="text-foreground font-heading salon-accent">Sticky Note</DialogTitle>
                        <DialogDescription className="text-muted-foreground font-sans">
                            One personal note for quick context. Stored locally in your browser.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-2">
                        <Label htmlFor="note" className="text-foreground font-heading">Note</Label>
                        <Textarea
                            id="note"
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            placeholder="Type here..."
                            className="min-h-[140px] bg-input text-foreground"
                        />
                    </div>
                    <DialogFooter>
                        <Button
                            variant="outline"
                            className="border-primary text-primary hover:bg-primary/10 bg-transparent beauty-glow"
                            onClick={saveNote}
                            disabled={savingNote}
                            aria-disabled={savingNote}
                        >
                            {savingNote ? <Spinner className="mr-2" /> : null}
                            Save
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <Dialog open={notesOpen} onOpenChange={setNotesOpen}>
                <DialogContent aria-describedby={undefined} className="bg-card text-card-foreground">
                    <DialogHeader>
                        <DialogTitle className="text-foreground font-heading">Call Notes</DialogTitle>
                        <DialogDescription className="text-muted-foreground font-sans">
                            Attach internal notes to the selected request.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-2">
                        <Label htmlFor="notes" className="text-foreground font-heading">Notes</Label>
                        <Textarea
                            id="notes"
                            value={notesDraft}
                            onChange={(e) => setNotesDraft(e.target.value)}
                            placeholder="Type here..."
                            className="min-h-[140px] bg-input text-foreground"
                        />
                    </div>
                    <DialogFooter>
                        <Button
                            variant="outline"
                            className="border-primary text-primary hover:bg-primary/10 bg-transparent beauty-glow"
                            disabled={!selectedCall || isLoading}
                            onClick={saveCallNote}
                            aria-disabled={!selectedCall || isLoading}
                        >
                            {isLoading ? <Spinner className="mr-2" /> : null}
                            Save
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <CommandDialog open={cmdOpen} onOpenChange={setCmdOpen}>
                <CommandInput placeholder="Type a command or search..." className="bg-input text-foreground" />
                <CommandList className="bg-card text-card-foreground">
                    <CommandEmpty className="text-muted-foreground font-sans">No results found.</CommandEmpty>
                    <CommandGroup heading="Navigation" className="font-heading">
                        <CommandItem onSelect={() => go("dashboard")} className="font-sans">
                            <LayoutDashboard className="h-4 w-4 mr-2" />
                            Dashboard
                        </CommandItem>
                        <CommandItem onSelect={() => go("analytics")} className="font-sans">
                            <BarChart2 className="h-4 w-4 mr-2" />
                            Analytics
                        </CommandItem>
                        <CommandItem onSelect={() => go("users")} className="font-sans">
                            <UsersIcon className="h-4 w-4 mr-2" />
                            Clients
                        </CommandItem>
                        <CommandItem onSelect={() => go("vendors")} className="font-sans">
                            <Building2 className="h-4 w-4 mr-2" />
                            Professionals
                        </CommandItem>
                        <CommandItem onSelect={() => go("onboarding")} className="font-sans">
                            <FileText className="h-4 w-4 mr-2" />
                            Onboarding
                        </CommandItem>
                        <CommandItem onSelect={() => go("calls")} className="font-sans">
                            <Phone className="h-4 w-4 mr-2" />
                            Calls
                        </CommandItem>
                        <CommandItem onSelect={() => go("audit")} className="font-sans">
                            <BadgeCheck className="h-4 w-4 mr-2" />
                            Audit
                        </CommandItem>
                    </CommandGroup>
                    <CommandSeparator className="bg-border" />
                    <CommandGroup heading="Quick Actions" className="font-heading">
                        <CommandItem onSelect={exportKpis} className="font-sans">
                            <Download className="h-4 w-4 mr-2" />
                            Export KPIs
                        </CommandItem>
                        <CommandItem onSelect={() => setNoteOpen(true)} className="font-sans">
                            <StickyNote className="h-4 w-4 mr-2" />
                            Open Sticky Note
                        </CommandItem>
                    </CommandGroup>
                </CommandList>
            </CommandDialog>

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

function ComposedRevenueClients() {
    return (
        <LineChart data={kpiTrends}>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.9 0.01 315)" />
            <XAxis dataKey="day" stroke="oklch(0.3 0.03 320)" />
            <YAxis stroke="oklch(0.3 0.03 320)" />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="revenue" stroke="oklch(0.55 0.18 320)" name="Revenue" />
            <Line type="monotone" dataKey="clients" stroke="oklch(0.75 0.15 305)" name="Clients" />
        </LineChart>
    );
}