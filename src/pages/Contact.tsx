import { useEffect, useState, useRef } from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import { Send, MapPin, Phone, Mail, Clock, CheckCircle, ArrowRight, ArrowLeft, Calendar, Upload, Instagram } from "lucide-react";
import { InlineWidget } from "react-calendly";
import { z } from "zod";
import { toast } from "@/components/ui/sonner";
import emailjs from "@emailjs/browser";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Please enter a valid email").max(255),
  phone: z.string().optional(),
  eventDate: z
  .string()
  .optional()
  .refine(
    (date) => {
      if (!date) return true;
      const selected = new Date(date);
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      return selected >= tomorrow;
    },
    { message: "Please select a future date" }
  ),
  eventType: z.string().min(1, "Please select an event type"),
  location: z.string().optional(),
  guestCount: z.string().optional(),
  budgetRange: z.string().optional(),
  serviceType: z.string().optional(),
  referralSource: z.string().optional(),
  message: z.string().optional(),
  newsletter: z.boolean().optional(),
});

type FormData = z.infer<typeof formSchema>;

const eventTypes = [
  "Wedding",
  "Proposal",
  "Baby Shower",
  "Birthday",
  "Corporate Event",
  "Other"
];

const guestCounts = [
  "Under 50",
  "50-100",
  "100-200",
  "200-300",
  "300+"
];

const budgetRanges = [
  "$5,000 - $10,000",
  "$10,000 - $20,000",
  "$20,000 - $35,000",
  "$35,000 - $50,000",
  "$50,000+"
];

const serviceTypes = [
  "Month of Coordination",
  "Partial planning",
  "Full planning" 
];

const referralSources = [
  "Instagram",
  "Google",
  "Referral",
  "Wedding Show",
  "Pinterest",
  "Other"
];

const formSteps = [
  { id: 1, title: "Your Name", field: "name" },
  { id: 2, title: "Contact Info", field: "email" },
  { id: 3, title: "Event Date", field: "eventDate" },
  { id: 4, title: "Event Type", field: "eventType" },
  { id: 5, title: "Location", field: "location" },
  { id: 6, title: "Guest Count", field: "guestCount" },
  { id: 7, title: "Budget", field: "budgetRange" },
  { id: 8, title: "Service", field: "serviceType" },
  { id: 9, title: "How You Found Us", field: "referralSource" },
  { id: 10, title: "Your Vision", field: "message" },
  { id: 11, title: "Inspiration", field: "files" },
  { id: 12, title: "Newsletter", field: "newsletter" },
];

