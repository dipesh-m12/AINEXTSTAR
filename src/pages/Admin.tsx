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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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

// Color system (exactly five):
// - Primary: blue-600
// - Neutrals: white, slate-900
// - Accents: emerald-500 (positive), red-500 (destructive)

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
    requestedAt: string; // ISO string or human readable
    notes: string;
    status: CallStatus;
};

// Mock Data
const mockOnboardings: Onboarding[] = [
    {
        id: 1,
        name: "Aman Sharma",
        businessName: "Sharma Services",
        serviceCategory: "Plumbing",
        experience: "5 years",
        status: "pending",
        fullData: {
            vendorType: "business",
            fullName: "Aman Sharma",
            businessName: "Sharma Services",
            phone: "9876543210",
            email: "aman@example.com",
            address: "123 Main St, Delhi",
            panNumber: "ABCDE1234F",
            gstin: "07ABCDE1234F1Z5",
            serviceCategory: "Plumbing",
            experience: "5 years",
            workingHours: "9 AM - 6 PM",
            serviceAreas: ["Delhi", "Noida"],
            pricingModel: "hourly",
            currency: "INR",
            priceMin: "500",
            unit: "hour",
            pricingNotes: "Includes basic fittings",
            identityProof: { name: "id-proof.pdf" },
            addressProof: { name: "address-proof.pdf" },
            businessRegistration: { name: "reg.pdf" },
            bankProof: { name: "bank-proof.pdf" },
            bankAccountNumber: "1234567890",
            bankIfsc: "HDFC0001234",
            bankName: "HDFC Bank",
            portfolio: "https://example.com/portfolio",
        },
    },
    {
        id: 2,
        name: "Priya Verma",
        businessName: "Verma Interiors",
        serviceCategory: "Interior Design",
        experience: "8 years",
        status: "approved",
        fullData: {
            vendorType: "business",
            fullName: "Priya Verma",
            businessName: "Verma Interiors",
            phone: "9876501234",
            email: "priya@example.com",
            address: "Bandra West, Mumbai",
            panNumber: "PQRSX1234L",
            serviceCategory: "Interior Design",
            experience: "8 years",
            workingHours: "10 AM - 7 PM",
            serviceAreas: ["Mumbai"],
            pricingModel: "fixed",
            currency: "INR",
            priceMin: "100000",
            unit: "project",
            identityProof: { name: "id.pdf" },
            addressProof: { name: "address.pdf" },
            businessRegistration: { name: "gst.pdf" },
            bankProof: null,
            bankAccountNumber: "9988776655",
            bankIfsc: "ICIC0004321",
            bankName: "ICICI Bank",
            portfolio: "https://example.com/vi",
        },
    },
];

const mockCallRequests: CallRequest[] = [
    {
        id: 101,
        name: "Rohit Kumar",
        phone: "9998887777",
        email: "rohit@example.com",
        requestedAt: "2025-08-09 14:30",
        notes: "Wants callback after 5 PM",
        status: "pending",
    },
    {
        id: 102,
        name: "Neha Gupta",
        phone: "8887776666",
        email: "neha@example.com",
        requestedAt: "2025-08-08 12:00",
        notes: "Asking for pricing details",
        status: "reviewed",
    },
    {
        id: 103,
        name: "Arjun Mehta",
        phone: "7776665555",
        email: "arjun@example.com",
        requestedAt: "2025-08-07 10:45",
        notes: "",
        status: "pending",
    },
];

// Chart data
const kpiTrends = [
    { day: "Mon", revenue: 120, users: 30, vendors: 10 },
    { day: "Tue", revenue: 160, users: 45, vendors: 12 },
    { day: "Wed", revenue: 140, users: 38, vendors: 11 },
    { day: "Thu", revenue: 220, users: 60, vendors: 15 },
    { day: "Fri", revenue: 200, users: 55, vendors: 14 },
    { day: "Sat", revenue: 260, users: 70, vendors: 18 },
    { day: "Sun", revenue: 180, users: 48, vendors: 12 },
];

const categoryDistribution = [
    { name: "Plumbing", value: 22 },
    { name: "Electrical", value: 18 },
    { name: "Cleaning", value: 14 },
    { name: "Interior", value: 12 },
    { name: "Other", value: 34 },
];

