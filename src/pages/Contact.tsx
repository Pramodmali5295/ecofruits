import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
    const { toast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        subject: "Bulk Order Inquiry",
        message: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // owner number: +91 9307623310
        const phoneNumber = "919307623310";
        const text = `*New Inquiry from Eco Castle WEBSITE*%0A---------------------------------------%0A*Name:* ${formData.fullName}%0A*Email:* ${formData.email}%0A*Subject:* ${formData.subject}%0A*Message:* ${formData.message}%0A---------------------------------------`;

        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${text}`;

        // Show success toast
        toast({
            title: "Inquiry Sent Successfully!",
            description: "We will get back to you shortly via WhatsApp/Email.",
        });

        // Open WhatsApp
        setTimeout(() => {
            window.open(whatsappUrl, "_blank");
            setIsSubmitting(false);
            setFormData({
                fullName: "",
                email: "",
                subject: "Bulk Order Inquiry",
                message: ""
            });
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-32 pb-16 bg-eco-dark text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]"></div>
                <div className="w-full px-6 md:px-10 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <p className="font-body text-sm tracking-[0.3em] uppercase text-eco-gold mb-4">Connect With Us</p>
                        <h1 className="font-display text-3xl md:text-6xl font-bold mb-6">Contact Our Export Team</h1>
                        <p className="font-body text-primary-foreground/60 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
                            Serving global markets with premium Indian produce. Reach out for custom export solutions, bulk inquiries, or partnership opportunities.
                        </p>
                    </motion.div>
                </div>
            </section>

            <section className="py-24 bg-eco-dark relative overflow-hidden">
                <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]"></div>
                <div className="w-full px-6 md:px-10 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16 items-start">

                        {/* Contact Info */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="space-y-12"
                        >
                            <div>
                                <h2 className="font-display text-3xl font-bold text-white mb-8">Get In Touch</h2>
                                <div className="space-y-8">
                                    <div className="flex items-start gap-6 group">
                                        <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center text-eco-gold shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                            <Mail size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-display text-lg font-bold text-white mb-1">Email Us</h4>
                                            <p className="font-body text-gray-400 italic mb-1 text-sm text-primary">Available 24x7 for global inquiries</p>
                                            <a href="mailto:yashwaghmare3310@gmail.com" className="font-body text-eco-gold font-semibold hover:underline">yashwaghmare3310@gmail.com</a>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-6 group">
                                        <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center text-eco-gold shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                            <Phone size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-display text-lg font-bold text-white mb-1">Call Our Export Desk</h4>
                                            <p className="font-body text-gray-400 italic mb-1 text-sm text-primary">Yash limbaji waghmare</p>
                                            <a href="tel:+919307623310" className="font-body text-eco-gold font-semibold hover:underline">+91 9307623310</a>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-6 group">
                                        <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center text-eco-gold shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                            <MapPin size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-display text-lg font-bold text-white mb-1">Headquarters</h4>
                                            <p className="font-body text-gray-400">Shop no. -----, Chavan Vasti, Alipur Road,<br />Barshi-413401, Maharashtra, India</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm">
                                <div className="flex items-center gap-3 mb-4 text-eco-gold">
                                    <Clock size={20} />
                                    <h4 className="font-display font-bold">Business Hours</h4>
                                </div>
                                <div className="space-y-4 font-body text-sm">
                                    <div className="flex justify-between items-center py-2 border-b border-white/5">
                                        <span className="text-gray-400">Operating Days:</span>
                                        <span className="text-white font-semibold">Monday - Sunday</span>
                                    </div>
                                    <div className="flex justify-between items-center py-2 border-b border-white/5">
                                        <span className="text-gray-400">Business Hours:</span>
                                        <span className="text-eco-gold font-bold italic text-lg">24x7 Support</span>
                                    </div>
                                    <p className="text-gray-500 text-xs italic">Serving global markets with round-the-clock export support.</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-2xl shadow-primary/5 border border-white/10"
                        >
                            <h3 className="font-display text-2xl font-bold text-white mb-8 text-center uppercase tracking-wider">Send Inquiry</h3>
                            <form className="space-y-6" onSubmit={handleSubmit}>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="font-body text-sm font-semibold text-gray-300 ml-1">Full Name</label>
                                        <input
                                            type="text"
                                            name="fullName"
                                            value={formData.fullName}
                                            onChange={handleChange}
                                            placeholder="John Doe"
                                            required
                                            className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 focus:ring-2 focus:ring-primary/20 text-white transition-all font-body outline-none placeholder:text-gray-500"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="font-body text-sm font-semibold text-gray-300 ml-1">Email Address</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="john@example.com"
                                            required
                                            className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 focus:ring-2 focus:ring-primary/20 text-white transition-all font-body outline-none placeholder:text-gray-500"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="font-body text-sm font-semibold text-gray-300 ml-1">Subject</label>
                                    <select
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 focus:ring-2 focus:ring-primary/20 text-white transition-all font-body outline-none appearance-none"
                                    >
                                        <option value="Bulk Order Inquiry" className="bg-eco-dark">Bulk Order Inquiry</option>
                                        <option value="Product Information" className="bg-eco-dark">Product Information</option>
                                        <option value="Export Partnership" className="bg-eco-dark">Export Partnership</option>
                                        <option value="Other" className="bg-eco-dark">Other</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="font-body text-sm font-semibold text-gray-300 ml-1">Message</label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows={5}
                                        placeholder="Describe your requirements in detail..."
                                        required
                                        className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 focus:ring-2 focus:ring-primary/20 text-white transition-all font-body outline-none resize-none placeholder:text-gray-500"
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-eco-gold text-white font-display font-bold py-5 rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-3 shadow-xl shadow-eco-gold/20 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <CheckCircle2 size={18} className="animate-bounce" />
                                            SENDING...
                                        </>
                                    ) : (
                                        <>
                                            <Send size={18} />
                                            SEND INQUIRY
                                        </>
                                    )}
                                </button>
                            </form>
                        </motion.div>

                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Contact;
