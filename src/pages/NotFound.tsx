"use client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Home, ArrowLeft, MapPin, Search, Phone, Sparkles } from "lucide-react";

const fadeUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
};

const stagger = {
    animate: { transition: { staggerChildren: 0.1 } },
};

export default function NotFoundPage() {
    const handleGoHome = () => {
        // In a real app, this would use your router's navigation
        console.log("Navigate to home page");
    };

    const handleGoBack = () => {
        // In a real app, this would use browser back or router back
        window.history.back();
    };

    const handleCallSupport = () => {
        // In a real app, this could open a phone dialer or support modal
        console.log("Contact support");
    };

    return (
        <div className="min-h-screen salon-gradient-bg flex items-center justify-center p-4">
            <motion.div
                className="w-full max-w-2xl text-center space-y-8"
                variants={stagger}
                initial="initial"
                animate="animate"
            >
                {/* Large 404 number with beauty salon styling */}
                <motion.div className="relative mb-8" variants={fadeUp}>
                    <motion.h1
                        className="text-8xl md:text-9xl font-bold salon-title select-none font-heading"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        404
                    </motion.h1>
                    <div className="absolute -top-4 -right-4 animate-float">
                        <Sparkles className="h-8 w-8 text-primary opacity-60" />
                    </div>
                </motion.div>

                {/* Error message with beauty salon theming */}
                <motion.div className="space-y-4" variants={fadeUp}>
                    <h2 className="text-2xl md:text-3xl font-semibold text-foreground font-heading">
                        Oops! Service Not Found ✨
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-lg mx-auto leading-relaxed">
                        Looks like the beauty service or salon you're looking for isn't
                        available right now. Let's help you find the perfect appointment
                        instead.
                    </p>
                </motion.div>

                {/* Action buttons with purple-pink theme */}
                <motion.div
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                    variants={fadeUp}
                >
                    <Button
                        onClick={handleGoHome}
                        size="lg"
                        className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105  beauty-glow"
                    >
                        <Home className="h-5 w-5 mr-2" />
                        Find Services
                    </Button>

                    <Button
                        onClick={handleGoBack}
                        variant="outline"
                        size="lg"
                        className="border-border text-foreground hover:bg-accent/20 px-6 py-3 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 bg-transparent"
                    >
                        <ArrowLeft className="h-5 w-5 mr-2" />
                        Go Back
                    </Button>
                </motion.div>

                {/* Helpful suggestions with beauty salon cards */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12"
                    variants={stagger}
                >
                    <motion.div variants={fadeUp}>
                        <Card className="h-full hover:shadow-lg transition-all duration-200 beauty-glow hover:border-primary/30 bg-card">
                            <CardContent className="p-6 text-center space-y-3">
                                <div className="bg-primary/10 rounded-full w-12 h-12 flex items-center justify-center mx-auto">
                                    <Search className="h-6 w-6 text-primary" />
                                </div>
                                <h3 className="font-medium text-foreground font-heading">Browse Salons</h3>
                                <p className="text-sm text-muted-foreground">
                                    Discover top-rated beauty and wellness professionals near you
                                </p>
                            </CardContent>
                        </Card>
                    </motion.div>

                    <motion.div variants={fadeUp}>
                        <Card className="h-full hover:shadow-lg transition-all duration-200 beauty-glow hover:border-primary/30 bg-card">
                            <CardContent className="p-6 text-center space-y-3">
                                <div className="bg-accent/10 rounded-full w-12 h-12 flex items-center justify-center mx-auto">
                                    <MapPin className="h-6 w-6 text-accent" />
                                </div>
                                <h3 className="font-medium text-foreground font-heading">Find Nearby</h3>
                                <p className="text-sm text-muted-foreground">
                                    Locate beauty services and spas in your area
                                </p>
                            </CardContent>
                        </Card>
                    </motion.div>

                    <motion.div variants={fadeUp}>
                        <Card
                            className="h-full hover:shadow-lg transition-all duration-200 cursor-pointer beauty-glow hover:border-primary/30 bg-card"
                            onClick={handleCallSupport}
                        >
                            <CardContent className="p-6 text-center space-y-3">
                                <div className="bg-secondary/20 rounded-full w-12 h-12 flex items-center justify-center mx-auto">
                                    <Phone className="h-6 w-6 text-secondary-foreground" />
                                </div>
                                <h3 className="font-medium text-foreground font-heading">Get Help</h3>
                                <p className="text-sm text-muted-foreground">
                                    Contact our support team for booking assistance
                                </p>
                            </CardContent>
                        </Card>
                    </motion.div>
                </motion.div>

                {/* Footer message with beauty salon styling */}
                <motion.div className="text-center pt-8" variants={fadeUp}>
                    <p className="text-sm text-muted-foreground">
                        Need help booking an appointment?{" "}
                        <button
                            onClick={handleCallSupport}
                            className="text-primary hover:text-primary/80 font-medium underline hover:no-underline transition-all duration-200 salon-accent"
                        >
                            Contact our booking specialists ✨
                        </button>
                    </p>
                </motion.div>

                {/* Decorative elements with purple-pink theme */}
                <div className="fixed top-10 left-10 opacity-30">
                    <div className="w-20 h-20 bg-primary/20 rounded-full animate-pulse beauty-glow" />
                </div>
                <div className="fixed bottom-10 right-10 opacity-30">
                    <div
                        className="w-16 h-16 bg-accent/20 rounded-full animate-pulse beauty-glow"
                        style={{ animationDelay: "1s" }}
                    />
                </div>
                <div className="fixed top-1/3 right-20 opacity-30">
                    <div
                        className="w-12 h-12 bg-secondary/20 rounded-full animate-pulse beauty-glow"
                        style={{ animationDelay: "2s" }}
                    />
                </div>
                <div className="fixed top-20 right-1/4 opacity-20">
                    <Sparkles className="h-6 w-6 text-primary animate-float" />
                </div>
                <div className="fixed bottom-20 left-1/4 opacity-20">
                    <div
                        className="w-8 h-8 bg-accent/30 rounded-full animate-pulse"
                        style={{ animationDelay: "1.5s" }}
                    />
                </div>
            </motion.div>
        </div>
    );
}
