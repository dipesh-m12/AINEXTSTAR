// components/auth/SignUpPage.tsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Eye, EyeOff, Mail, User, Phone, Lock } from 'lucide-react';
import image from '@/assets/sign.png'

// Zod validation schema
const signUpSchema = z.object({
    firstName: z.string().min(2, 'First name must be at least 2 characters'),
    lastName: z.string().min(2, 'Last name must be at least 2 characters'),
    email: z.string().email('Please enter a valid email address'),
    phone: z.string().min(10, 'Please enter a valid phone number'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string(),
    agreeToTerms: z.boolean().refine(val => val === true, 'You must agree to the terms'),
    subscribeNewsletter: z.boolean(),
    keepSignedIn: z.boolean()
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
});

type SignUpFormData = z.infer<typeof signUpSchema>;

export default function SignUpPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [formData, setFormData] = useState<SignUpFormData>({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        agreeToTerms: false,
        subscribeNewsletter: false,
        keepSignedIn: false
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleCheckboxChange = (name: keyof SignUpFormData, checked: boolean) => {
        setFormData(prev => ({ ...prev, [name]: checked }));

        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        try {
            signUpSchema.parse(formData);
            console.log('Sign up form submitted:', formData);
            setErrors({});
        } catch (error) {
            if (error instanceof z.ZodError) {
                const newErrors: Record<string, string> = {};
                error.issues.forEach(err => {
                    if (err.path[0]) {
                        newErrors[err.path[0] as string] = err.message;
                    }
                });
                setErrors(newErrors);
            }
        }
    };

    const handleGoogleSignUp = () => {
        console.log('Google sign up');
    };

    const handleAppleSignUp = () => {
        console.log('Apple sign up');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-card to-secondary/20 flex items-center justify-center p-4">
            <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

                {/* Left Side - Form */}
                <div className="w-full max-w-md mx-auto">
                    <Card className="shadow-2xl border-0 bg-card/95 backdrop-blur-sm">
                        <CardHeader className="space-y-1 text-center pb-6">
                            <CardTitle className="font-heading text-3xl text-foreground">
                                Join Our Salon
                            </CardTitle>
                            <CardDescription className="text-muted-foreground text-base">
                                Create your account and discover premium beauty services
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-6">
                            {/* Sign Up Form */}
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="firstName" className="text-sm font-medium">
                                            First Name
                                        </Label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                id="firstName"
                                                name="firstName"
                                                type="text"
                                                placeholder="John"
                                                className={`pl-10 h-12 ${errors.firstName ? 'border-destructive' : ''}`}
                                                value={formData.firstName}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                        {errors.firstName && (
                                            <p className="text-xs text-destructive">{errors.firstName}</p>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="lastName" className="text-sm font-medium">
                                            Last Name
                                        </Label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                id="lastName"
                                                name="lastName"
                                                type="text"
                                                placeholder="Doe"
                                                className={`pl-10 h-12 ${errors.lastName ? 'border-destructive' : ''}`}
                                                value={formData.lastName}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                        {errors.lastName && (
                                            <p className="text-xs text-destructive">{errors.lastName}</p>
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="email" className="text-sm font-medium">
                                        Email
                                    </Label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="email"
                                            name="email"
                                            type="email"
                                            placeholder="john@example.com"
                                            className={`pl-10 h-12 ${errors.email ? 'border-destructive' : ''}`}
                                            value={formData.email}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                    {errors.email && (
                                        <p className="text-xs text-destructive">{errors.email}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="phone" className="text-sm font-medium">
                                        Phone Number
                                    </Label>
                                    <div className="relative">
                                        <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="phone"
                                            name="phone"
                                            type="tel"
                                            placeholder="+1 (555) 123-4567"
                                            className={`pl-10 h-12 ${errors.phone ? 'border-destructive' : ''}`}
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                    {errors.phone && (
                                        <p className="text-xs text-destructive">{errors.phone}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="password" className="text-sm font-medium">
                                        Password
                                    </Label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="password"
                                            name="password"
                                            type={showPassword ? "text" : "password"}
                                            placeholder="••••••••"
                                            className={`pl-10 pr-10 h-12 ${errors.password ? 'border-destructive' : ''}`}
                                            value={formData.password}
                                            onChange={handleInputChange}
                                        />
                                        <button
                                            type="button"
                                            className="absolute right-3 top-3 h-4 w-4 text-muted-foreground hover:text-foreground"
                                            onClick={() => setShowPassword(!showPassword)}
                                        >
                                            {showPassword ? <EyeOff /> : <Eye />}
                                        </button>
                                    </div>
                                    {errors.password && (
                                        <p className="text-xs text-destructive">{errors.password}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="confirmPassword" className="text-sm font-medium">
                                        Confirm Password
                                    </Label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="confirmPassword"
                                            name="confirmPassword"
                                            type={showConfirmPassword ? "text" : "password"}
                                            placeholder="••••••••"
                                            className={`pl-10 pr-10 h-12 ${errors.confirmPassword ? 'border-destructive' : ''}`}
                                            value={formData.confirmPassword}
                                            onChange={handleInputChange}
                                        />
                                        <button
                                            type="button"
                                            className="absolute right-3 top-3 h-4 w-4 text-muted-foreground hover:text-foreground"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        >
                                            {showConfirmPassword ? <EyeOff /> : <Eye />}
                                        </button>
                                    </div>
                                    {errors.confirmPassword && (
                                        <p className="text-xs text-destructive">{errors.confirmPassword}</p>
                                    )}
                                </div>

                                {/* Terms and Conditions */}
                                <div className="space-y-3">
                                    <div className="flex items-start space-x-3">
                                        <Checkbox
                                            id="agreeToTerms"
                                            checked={formData.agreeToTerms}
                                            onCheckedChange={(checked) =>
                                                handleCheckboxChange('agreeToTerms', checked === true)
                                            }
                                            className="mt-1"
                                        />
                                        <Label htmlFor="agreeToTerms" className="text-sm leading-5 text-muted-foreground">
                                            I agree to the{' '}
                                            <Dialog>
                                                <DialogTrigger asChild>
                                                    <button type="button" className="text-primary hover:underline font-medium">
                                                        Terms of Service
                                                    </button>
                                                </DialogTrigger>
                                                <DialogContent className="max-w-2xl">
                                                    <DialogHeader>
                                                        <DialogTitle>Terms of Service</DialogTitle>
                                                    </DialogHeader>
                                                    <ScrollArea className="h-96">
                                                        <div className="space-y-4 text-sm text-muted-foreground">
                                                            <h3 className="font-semibold text-foreground">1. Acceptance of Terms</h3>
                                                            <p>By accessing and using our salon services, you agree to be bound by these Terms of Service.</p>

                                                            <h3 className="font-semibold text-foreground">2. Services</h3>
                                                            <p>We provide professional beauty and wellness services including hair styling, nail care, skincare treatments, and related services.</p>

                                                            <h3 className="font-semibold text-foreground">3. Appointments</h3>
                                                            <p>All appointments must be booked in advance. We require 24-hour notice for cancellations to avoid charges.</p>

                                                            <h3 className="font-semibold text-foreground">4. Payment</h3>
                                                            <p>Payment is due at the time of service. We accept cash, credit cards, and digital payments.</p>

                                                            <h3 className="font-semibold text-foreground">5. Liability</h3>
                                                            <p>Our liability is limited to the cost of services provided. Please inform us of any allergies or medical conditions.</p>
                                                        </div>
                                                    </ScrollArea>
                                                </DialogContent>
                                            </Dialog>
                                            {' '}and{' '}
                                            <Dialog>
                                                <DialogTrigger asChild>
                                                    <button type="button" className="text-primary hover:underline font-medium">
                                                        Privacy Policy
                                                    </button>
                                                </DialogTrigger>
                                                <DialogContent className="max-w-2xl">
                                                    <DialogHeader>
                                                        <DialogTitle>Privacy Policy</DialogTitle>
                                                    </DialogHeader>
                                                    <ScrollArea className="h-96">
                                                        <div className="space-y-4 text-sm text-muted-foreground">
                                                            <h3 className="font-semibold text-foreground">Information We Collect</h3>
                                                            <p>We collect personal information such as your name, email, phone number, and appointment preferences to provide our services.</p>

                                                            <h3 className="font-semibold text-foreground">How We Use Your Information</h3>
                                                            <p>Your information is used to schedule appointments, send reminders, process payments, and improve our services.</p>

                                                            <h3 className="font-semibold text-foreground">Data Protection</h3>
                                                            <p>We implement security measures to protect your personal information and do not share it with third parties without consent.</p>

                                                            <h3 className="font-semibold text-foreground">Cookies</h3>
                                                            <p>We use cookies to enhance your browsing experience and remember your preferences.</p>

                                                            <h3 className="font-semibold text-foreground">Contact Us</h3>
                                                            <p>If you have questions about this Privacy Policy, please contact us at privacy@oursalon.com</p>
                                                        </div>
                                                    </ScrollArea>
                                                </DialogContent>
                                            </Dialog>
                                        </Label>
                                    </div>
                                    {errors.agreeToTerms && (
                                        <p className="text-xs text-destructive ml-6">{errors.agreeToTerms}</p>
                                    )}

                                    <div className="flex items-start space-x-3">
                                        <Checkbox
                                            id="subscribeNewsletter"
                                            checked={formData.subscribeNewsletter}
                                            onCheckedChange={(checked) =>
                                                handleCheckboxChange('subscribeNewsletter', checked === true)
                                            }
                                            className="mt-1"
                                        />
                                        <Label htmlFor="subscribeNewsletter" className="text-sm leading-5 text-muted-foreground">
                                            Subscribe to our newsletter for beauty tips and exclusive offers
                                        </Label>
                                    </div>

                                    <div className="flex items-start space-x-3">
                                        <Checkbox
                                            id="keepSignedIn"
                                            checked={formData.keepSignedIn}
                                            onCheckedChange={(checked) =>
                                                handleCheckboxChange('keepSignedIn', checked === true)
                                            }
                                            className="mt-1"
                                        />
                                        <Label htmlFor="keepSignedIn" className="text-sm leading-5 text-muted-foreground">
                                            Keep me signed in
                                        </Label>
                                    </div>
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-medium transition-all duration-200"
                                >
                                    Create Account
                                </Button>
                            </form>

                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <Separator className="w-full" />
                                </div>
                                <div className="relative flex justify-center text-xs uppercase">
                                    <span className="bg-card px-2 text-muted-foreground">or continue with</span>
                                </div>
                            </div>

                            {/* Social Sign Up Options */}
                            <div className="space-y-3">
                                <Button
                                    variant="outline"
                                    className="w-full h-12 bg-white hover:bg-secondary/50 border-border transition-all duration-200"
                                    onClick={handleGoogleSignUp}
                                >
                                    <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                    </svg>
                                    Continue with Google
                                </Button>

                                <Button
                                    variant="outline"
                                    className="w-full h-12 bg-white hover:bg-secondary/50 border-border transition-all duration-200"
                                    onClick={handleAppleSignUp}
                                >
                                    <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                                    </svg>
                                    Continue with Apple
                                </Button>
                                <Button
                                    variant="outline"
                                    className="w-full h-12 bg-white hover:bg-secondary/50 border-border transition-all duration-200"

                                >
                                    <Lock className="w-5 h-5 mr-3 text-muted-foreground" />
                                    Continue with SSO
                                </Button>

                            </div>

                            <div className="text-center">
                                <p className="text-sm text-muted-foreground">
                                    Already have an account?{' '}
                                    <Link
                                        to="/signin"
                                        className="text-primary hover:underline font-medium transition-colors"
                                    >
                                        Sign in
                                    </Link>
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Right Side - Decorative Asset */}
                <div className="hidden lg:flex flex-col items-center justify-center space-y-8">
                    <div className="w-full max-w-md flex justify-center ">
                        <img
                            src={image}
                            alt="Salon Welcome"
                            className="w-full h-auto max-w-sm object-contain rounded-[185px] shadow-lg"
                        />
                    </div>

                    {/* Content Section */}
                    <div className="text-center space-y-6 max-w-md">
                        <h2 className="font-heading text-3xl text-foreground">Join Our Community</h2>
                        <p className="text-muted-foreground text-lg leading-relaxed">
                            Transform your beauty routine with professional styling, premium treatments, and personalized care from our expert team.
                        </p>

                        {/* Feature Grid with Salon Services */}
                        <div className="grid grid-cols-3 gap-6 pt-6">
                            <div className="text-center space-y-3">
                                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary/10 to-primary/20 flex items-center justify-center mx-auto shadow-sm">
                                    {/* Hair Styling Icon */}
                                    <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM7 3v18M15 3v18a4 4 0 004-4V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4z" />
                                    </svg>
                                </div>
                                <p className="text-sm font-medium text-foreground">Hair Styling</p>
                            </div>

                            <div className="text-center space-y-3">
                                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-accent/10 to-accent/20 flex items-center justify-center mx-auto shadow-sm">
                                    {/* Skincare Icon */}
                                    <svg className="w-7 h-7 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                    </svg>
                                </div>
                                <p className="text-sm font-medium text-foreground">Skincare</p>
                            </div>

                            <div className="text-center space-y-3">
                                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-secondary/20 to-primary/10 flex items-center justify-center mx-auto shadow-sm">
                                    {/* Nail Art Icon */}
                                    <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2M7 4h10M7 4l-2 16h14l-2-16" />
                                    </svg>
                                </div>
                                <p className="text-sm font-medium text-foreground">Nail Art</p>
                            </div>
                        </div>
                    </div>
                </div>


            </div>
        </div>
    );
}