const COLORS = ["#2563eb", "#059669", "#ef4444", "#0ea5e9", "#334155"]; // within palette intent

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
        return <Badge className="bg-blue-600">Pending</Badge>;
    }
    if (status === "approved" || status === "cleared" || status === "reviewed") {
        return <Badge className="bg-emerald-500">OK</Badge>;
    }
    return <Badge className="bg-red-500">Rejected</Badge>;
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
                <h2 className="text-slate-900 text-xl font-semibold text-pretty">
                    {title}
                </h2>
                {description ? (
                    <p className="text-slate-900/70 text-sm">{description}</p>
                ) : null}
            </div>
            {actions}
        </div>
    );
}

// Onboarding Review Sheet (in-file component, safer null-guard)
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
            <SheetContent className="w-[560px] max-w-full p-0">
                <SheetHeader className="px-6 py-4 border-b">
                    <SheetTitle className="text-slate-900">Onboarding Review</SheetTitle>
                    <SheetDescription className="text-slate-900/70">
                        Verify details and approve or reject the vendor.
                    </SheetDescription>
                </SheetHeader>
                <ScrollArea className="h-[calc(100vh-8rem)]">
                    <div className="px-6 py-4 space-y-4">
                        {!data ? (
                            <div className="text-slate-900/70">
                                Select a record to review.
                            </div>
                        ) : (
                            <>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <Label className="text-slate-900">Vendor Type</Label>
                                        <p className="text-slate-900">{data.fullData.vendorType}</p>
                                    </div>
                                    <div>
                                        <Label className="text-slate-900">Full Name</Label>
                                        <p className="text-slate-900">{data.fullData.fullName}</p>
                                    </div>
                                    <div>
                                        <Label className="text-slate-900">Business</Label>
                                        <p className="text-slate-900">
                                            {data.fullData.businessName}
                                        </p>
                                    </div>
                                    <div>
                                        <Label className="text-slate-900">Category</Label>
                                        <p className="text-slate-900">
                                            {data.fullData.serviceCategory}
                                        </p>
                                    </div>
                                    <div>
                                        <Label className="text-slate-900">Phone</Label>
                                        <p className="text-slate-900">{data.fullData.phone}</p>
                                    </div>
                                    <div>
                                        <Label className="text-slate-900">Email</Label>
                                        <p className="text-slate-900">{data.fullData.email}</p>
                                    </div>
                                    <div className="md:col-span-2">
                                        <Label className="text-slate-900">Address</Label>
                                        <p className="text-slate-900">{data.fullData.address}</p>
                                    </div>
                                    <div>
                                        <Label className="text-slate-900">PAN</Label>
                                        <p className="text-slate-900">{data.fullData.panNumber}</p>
                                    </div>
                                    {data.fullData.gstin ? (
                                        <div>
                                            <Label className="text-slate-900">GSTIN</Label>
                                            <p className="text-slate-900">{data.fullData.gstin}</p>
                                        </div>
                                    ) : null}
                                    <div>
                                        <Label className="text-slate-900">Experience</Label>
                                        <p className="text-slate-900">{data.fullData.experience}</p>
                                    </div>
                                    <div>
                                        <Label className="text-slate-900">Working Hours</Label>
                                        <p className="text-slate-900">
                                            {data.fullData.workingHours}
                                        </p>
                                    </div>
                                    <div>
                                        <Label className="text-slate-900">Service Areas</Label>
                                        <p className="text-slate-900">
                                            {data.fullData.serviceAreas.join(", ")}
                                        </p>
                                    </div>
                                    <div>
                                        <Label className="text-slate-900">Pricing Model</Label>
                                        <p className="text-slate-900">
                                            {data.fullData.pricingModel} ({data.fullData.currency})
                                        </p>
                                    </div>
                                    <div>
                                        <Label className="text-slate-900">Price</Label>
                                        <p className="text-slate-900">
                                            ₹{data.fullData.priceMin}
                                            {data.fullData.priceMax
                                                ? ` - ₹${data.fullData.priceMax}`
                                                : ""}{" "}
                                            / {data.fullData.unit}
                                        </p>
                                    </div>
                                    {data.fullData.pricingNotes ? (
                                        <div className="md:col-span-2">
                                            <Label className="text-slate-900">Pricing Notes</Label>
                                            <p className="text-slate-900">
                                                {data.fullData.pricingNotes}
                                            </p>
                                        </div>
                                    ) : null}
                                    <div className="md:col-span-2">
                                        <Label className="text-slate-900">Bank</Label>
                                        <p className="text-slate-900">
                                            {data.fullData.bankName} — A/C{" "}
                                            {data.fullData.bankAccountNumber} — IFSC{" "}
                                            {data.fullData.bankIfsc}
                                        </p>
                                    </div>
                                    {data.fullData.portfolio ? (
                                        <div className="md:col-span-2">
                                            <Label className="text-slate-900">Portfolio</Label>
                                            <a
                                                href={data.fullData.portfolio}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="text-blue-600 underline"
                                            >
                                                {data.fullData.portfolio}
                                            </a>
                                        </div>
                                    ) : null}
                                </div>

                                <div className="flex gap-2 pt-2">
                                    <Button
                                        className="bg-emerald-500 hover:bg-emerald-500/90"
                                        disabled={loading}
                                        onClick={() => onApprove(data.id)}
                                        aria-disabled={loading}
                                    >
                                        {loading ? (
                                            <Spinner className="mr-2" />
                                        ) : (
                                            <CheckCircle2 className="h-4 w-4 mr-2" />
                                        )}
                                        Approve
                                    </Button>
                                    <Button
                                        variant="destructive"
                                        className="bg-red-500 hover:bg-red-500/90"
                                        disabled={loading}
                                        onClick={() => onReject(data.id)}
                                        aria-disabled={loading}
                                    >
                                        {loading ? (
                                            <Spinner className="mr-2" />
                                        ) : (
                                            <XCircle className="h-4 w-4 mr-2" />
                                        )}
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
    // Nav state
    const [active, setActive] = useState<
        | "dashboard"
        | "analytics"
        | "users"
        | "vendors"
        | "onboarding"
        | "calls"
        | "audit"
    >("dashboard");

    // Sidebar Sheet (mobile)
    const [navOpen, setNavOpen] = useState(false);

    // Data
    const [onboardings, setOnboardings] = useState<Onboarding[]>(mockOnboardings);
    const [callRequests, setCallRequests] =
        useState<CallRequest[]>(mockCallRequests);

    // Loading flags
    const [isLoading, setIsLoading] = useState(false);
    const [isExporting, setIsExporting] = useState(false);
    const [reviewLoading, setReviewLoading] = useState(false);

    const simulateLoad = async (cb: () => void, ms = 600) => {
        setIsLoading(true);
        await new Promise((res) => setTimeout(res, ms));
        try {
            cb();
        } finally {
            setIsLoading(false);
        }
    };

    // Sticky note
    const [noteOpen, setNoteOpen] = useState(false);
    const [note, setNote] = useState("");
    useEffect(() => {
        try {
            const saved =
                typeof window !== "undefined"
                    ? localStorage.getItem("admin:note")
                    : null;
            if (saved) setNote(saved);
        } catch {
            // ignore storage errors
        }
    }, []);
    const [savingNote, setSavingNote] = useState(false);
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

    // Command palette
    const [cmdOpen, setCmdOpen] = useState(false);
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
    const go = (tab: typeof active) => {
        setActive(tab);
        setCmdOpen(false);
        setNavOpen(false);
    };

    // Filters/search
    const [searchTerm, setSearchTerm] = useState("");
    const [callFilter, setCallFilter] = useState<"all" | CallStatus>("all");

    // Selection for bulk actions (calls)
    const [selectedIds, setSelectedIds] = useState<number[]>([]);
    const toggleRow = (id: number, checked: boolean | string) => {
        setSelectedIds((prev) =>
            checked ? [...new Set([...prev, id])] : prev.filter((x) => x !== id)
        );
    };
    const toggleAll = (checked: boolean | string, rows: CallRequest[]) => {
        setSelectedIds(checked ? rows.map((r) => r.id) : []);
    };

    // Notes for selected call
    const [notesOpen, setNotesOpen] = useState(false);
    const [selectedCall, setSelectedCall] = useState<CallRequest | null>(null);
    const [notesDraft, setNotesDraft] = useState("");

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

    // Onboarding review
    const [reviewOpen, setReviewOpen] = useState(false);
    const [reviewItem, setReviewItem] = useState<Onboarding | null>(null);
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

    // Export
    const exportKpis = async () => {
        setIsExporting(true);
        await new Promise((r) => setTimeout(r, 700));
        setIsExporting(false);
        toast.success("KPI export started (CSV).");
    };

    // Derived metrics for dashboard cards
    const totalRevenue = useMemo(
        () => kpiTrends.reduce((a, b) => a + b.revenue, 0),
        []
    );
    const newUsers = useMemo(
        () => kpiTrends.reduce((a, b) => a + b.users, 0),
        []
    );
    const newVendors = useMemo(
        () => kpiTrends.reduce((a, b) => a + b.vendors, 0),
        []
    );

    return (
        <div className="min-h-screen bg-white text-slate-900">
            {/* Topbar */}
            <header className="sticky top-0 z-30 bg-white border-b">
                <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="icon"
                            className="md:hidden bg-transparent"
                            onClick={() => setNavOpen(true)}
                            aria-label="Open navigation"
                        >
                            <Menu className="h-5 w-5" />
                        </Button>
                        <div className="flex items-center gap-2">
                            <BadgeCheck
                                className="h-5 w-5 text-blue-600"
                                aria-hidden="true"
                            />
                            <span className="font-semibold">Admin Console</span>
                        </div>
                    </div>

                    <div className="hidden md:flex items-center gap-2">
                        <div className="relative">
                            <Search className="h-4 w-4 absolute left-2 top-1/2 -translate-y-1/2 text-slate-900/50" />
                            <Input
                                placeholder="Search…"
                                className="pl-8 w-64"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                aria-label="Search"
                            />
                        </div>
                        <Button
                            variant="outline"
                            className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white bg-transparent"
                            onClick={() => setNoteOpen(true)}
                        >
                            <StickyNote className="h-4 w-4 mr-2" />
                            Note
                        </Button>
                        <Button
                            className="bg-blue-600 hover:bg-blue-600/90"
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
                                <Button variant="ghost" className="gap-2">
                                    <Settings className="h-4 w-4" />
                                    Settings
                                    <ChevronDown className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Preferences</DropdownMenuLabel>
                                <DropdownMenuItem
                                    onClick={() => toast.message("Profile opened")}
                                >
                                    Profile
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    onClick={() => toast.message("Notifications opened")}
                                >
                                    Notifications
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                    onClick={() => toast.message("Dark mode is not enabled here")}
                                >
                                    Toggle Theme
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                        <Button variant="ghost" onClick={() => toast.message("Logged out")}>
                            <LogOut className="h-4 w-4 mr-2" />
                            Logout
                        </Button>
                    </div>
                </div>
            </header>

            {/* Sidebar (mobile) */}
            <Sheet open={navOpen} onOpenChange={setNavOpen}>
                <SheetContent side="left" className="w-[300px] sm:w-[360px]">
                    <SheetHeader>
                        <SheetTitle className="text-slate-900">Navigation</SheetTitle>
                        <SheetDescription className="text-slate-900/70">
                            Quick access to sections
                        </SheetDescription>
                    </SheetHeader>
                    <nav className="mt-4 flex flex-col gap-1">
                        {[
                            { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
                            { id: "analytics", label: "Analytics", icon: BarChart2 },
                            { id: "users", label: "Users", icon: UsersIcon },
                            { id: "vendors", label: "Vendors", icon: Building2 },
                            { id: "onboarding", label: "Onboarding", icon: FileText },
                            { id: "calls", label: "Calls", icon: Phone },
                            { id: "audit", label: "Audit", icon: BadgeCheck },
                        ].map((item) => {
                            const Icon = item.icon;
                            return (
                                <Button
                                    key={item.id}
                                    variant={active === (item.id as any) ? "secondary" : "ghost"}
                                    className="justify-start"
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

            {/* Main */}
            <main className="mx-auto max-w-6xl px-4 py-6">
                <Tabs value={active} onValueChange={(v) => setActive(v as any)}>
                    <TabsList className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-2 w-full">
                        <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
                        <TabsTrigger value="analytics">Analytics</TabsTrigger>
                        <TabsTrigger value="users">Users</TabsTrigger>
                        <TabsTrigger value="vendors">Vendors</TabsTrigger>
                        <TabsTrigger value="onboarding">Onboarding</TabsTrigger>
                        <TabsTrigger value="calls">Calls</TabsTrigger>
                        <TabsTrigger value="audit">Audit</TabsTrigger>
                    </TabsList>

                    {/* Dashboard */}
                    <TabsContent value="dashboard" className="space-y-6 mt-6">
                        <SectionHeader
                            title="Overview"
                            description="Key metrics for this week"
                            actions={
                                <Button
                                    className="bg-blue-600 hover:bg-blue-600/90"
                                    onClick={() => toast.message("Regenerated KPIs")}
                                    disabled={isLoading}
                                    aria-disabled={isLoading}
                                >
                                    {isLoading ? (
                                        <Spinner className="mr-2" />
                                    ) : (
                                        <Wand2 className="h-4 w-4 mr-2" />
                                    )}
                                    Regenerate
                                </Button>
                            }
                        />

                        {/* KPI Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm text-slate-900/70">
                                        Revenue (wk)
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="flex items-end justify-between">
                                    <div>
                                        <div className="text-2xl font-semibold text-slate-900">
                                            ₹{totalRevenue}k
                                        </div>
                                        <div className="text-xs text-emerald-500 mt-1">
                                            +12% WoW
                                        </div>
                                    </div>
                                    <Badge className="bg-blue-600">Active</Badge>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm text-slate-900/70">
                                        New Users
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="flex items-end justify-between">
                                    <div>
                                        <div className="text-2xl font-semibold text-slate-900">
                                            {newUsers}
                                        </div>
                                        <div className="text-xs text-emerald-500 mt-1">+8% WoW</div>
                                    </div>
                                    <UsersIcon
                                        className="h-6 w-6 text-blue-600"
                                        aria-hidden="true"
                                    />
                                </CardContent>
                            </Card>
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm text-slate-900/70">
                                        New Vendors
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="flex items-end justify-between">
                                    <div>
                                        <div className="text-2xl font-semibold text-slate-900">
                                            {newVendors}
                                        </div>
                                        <div className="text-xs text-emerald-500 mt-1">+5% WoW</div>
                                    </div>
                                    <Building2
                                        className="h-6 w-6 text-blue-600"
                                        aria-hidden="true"
                                    />
                                </CardContent>
                            </Card>
                        </div>

                        {/* Charts Row */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm">Revenue Trend</CardTitle>
                                </CardHeader>
                                <CardContent className="h-[260px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={kpiTrends}>
                                            <CartesianGrid strokeDasharray="3 3" />
                                            <XAxis dataKey="day" />
                                            <YAxis />
                                            <Tooltip />
                                            <Area
                                                type="monotone"
                                                dataKey="revenue"
                                                stroke="#2563eb"
                                                fill="#93c5fd"
                                            />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm">Users vs Vendors</CardTitle>
                                </CardHeader>
                                <CardContent className="h-[260px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={kpiTrends}>
                                            <CartesianGrid strokeDasharray="3 3" />
                                            <XAxis dataKey="day" />
                                            <YAxis />
                                            <Tooltip />
                                            <Legend />
                                            <Bar dataKey="users" fill="#2563eb" name="Users" />
                                            <Bar dataKey="vendors" fill="#059669" name="Vendors" />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Extra Chart to look professional */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm">
                                        Category Distribution
                                    </CardTitle>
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
                                                stroke="#fff"
                                            >
                                                {categoryDistribution.map((entry, index) => (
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
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm">Users Growth Trend</CardTitle>
                                </CardHeader>
                                <CardContent className="h-[260px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <LineChart data={kpiTrends}>
                                            <CartesianGrid strokeDasharray="3 3" />
                                            <XAxis dataKey="day" />
                                            <YAxis />
                                            <Tooltip />
                                            <Line
                                                type="monotone"
                                                dataKey="users"
                                                stroke="#2563eb"
                                                strokeWidth={2}
                                            />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    {/* Analytics */}
                    <TabsContent value="analytics" className="space-y-6 mt-6">
                        <SectionHeader
                            title="Analytics"
                            description="Deep dive into performance"
                            actions={
                                <Button
                                    variant="outline"
                                    className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white bg-transparent"
                                    onClick={() => toast.message("Filters coming soon")}
                                >
                                    <Filter className="h-4 w-4 mr-2" />
                                    Filters
                                </Button>
                            }
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm">Revenue & Users</CardTitle>
                                </CardHeader>
                                <CardContent className="h-[280px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <ComposedRevenueUsers />
                                    </ResponsiveContainer>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm">Vendors Area</CardTitle>
                                </CardHeader>
                                <CardContent className="h-[280px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={kpiTrends}>
                                            <CartesianGrid strokeDasharray="3 3" />
                                            <XAxis dataKey="day" />
                                            <YAxis />
                                            <Tooltip />
                                            <Area
                                                type="monotone"
                                                dataKey="vendors"
                                                stroke="#059669"
                                                fill="#a7f3d0"
                                            />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    {/* Users */}
                    <TabsContent value="users" className="space-y-6 mt-6">
                        <SectionHeader title="Users" description="Manage user accounts" />
                        <Card>
                            <CardContent className="py-10 text-center text-slate-900/70">
                                Users management coming soon.
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Vendors */}
                    <TabsContent value="vendors" className="space-y-6 mt-6">
                        <SectionHeader
                            title="Vendors"
                            description="Manage vendor profiles"
                        />
                        <Card>
                            <CardContent className="py-10 text-center text-slate-900/70">
                                Vendors management coming soon.
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Onboarding */}
                    <TabsContent value="onboarding" className="space-y-6 mt-6">
                        <SectionHeader
                            title="Onboarding"
                            description="Review and verify vendor applications"
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {onboardings.map((o) => (
                                <Card key={o.id}>
                                    <CardHeader className="flex-row items-center justify-between">
                                        <div>
                                            <CardTitle className="text-base">
                                                {o.businessName}
                                            </CardTitle>
                                            <div className="text-sm text-slate-900/70">
                                                {o.name} • {o.serviceCategory} • {o.experience}
                                            </div>
                                        </div>
                                        <StatusBadge status={o.status} />
                                    </CardHeader>
                                    <CardContent className="flex items-center justify-between gap-2">
                                        <Button
                                            variant="outline"
                                            className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white bg-transparent"
                                            onClick={() => startReview(o)}
                                        >
                                            <NotebookPen className="h-4 w-4 mr-2" />
                                            Review
                                        </Button>
                                        <div className="flex gap-2">
                                            <Button
                                                className="bg-emerald-500 hover:bg-emerald-500/90"
                                                disabled={isLoading}
                                                onClick={() =>
                                                    simulateLoad(() => approveOnboarding(o.id))
                                                }
                                                aria-disabled={isLoading}
                                            >
                                                {isLoading ? (
                                                    <Spinner className="mr-2" />
                                                ) : (
                                                    <CheckCircle2 className="h-4 w-4 mr-2" />
                                                )}
                                                Approve
                                            </Button>
                                            <Button
                                                variant="destructive"
                                                className="bg-red-500 hover:bg-red-500/90"
                                                disabled={isLoading}
                                                onClick={() =>
                                                    simulateLoad(() => rejectOnboarding(o.id))
                                                }
                                                aria-disabled={isLoading}
                                            >
                                                {isLoading ? (
                                                    <Spinner className="mr-2" />
                                                ) : (
                                                    <XCircle className="h-4 w-4 mr-2" />
                                                )}
                                                Reject
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </TabsContent>

                    {/* Calls */}
                    <TabsContent value="calls" className="space-y-6 mt-6">
                        <SectionHeader
                            title="Call Requests"
                            description="Track and manage incoming call-back requests"
                            actions={
                                <div className="flex items-center gap-2">
                                    <Button
                                        variant="outline"
                                        className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white bg-transparent"
                                        disabled={isLoading || selectedIds.length === 0}
                                        onClick={bulkClear}
                                        aria-disabled={isLoading || selectedIds.length === 0}
                                    >
                                        {isLoading ? (
                                            <Spinner className="mr-2" />
                                        ) : (
                                            <CheckCircle2 className="h-4 w-4 mr-2" />
                                        )}
                                        Mark Cleared
                                    </Button>
                                    <Button
                                        variant="destructive"
                                        className="bg-red-500 hover:bg-red-500/90"
                                        disabled={isLoading || selectedIds.length === 0}
                                        onClick={bulkReject}
                                        aria-disabled={isLoading || selectedIds.length === 0}
                                    >
                                        {isLoading ? (
                                            <Spinner className="mr-2" />
                                        ) : (
                                            <XCircle className="h-4 w-4 mr-2" />
                                        )}
                                        Reject
                                    </Button>
                                </div>
                            }
                        />

                        <Card>
                            <CardContent className="pt-6">
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
                                    <div className="flex items-center gap-2">
                                        <div className="relative">
                                            <Search className="h-4 w-4 absolute left-2 top-1/2 -translate-y-1/2 text-slate-900/50" />
                                            <Input
                                                placeholder="Search by name, email or phone"
                                                className="pl-8 w-[260px]"
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                                aria-label="Search calls"
                                            />
                                        </div>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button
                                                    variant="outline"
                                                    className="gap-2 bg-transparent"
                                                >
                                                    <Filter className="h-4 w-4" />
                                                    {callFilter === "all" ? "All" : callFilter}
                                                    <ChevronDown className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="start">
                                                <DropdownMenuItem onClick={() => setCallFilter("all")}>
                                                    All
                                                </DropdownMenuItem>
                                                <DropdownMenuItem
                                                    onClick={() => setCallFilter("pending")}
                                                >
                                                    Pending
                                                </DropdownMenuItem>
                                                <DropdownMenuItem
                                                    onClick={() => setCallFilter("reviewed")}
                                                >
                                                    Reviewed
                                                </DropdownMenuItem>
                                                <DropdownMenuItem
                                                    onClick={() => setCallFilter("cleared")}
                                                >
                                                    Cleared
                                                </DropdownMenuItem>
                                                <DropdownMenuItem
                                                    onClick={() => setCallFilter("rejected")}
                                                >
                                                    Rejected
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </div>
                                    <div className="text-sm text-slate-900/70">
                                        {selectedIds.length} selected • {filteredCalls.length} shown
                                    </div>
                                </div>

                                <ScrollArea className="max-h-[480px] rounded border">
                                    <Table>
                                        <TableHeader className="sticky top-0 bg-white">
                                            <TableRow>
                                                <TableHead className="w-12">
                                                    <Checkbox
                                                        checked={allSelectedVisible}
                                                        onCheckedChange={(v) =>
                                                            toggleAll(Boolean(v), filteredCalls)
                                                        }
                                                        aria-label="Select all visible"
                                                    />
                                                </TableHead>
                                                <TableHead>Name</TableHead>
                                                <TableHead>Phone</TableHead>
                                                <TableHead>Email</TableHead>
                                                <TableHead>Requested</TableHead>
                                                <TableHead>Status</TableHead>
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
                                                                onCheckedChange={(v) =>
                                                                    toggleRow(r.id, Boolean(v))
                                                                }
                                                                aria-label={`Select request ${r.id}`}
                                                            />
                                                        </TableCell>
                                                        <TableCell className="font-medium">
                                                            {r.name}
                                                        </TableCell>
                                                        <TableCell>{r.phone}</TableCell>
                                                        <TableCell>{r.email}</TableCell>
                                                        <TableCell className="whitespace-nowrap">
                                                            {r.requestedAt}
                                                        </TableCell>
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
                                                                <DropdownMenuContent align="end">
                                                                    <DropdownMenuItem
                                                                        onClick={() => openCallNotes(r)}
                                                                    >
                                                                        <NotebookPen className="h-4 w-4 mr-2" />
                                                                        Notes
                                                                    </DropdownMenuItem>
                                                                    <DropdownMenuSeparator />
                                                                    <DropdownMenuItem
                                                                        onClick={() =>
                                                                            simulateLoad(() =>
                                                                                setCallRequests((prev) =>
                                                                                    prev.map((x) =>
                                                                                        x.id === r.id
                                                                                            ? { ...x, status: "cleared" }
                                                                                            : x
                                                                                    )
                                                                                )
                                                                            )
                                                                        }
                                                                    >
                                                                        <CheckCircle2 className="h-4 w-4 mr-2" />
                                                                        Mark Cleared
                                                                    </DropdownMenuItem>
                                                                    <DropdownMenuItem
                                                                        onClick={() =>
                                                                            simulateLoad(() =>
                                                                                setCallRequests((prev) =>
                                                                                    prev.map((x) =>
                                                                                        x.id === r.id
                                                                                            ? { ...x, status: "rejected" }
                                                                                            : x
                                                                                    )
                                                                                )
                                                                            )
                                                                        }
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
                                                        className="text-center text-slate-900/70"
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

                    {/* Audit */}
                    <TabsContent value="audit" className="space-y-6 mt-6">
                        <SectionHeader
                            title="Audit"
                            description="Safety checks and system health"
                        />
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">Quick Audit</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <CircleHelp className="h-4 w-4 text-blue-600" />
                                        <span>LocalStorage access</span>
                                    </div>
                                    <Badge className="bg-emerald-500">OK</Badge>
                                </div>
                                <Separator />
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <CircleHelp className="h-4 w-4 text-blue-600" />
                                        <span>Type safety (TS unions)</span>
                                    </div>
                                    <Badge className="bg-emerald-500">OK</Badge>
                                </div>
                                <Separator />
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <CircleHelp className="h-4 w-4 text-blue-600" />
                                        <span>UI render stability</span>
                                    </div>
                                    <Badge className="bg-emerald-500">OK</Badge>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </main>

            {/* Review Panel (Sheet) */}
            <OnboardingReviewSheet
                open={reviewOpen}
                setOpen={setReviewOpen}
                data={reviewItem}
                loading={reviewLoading}
                onApprove={approveOnboarding}
                onReject={rejectOnboarding}
            />

            {/* Sticky Note */}
            <Dialog open={noteOpen} onOpenChange={setNoteOpen}>
                <DialogContent aria-describedby={undefined}>
                    <DialogHeader>
                        <DialogTitle className="text-slate-900">Sticky Note</DialogTitle>
                        <DialogDescription className="text-slate-900/70">
                            One personal note for quick context. Stored locally in your
                            browser.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-2">
                        <Label htmlFor="note" className="text-slate-900">
                            Note
                        </Label>
                        <Textarea
                            id="note"
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            placeholder="Type here..."
                            className="min-h-[140px] text-slate-900"
                        />
                    </div>
                    <DialogFooter>
                        <Button
                            variant="outline"
                            className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white bg-transparent"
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

            {/* Call Notes */}
            <Dialog open={notesOpen} onOpenChange={setNotesOpen}>
                <DialogContent aria-describedby={undefined}>
                    <DialogHeader>
                        <DialogTitle className="text-slate-900">Call Notes</DialogTitle>
                        <DialogDescription className="text-slate-900/70">
                            Attach internal notes to the selected request.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-2">
                        <Label htmlFor="notes" className="text-slate-900">
                            Notes
                        </Label>
                        <Textarea
                            id="notes"
                            value={notesDraft}
                            onChange={(e) => setNotesDraft(e.target.value)}
                            placeholder="Type here..."
                            className="min-h-[140px] text-slate-900"
                        />
                    </div>
                    <DialogFooter>
                        <Button
                            variant="outline"
                            className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white bg-transparent"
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

            {/* Command Palette */}
            <CommandDialog open={cmdOpen} onOpenChange={setCmdOpen}>
                <CommandInput placeholder="Type a command or search..." />
                <CommandList>
                    <CommandEmpty>No results found.</CommandEmpty>
                    <CommandGroup heading="Navigation">
                        <CommandItem onSelect={() => go("dashboard")}>
                            <LayoutDashboard className="h-4 w-4 mr-2" />
                            Dashboard
                        </CommandItem>
                        <CommandItem onSelect={() => go("analytics")}>
                            <BarChart2 className="h-4 w-4 mr-2" />
                            Analytics
                        </CommandItem>
                        <CommandItem onSelect={() => go("users")}>
                            <UsersIcon className="h-4 w-4 mr-2" />
                            Users
                        </CommandItem>
                        <CommandItem onSelect={() => go("vendors")}>
                            <Building2 className="h-4 w-4 mr-2" />
                            Vendors
                        </CommandItem>
                        <CommandItem onSelect={() => go("onboarding")}>
                            <FileText className="h-4 w-4 mr-2" />
                            Onboarding
                        </CommandItem>
                        <CommandItem onSelect={() => go("calls")}>
                            <Phone className="h-4 w-4 mr-2" />
                            Calls
                        </CommandItem>
                        <CommandItem onSelect={() => go("audit")}>
                            <BadgeCheck className="h-4 w-4 mr-2" />
                            Audit
                        </CommandItem>
                    </CommandGroup>
                    <CommandSeparator />
                    <CommandGroup heading="Quick Actions">
                        <CommandItem onSelect={exportKpis}>
                            <Download className="h-4 w-4 mr-2" />
                            Export KPIs
                        </CommandItem>
                        <CommandItem onSelect={() => setNoteOpen(true)}>
                            <StickyNote className="h-4 w-4 mr-2" />
                            Open Sticky Note
                        </CommandItem>
                    </CommandGroup>
                </CommandList>
            </CommandDialog>
        </div>
    );
}

// Helper composed chart for analytics
function ComposedRevenueUsers() {
    return (
        <LineChart data={kpiTrends}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="revenue" stroke="#2563eb" name="Revenue" />
            <Line type="monotone" dataKey="users" stroke="#059669" name="Users" />
        </LineChart>
    );
}