const Contact = () => {
  const location = useLocation();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState<Partial<FormData & { files?: FileList | null }>>({
    name: "",
    email: "",
    phone: "",
    eventDate: "",
    eventType: "",
    location: "",
    guestCount: "",
    budgetRange: "",
    serviceType: "",
    referralSource: "",
    message: "",
    files: null,
    newsletter: false,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  const validateCurrentStep = () => {
  const currentField = formSteps[currentStep]?.field;
  
  // Skip validation for fields not in schema
  if (!currentField || currentField === "files" || currentField === "newsletter") {
    return true;
  }

  try {
    const fieldSchema = formSchema.shape[currentField as keyof typeof formSchema.shape];
    if (fieldSchema) {
      fieldSchema.parse(formData[currentField as keyof FormData]);
      setErrors((prev) => ({ ...prev, [currentField]: undefined }));
      return true;
    }
  } catch (error) {
    if (error instanceof z.ZodError) {
      setErrors((prev) => ({ ...prev, [currentField]: error.errors[0].message }));
      return false;
    }
  }
  return true;
};

const calendlyRef = useRef<HTMLDivElement | null>(null);


  const handleNext = () => {
    if (validateCurrentStep() && currentStep < formSteps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSubmit = async () => {
  try {
    const { files, ...validationData } = formData;

    // Validate form
    formSchema.parse(validationData);

    await emailjs.send(
      "service_i2qmvx6",
      "template_92k7ufm",
      {
        name: formData.name,
        email: formData.email,
        phone: formData.phone || "Not provided",
        eventDate: formData.eventDate || "Not specified",
        eventType: formData.eventType,
        location: formData.location || "Not specified",
        guestCount: formData.guestCount || "Not specified",
        budgetRange: formData.budgetRange || "Not specified",
        serviceType: formData.serviceType || "Not specified",
        referralSource: formData.referralSource || "Not specified",
        message: formData.message || "No message provided",
        newsletter: formData.newsletter ? "Subscribed" : "Not Subscribed",
      },
      "5-WEPuxnx9PqF5QEu"
    );

    setIsSubmitted(true);
    toast.success("Thank you! We'll be in touch within 24 hours.");

  } catch (error) {
    console.error(error);
    toast.error("Something went wrong. Please try again.");
  }
};



  const updateField = (field: keyof (FormData & { files?: FileList | null }), value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minEventDate = tomorrow.toISOString().split("T")[0];


  const progressPercentage = ((currentStep + 1) / formSteps.length) * 100;

  return (
    <div className="relative min-h-screen">
      <div className="noise-overlay" />
      <Navigation />

      <main>
        {/* Hero */}
        <section className="relative py-32 lg:py-40 bg-honey-teal overflow-hidden lg:ml-20">
          <div className="absolute inset-0 botanical-bg opacity-10" />
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 text-center">
            <motion.span
              className="text-honey-gold text-sm tracking-[0.3em] uppercase font-medium"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Get in Touch
            </motion.span>
            <motion.h1
              className="font-display text-8xl md:text-8xl text-honey-cream mt-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              The <span className="text-honey-gold italic">Golden</span> Inquiry
            </motion.h1>
            <motion.p
              className="text-honey-cream/70 text-lg max-w-2xl mx-auto mt-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Every extraordinary celebration begins with a conversation. Share
              your vision with us.
            </motion.p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-24 lg:py-32 bg-honey-cream lg:ml-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-display text-4xl md:text-5xl text-honey-teal mb-8 leading-tight">
                  Let's Create{" "}
                  <span className="text-honey-gold italic">Magic</span>
                </h2>

                <div className="space-y-6 mb-12">
                  <div className="flex items-start gap-4"></div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 hexagon bg-honey-gold/10 flex items-center justify-center flex-shrink-0">
                      <Instagram className="text-honey-gold" size={20} />
                    </div>
                    <div>
                      <h3 className="font-medium text-honey-teal">
                        Visit Our Instagram
                      </h3>
                      <p className="text-muted-foreground">@honeytouchevents</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 hexagon bg-honey-gold/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="text-honey-gold" size={20} />
                    </div>
                    <div>
                      <h3 className="font-medium text-honey-teal">Email Us</h3>
                      <p className="text-muted-foreground">
                        info@honeytouchevents.com
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Progressive Form */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="glass-card rounded-xl p-8 lg:p-12">
                  {!isSubmitted ? (
                    <>
                      {/* Progress Bar */}
                      <div className="relative h-1 bg-honey-gold/20 rounded-full mb-8 overflow-hidden">
                        <motion.div
                          className="absolute inset-y-0 left-0 bg-gradient-honey rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${progressPercentage}%` }}
                          transition={{ duration: 0.5 }}
                        />
                      </div>

                      <AnimatePresence mode="wait">
                        <motion.div
                          key={currentStep}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.3 }}
                          className="min-h-[200px]"
                        >
                          {/* Step 0: Name */}
                          {currentStep === 0 && (
                            <div>
                              <h3 className="font-display text-2xl text-honey-teal mb-6">
                                What's your name?
                              </h3>
                              <input
                                type="text"
                                placeholder="Your full name"
                                value={formData.name}
                                onChange={(e) =>
                                  updateField("name", e.target.value)
                                }
                                className="w-full px-4 py-4 border-2 border-honey-gold/30 rounded-lg bg-transparent text-honey-teal placeholder:text-muted-foreground focus:border-honey-gold focus:outline-none transition-colors text-lg"
                              />
                              {errors.name && (
                                <p className="text-destructive text-sm mt-2">
                                  {errors.name}
                                </p>
                              )}
                            </div>
                          )}

                          {/* Step 1: Email & Phone */}
                          {currentStep === 1 && (
                            <div>
                              <h3 className="font-display text-2xl text-honey-teal mb-6">
                                How can we reach you?
                              </h3>
                              <input
                                type="email"
                                placeholder="Your email address"
                                value={formData.email}
                                onChange={(e) =>
                                  updateField("email", e.target.value)
                                }
                                className="w-full px-4 py-4 border-2 border-honey-gold/30 rounded-lg bg-transparent text-honey-teal placeholder:text-muted-foreground focus:border-honey-gold focus:outline-none transition-colors text-lg mb-4"
                              />
                              {errors.email && (
                                <p className="text-destructive text-sm mt-2">
                                  {errors.email}
                                </p>
                              )}
                              <input
                                type="tel"
                                placeholder="Phone number (optional)"
                                value={formData.phone}
                                onChange={(e) =>
                                  updateField("phone", e.target.value)
                                }
                                className="w-full px-4 py-4 border-2 border-honey-gold/30 rounded-lg bg-transparent text-honey-teal placeholder:text-muted-foreground focus:border-honey-gold focus:outline-none transition-colors text-lg"
                              />
                            </div>
                          )}

                          {/* Step 2: Event Date */}
                          {currentStep === 2 && (
                            <div>
                              <h3 className="font-display text-2xl text-honey-teal mb-6">
                                When's the big day?
                              </h3>
                              <div className="relative">
                                <input
                                  type="date"
                                  value={formData.eventDate}
                                  min={minEventDate}
                                  onChange={(e) =>
                                    updateField("eventDate", e.target.value)
                                  }
                                  className="w-full px-4 py-4 border-2 border-honey-gold/30 rounded-lg bg-transparent text-honey-teal placeholder:text-muted-foreground focus:border-honey-gold focus:outline-none transition-colors text-lg"
                                />

                                <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 text-honey-gold w-5 h-5 pointer-events-none" />
                              </div>
                            </div>
                          )}

                          {/* Step 3: Event Type */}
                          {currentStep === 3 && (
                            <div>
                              <h3 className="font-display text-2xl text-honey-teal mb-6">
                                What are we celebrating?
                              </h3>
                              <div className="grid grid-cols-2 gap-3">
                                {eventTypes.map((type) => (
                                  <button
                                    key={type}
                                    onClick={() =>
                                      updateField("eventType", type)
                                    }
                                    className={`px-4 py-3 rounded-lg border-2 transition-all text-left ${
                                      formData.eventType === type
                                        ? "border-honey-gold bg-honey-gold/10 text-honey-teal"
                                        : "border-honey-gold/30 text-muted-foreground hover:border-honey-gold"
                                    }`}
                                  >
                                    {type}
                                  </button>
                                ))}
                              </div>
                              {errors.eventType && (
                                <p className="text-destructive text-sm mt-2">
                                  {errors.eventType}
                                </p>
                              )}
                            </div>
                          )}

                          {/* Step 4: Location */}
                          {currentStep === 4 && (
                            <div>
                              <h3 className="font-display text-2xl text-honey-teal mb-6">
                                Where will it take place?
                              </h3>
                              <input
                                type="text"
                                placeholder="Venue name or location (if known)"
                                value={formData.location}
                                onChange={(e) =>
                                  updateField("location", e.target.value)
                                }
                                className="w-full px-4 py-4 border-2 border-honey-gold/30 rounded-lg bg-transparent text-honey-teal placeholder:text-muted-foreground focus:border-honey-gold focus:outline-none transition-colors text-lg"
                              />
                            </div>
                          )}

                          {/* Step 5: Guest Count */}
                          {currentStep === 5 && (
                            <div>
                              <h3 className="font-display text-2xl text-honey-teal mb-6">
                                How many guests?
                              </h3>
                              <div className="grid grid-cols-2 gap-3">
                                {guestCounts.map((count) => (
                                  <button
                                    key={count}
                                    onClick={() =>
                                      updateField("guestCount", count)
                                    }
                                    className={`px-4 py-3 rounded-lg border-2 transition-all text-center ${
                                      formData.guestCount === count
                                        ? "border-honey-gold bg-honey-gold/10 text-honey-teal"
                                        : "border-honey-gold/30 text-muted-foreground hover:border-honey-gold"
                                    }`}
                                  >
                                    {count}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Step 6: Budget Range */}
                          {currentStep === 6 && (
                            <div>
                              <h3 className="font-display text-2xl text-honey-teal mb-6">
                                What's your budget range?
                              </h3>
                              <div className="space-y-3">
                                {budgetRanges.map((range) => (
                                  <button
                                    key={range}
                                    onClick={() =>
                                      updateField("budgetRange", range)
                                    }
                                    className={`w-full px-4 py-3 rounded-lg border-2 transition-all text-left ${
                                      formData.budgetRange === range
                                        ? "border-honey-gold bg-honey-gold/10 text-honey-teal"
                                        : "border-honey-gold/30 text-muted-foreground hover:border-honey-gold"
                                    }`}
                                  >
                                    {range}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Step 7: Service Type */}
                          {currentStep === 7 && (
                            <div>
                              <h3 className="font-display text-2xl text-honey-teal mb-6">
                                What service do you need?
                              </h3>
                              <div className="space-y-3">
                                {serviceTypes.map((service) => (
                                  <button
                                    key={service}
                                    onClick={() =>
                                      updateField("serviceType", service)
                                    }
                                    className={`w-full px-4 py-3 rounded-lg border-2 transition-all text-left ${
                                      formData.serviceType === service
                                        ? "border-honey-gold bg-honey-gold/10 text-honey-teal"
                                        : "border-honey-gold/30 text-muted-foreground hover:border-honey-gold"
                                    }`}
                                  >
                                    {service}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Step 8: Referral Source */}
                          {currentStep === 8 && (
                            <div>
                              <h3 className="font-display text-2xl text-honey-teal mb-6">
                                How did you discover us?
                              </h3>
                              <div className="grid grid-cols-2 gap-3">
                                {referralSources.map((source) => (
                                  <button
                                    key={source}
                                    onClick={() =>
                                      updateField("referralSource", source)
                                    }
                                    className={`px-4 py-3 rounded-lg border-2 transition-all text-left ${
                                      formData.referralSource === source
                                        ? "border-honey-gold bg-honey-gold/10 text-honey-teal"
                                        : "border-honey-gold/30 text-muted-foreground hover:border-honey-gold"
                                    }`}
                                  >
                                    {source}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Step 9: Message/Vision */}
                          {currentStep === 9 && (
                            <div>
                              <h3 className="font-display text-2xl text-honey-teal mb-6">
                                Tell us about your vision
                              </h3>
                              <textarea
                                placeholder="Share your dreams for this celebration..."
                                value={formData.message}
                                onChange={(e) =>
                                  updateField("message", e.target.value)
                                }
                                rows={6}
                                className="w-full px-4 py-4 border-2 border-honey-gold/30 rounded-lg bg-transparent text-honey-teal placeholder:text-muted-foreground focus:border-honey-gold focus:outline-none transition-colors resize-none"
                              />
                              {errors.message && (
                                <p className="text-destructive text-sm mt-2">
                                  {errors.message}
                                </p>
                              )}
                            </div>
                          )}

                          {/* Step 10: File Upload */}
                          {currentStep === 10 && (
                            <div>
                              <h3 className="font-display text-2xl text-honey-teal mb-6">
                                Share your inspiration
                              </h3>

                              <div className="border-2 border-dashed border-honey-gold/30 rounded-lg p-8 text-center hover:border-honey-gold transition-colors cursor-pointer">
                                <input
                                  type="file"
                                  multiple
                                  accept="image/*"
                                  onChange={(e) =>
                                    updateField("files", e.target.files)
                                  }
                                  className="hidden"
                                  id="file-upload"
                                />

                                <label
                                  htmlFor="file-upload"
                                  className="cursor-pointer block"
                                >
                                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-honey-gold/10 flex items-center justify-center">
                                    <Upload className="w-8 h-8 text-honey-gold" />
                                  </div>

                                  {formData.files &&
                                  formData.files.length > 0 ? (
                                    <>
                                      <p className="text-honey-teal font-medium mb-1">
                                        {formData.files.length} image
                                        {formData.files.length > 1
                                          ? "s"
                                          : ""}{" "}
                                        selected
                                      </p>

                                      <ul className="text-sm text-muted-foreground space-y-1 mt-2">
                                        {Array.from(formData.files).map(
                                          (file, index) => (
                                            <li
                                              key={index}
                                              className="truncate"
                                            >
                                              {file.name}
                                            </li>
                                          ),
                                        )}
                                      </ul>
                                    </>
                                  ) : (
                                    <>
                                      <p className="text-honey-teal font-medium mb-2">
                                        Upload inspiration images
                                      </p>
                                      <p className="text-muted-foreground text-sm">
                                        Drag & drop or click to browse
                                      </p>
                                    </>
                                  )}
                                </label>
                              </div>
                            </div>
                          )}

                          {/* Step 11: Newsletter */}
                          {currentStep === 11 && (
                            <div>
                              <h3 className="font-display text-2xl text-honey-teal mb-6">
                                Stay connected
                              </h3>
                              <label className="flex items-start gap-3 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={formData.newsletter}
                                  onChange={(e) =>
                                    updateField("newsletter", e.target.checked)
                                  }
                                  className="mt-1 w-5 h-5 rounded border-2 border-honey-gold/30 text-honey-gold focus:ring-honey-gold focus:ring-offset-0"
                                />
                                <span className="text-honey-teal">
                                  Subscribe to our newsletter for planning tips,
                                  inspiration, and exclusive updates
                                </span>
                              </label>
                            </div>
                          )}
                        </motion.div>
                      </AnimatePresence>

                      {/* Navigation */}
                      <div className="flex justify-between mt-8">
                        <button
                          onClick={handlePrev}
                          className={`flex items-center gap-2 text-muted-foreground hover:text-honey-teal transition-colors ${
                            currentStep === 0 ? "invisible" : ""
                          }`}
                        >
                          <ArrowLeft size={18} />
                          Back
                        </button>

                        {currentStep < formSteps.length - 1 ? (
                          <motion.button
                            onClick={handleNext}
                            className="btn-honey flex items-center gap-2"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            Continue
                            <ArrowRight size={18} />
                          </motion.button>
                        ) : (
                          <motion.button
                            onClick={handleSubmit}
                            className="btn-honey flex items-center gap-2"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <Send size={18} />
                            Send Message
                          </motion.button>
                        )}
                      </div>
                    </>
                  ) : (
                    <motion.div
                      className="text-center py-12"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                    >
                      <motion.div
                        className="w-20 h-20 mx-auto mb-6 rounded-full bg-honey-gold/20 flex items-center justify-center"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: "spring" }}
                      >
                        <CheckCircle className="text-honey-gold" size={40} />
                      </motion.div>

                      <h3 className="font-display text-2xl text-honey-teal mb-4">
                        Thank You!
                      </h3>

                      <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                        Your message has been received. Let’s schedule your
                        consultation to bring your vision to life.
                      </p>

                      {/* 👉 Scroll to Calendly Button */}
                      <motion.button
                        onClick={() =>
                          calendlyRef.current?.scrollIntoView({
                            behavior: "smooth",
                            block: "start",
                          })
                        }
                        className="btn-honey inline-flex items-center gap-2 mx-auto"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Book Your Consultation
                        <Calendar size={18} />
                      </motion.button>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Calendly Section */}
        <section
          ref={calendlyRef}
          className="py-24 lg:py-32 bg-honey-teal lg:ml-20 relative overflow-hidden"
        >
          <div className="absolute inset-0 botanical-bg opacity-5" />

          <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-12">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-honey-gold text-sm tracking-[0.3em] uppercase font-medium">
                Book Your Moment
              </span>

              <h2 className="font-display text-6xl md:text-7xl text-honey-cream mt-4">
                Schedule a{" "}
                <span className="text-honey-gold italic">Consultation</span>
              </h2>

              <p className="text-honey-cream/70 text-lg max-w-2xl mx-auto mt-4">
                Ready to begin planning your extraordinary celebration? Choose a
                time that works best for you.
              </p>
            </motion.div>

            {/* Calendly Embed */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              {/* Decorative Frames */}
              <div className="absolute -inset-4 border-2 border-honey-gold/20 rounded-2xl pointer-events-none" />
              <div className="absolute -inset-8 border border-honey-gold/10 rounded-3xl pointer-events-none" />

              {/* Corner Accents */}
              <div className="absolute -top-6 -left-6 w-12 h-12 border-t-2 border-l-2 border-honey-gold/40 rounded-tl-xl pointer-events-none" />
              <div className="absolute -top-6 -right-6 w-12 h-12 border-t-2 border-r-2 border-honey-gold/40 rounded-tr-xl pointer-events-none" />
              <div className="absolute -bottom-6 -left-6 w-12 h-12 border-b-2 border-l-2 border-honey-gold/40 rounded-bl-xl pointer-events-none" />
              <div className="absolute -bottom-6 -right-6 w-12 h-12 border-b-2 border-r-2 border-honey-gold/40 rounded-br-xl pointer-events-none" />

              {/* Glass Card */}
              <div className="glass-card rounded-xl overflow-hidden relative">
                <div
                  id="calendly-embed"
                  className="h-[650px] w-full bg-honey-cream/5"
                >
                  <InlineWidget
                    url="https://calendly.com/honeytouchevents-info"
                    styles={{ width: "100%", height: "100%" }}
                    pageSettings={{
                      hideLandingPageDetails: true,
                      primaryColor: "DDB980",
                    }}
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;