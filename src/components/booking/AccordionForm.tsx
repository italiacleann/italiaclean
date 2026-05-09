import { useState, useRef } from "react";
import { Steps, Button, Card, Modal, Typography, Space, Tag } from "antd";
import {
  CheckCircleFilled,
  LoadingOutlined,
  ExclamationCircleOutlined,
  ClockCircleOutlined,
  DollarOutlined,
  FileProtectOutlined,
  RocketOutlined,
  SafetyCertificateOutlined,
  PhoneOutlined,
  SmileOutlined,
  CheckOutlined,
} from "@ant-design/icons";
import { ServiceCards } from "./ServiceCards";
import { PropertyDetails } from "./PropertyDetails";
import { CommercialPropertyDetails } from "./CommercialPropertyDetails";
import { EOLGuidance } from "./EOLGuidance";
import { ContactSchedule } from "./ContactSchedule";
import { PriceSummary } from "./PriceSummary";
import { TrustBadges } from "./TrustBadges";
import { ConfirmationScreen } from "./ConfirmationScreen";
import { PromoPopup } from "./PromoPopup";
import {
  initialFormState,
  serviceCategories,
  calculateTotalPrice,
  isSixPlusBedroomQuoteOnly,
  bedroomOptions,
  extraServices,
  getActiveBundle,
  type InstantQuoteFormState,
  type ServiceType,
} from "@/lib/pricing-data";

const { Text, Title } = Typography;

interface AccordionSection {
  id: number;
  title: string;
  subtitle: string;
  isComplete: (state: InstantQuoteFormState) => boolean;
  shouldShow: (state: InstantQuoteFormState) => boolean;
}

const getSelectedServiceMode = (state: InstantQuoteFormState) => {
  const svc = serviceCategories.find((s) => s.id === state.selectedService);
  return svc?.pricingMode || null;
};

const sections: AccordionSection[] = [
  {
    id: 0,
    title: "Select Your Service",
    subtitle: "Choose what you need",
    isComplete: (state) => state.selectedService !== null,
    shouldShow: () => true,
  },
  {
    id: 1,
    title: "Property Details",
    subtitle: "Tell us about your property",
    isComplete: (state) => {
      if (state.selectedService === "commercial") {
        // Commercial-specific validation - only property type is required
        // Building type, rooms, and area are optional
        return state.commercialPropertyType !== "";
      }
      // Residential validation
      return (
        state.propertyType !== "" &&
        state.bedrooms > 0 &&
        (state.selectedService !== "end-of-lease" || state.furnished !== null)
      );
    },
    shouldShow: (state) => {
      const mode = getSelectedServiceMode(state);
      // Show for commercial (custom form) and instant pricing services
      // Hide for other quote-only services (carpet, window, pressure, solar, tile-grout)
      if (state.selectedService === "commercial") return true;
      return mode !== "quote-only";
    },
  },
  {
    id: 2,
    title: "Add Extras",
    subtitle: "Customize your clean",
    isComplete: () => true, // Optional section
    shouldShow: (state) => {
      const mode = getSelectedServiceMode(state);
      // Hide for commercial and quote-only services
      if (state.selectedService === "commercial") return false;
      if (mode === "quote-only") return false;
      // Hide extras for 6+ bedrooms (goes to quote flow)
      if (isSixPlusBedroomQuoteOnly(state.selectedService, state.bedrooms)) return false;
      return true;
    },
  },
  {
    id: 3,
    title: "Schedule & Contact",
    subtitle: "When should we come?",
    isComplete: (state) =>
      state.firstName.trim() !== "" &&
      state.lastName.trim() !== "" &&
      state.email.includes("@") &&
      state.phone.length >= 8 &&
      state.address.trim() !== "" &&
      state.suburb.trim() !== "" &&
      state.postcode.length === 4 &&
      (state.preferredDate !== null || state.sameDayBooking) &&
      state.preferredTime !== "" &&
      state.agreedToTerms,
    shouldShow: () => true,
  },
];

interface AccordionFormProps {
  onSubmit: (state: InstantQuoteFormState) => Promise<string>;
  initialService?: ServiceType;
  /** Hide the service selection step (step 0). Use on landing pages where service is pre-selected. */
  hideServiceSelection?: boolean;
  /** Show the exit-intent promo popup. Defaults to true. */
  showPromoPopup?: boolean;
  /** Hide price until user clicks "Get My Instant Quote". Used on Google Ads landing pages. */
  quoteRevealMode?: boolean;
}

export function AccordionForm({ onSubmit, initialService, hideServiceSelection, showPromoPopup = true, quoteRevealMode }: AccordionFormProps) {
  const [formState, setFormState] = useState<InstantQuoteFormState>(() =>
    initialService
      ? { ...initialFormState, selectedService: initialService, currentSection: 1 }
      : initialFormState
  );
  const [bookingId, setBookingId] = useState<string>("");
  const [pendingService, setPendingService] = useState<ServiceType | null>(null);
  const [priceRevealed, setPriceRevealed] = useState(!quoteRevealMode);
  const priceRevealRef = useRef<HTMLDivElement | null>(null);

  // Refs for scrolling to section tops
  const sectionRefs = useRef<Record<number, HTMLDivElement | null>>({});

  // Scroll to a section — called only from explicit user actions, never reactively
  const scrollToSection = (sectionId: number) => {
    setTimeout(() => {
      sectionRefs.current[sectionId]?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 150);
  };

  const updateFormState = (updates: Partial<InstantQuoteFormState>) => {
    setFormState((prev) => ({ ...prev, ...updates }));
  };

  const hasFormData = (): boolean => {
    return (
      formState.propertyType !== "" ||
      formState.bedrooms > 0 ||
      formState.bathrooms > 0 ||
      formState.furnished !== null ||
      formState.commercialPropertyType !== "" ||
      formState.numberOfRooms > 0 ||
      formState.approximateArea !== "" ||
      formState.buildingType !== "" ||
      Object.keys(formState.selectedExtras).length > 0 ||
      formState.bundleSelected ||
      formState.firstName.trim() !== "" ||
      formState.lastName.trim() !== "" ||
      formState.email.trim() !== "" ||
      formState.phone.trim() !== "" ||
      formState.address.trim() !== "" ||
      formState.preferredDate !== null
    );
  };

  const handleServiceSelect = (serviceId: ServiceType) => {
    if (serviceId === formState.selectedService) return;

    if (formState.selectedService !== null && hasFormData()) {
      setPendingService(serviceId);
      Modal.confirm({
        title: "Change Service?",
        icon: <ExclamationCircleOutlined style={{ color: "#FFC857" }} />,
        content:
          "Switching to a different service will reset your current selections including property details, extras, and contact information.",
        okText: "Change Service",
        cancelText: "Keep Current",
        okButtonProps: { style: { background: "#1F7A63", borderColor: "#1F7A63" } },
        onOk: () => {
          setFormState({
            ...initialFormState,
            selectedService: serviceId,
            currentSection: 1,
          });
          setPendingService(null);
          scrollToSection(1);
        },
        onCancel: () => {
          setPendingService(null);
        },
      });
      return;
    }

    updateFormState({ selectedService: serviceId });
    setTimeout(() => {
      updateFormState({ currentSection: 1 });
      scrollToSection(1);
    }, 300);
  };

  const getVisibleSections = () =>
    sections.filter((s) => {
      if (hideServiceSelection && s.id === 0) return false;
      return s.shouldShow(formState);
    });

  const handleSectionToggle = (sectionId: number) => {
    // Get visible sections
    const visibleSections = getVisibleSections();
    const sectionIndex = visibleSections.findIndex((s) => s.id === sectionId);

    // In quoteRevealMode, block opening Contact section until price is revealed
    if (quoteRevealMode && sectionId === 3 && !priceRevealed) return;

    // Can only open sections if previous visible ones are complete
    if (sectionIndex > 0) {
      const prevSection = visibleSections[sectionIndex - 1];
      if (!prevSection.isComplete(formState)) return;
    }

    const isOpening = formState.currentSection !== sectionId;
    updateFormState({
      currentSection: isOpening ? sectionId : -1,
    });
    if (isOpening) scrollToSection(sectionId);
  };

  const handleContinue = () => {
    const visibleSections = getVisibleSections();
    const currentIdx = visibleSections.findIndex((s) => s.id === formState.currentSection);
    if (currentIdx < visibleSections.length - 1) {
      const nextSectionId = visibleSections[currentIdx + 1].id;
      updateFormState({ currentSection: nextSectionId });
      scrollToSection(nextSectionId);
    }
  };

  const handleSubmit = async () => {
    const visibleSections = getVisibleSections();
    const allComplete = visibleSections.every((s) => s.isComplete(formState));
    if (!allComplete) {
      const incompleteSection = visibleSections.find((s) => !s.isComplete(formState));
      if (incompleteSection) updateFormState({ currentSection: incompleteSection.id });
      return;
    }

    updateFormState({ isSubmitting: true });
    try {
      const id = await onSubmit(formState);
      setBookingId(id);
      updateFormState({ isSubmitting: false, isComplete: true });
    } catch {
      updateFormState({ isSubmitting: false });
    }
  };

  const handleReset = () => {
    setFormState(initialFormState);
    setBookingId("");
  };

  const handlePromoCodeGenerated = (code: string) => {
    updateFormState({ promoCode: code, promoValidated: true });
  };

  const selectedService = serviceCategories.find((s) => s.id === formState.selectedService);
  const isServiceQuoteOnly = selectedService?.pricingMode === "quote-only";
  const isSixPlusQuoteFlow = isSixPlusBedroomQuoteOnly(formState.selectedService, formState.bedrooms);
  const isQuoteOnly = isServiceQuoteOnly || isSixPlusQuoteFlow;
  const isCommercial = formState.selectedService === "commercial";
  const isEOL = formState.selectedService === "end-of-lease";

  if (formState.isComplete && bookingId) {
    return <ConfirmationScreen formState={formState} bookingId={bookingId} onReset={handleReset} />;
  }

  const pricing = calculateTotalPrice(formState, bedroomOptions, extraServices, getActiveBundle(formState.furnished, formState.selectedService));
  const visibleSections = sections.filter((s) => {
    if (hideServiceSelection && s.id === 0) return false;
    return s.shouldShow(formState);
  });
  const canSubmit = visibleSections.every((s) => s.isComplete(formState));

  // Build Steps items
  const stepsItems = visibleSections.map((section) => {
    const isComplete = section.isComplete(formState);
    const isActive = formState.currentSection === section.id;
    return {
      title: section.title,
      description: section.subtitle,
      status: (isComplete && !isActive ? "finish" : isActive ? "process" : "wait") as "finish" | "process" | "wait",
    };
  });

  // Determine submit button text
  const getSubmitText = () => {
    if (formState.isSubmitting) return "Submitting...";
    if (isCommercial || isQuoteOnly) return "Submit for Final Quote";
    return `Confirm Booking - $${pricing.total}`;
  };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(180deg, #FAFAFA 0%, #F3F4F6 100%)", overflowY: "auto" }}>
      <div className="px-2 sm:px-4" style={{ maxWidth: 1200, margin: "0 auto", paddingTop: 24, paddingBottom: 24 }}>
        {/* Hero Banner */}
        <div
          style={{
            background: "linear-gradient(135deg, #1F7A63 0%, #1F7A63 50%, #34D399 100%)",
            borderRadius: 16,
            padding: "32px 28px",
            marginBottom: 20,
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Decorative circles */}
          <div
            style={{
              position: "absolute",
              top: -30,
              right: -30,
              width: 120,
              height: 120,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.08)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: -20,
              right: 80,
              width: 80,
              height: 80,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.06)",
            }}
          />
          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <Tag
                style={{
                  background: "rgba(255,255,255,0.2)",
                  border: "1px solid rgba(255,255,255,0.3)",
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: 13,
                  borderRadius: 20,
                  padding: "3px 14px",
                }}
              >
                <DollarOutlined /> FREE QUOTE
              </Tag>
              <Tag
                style={{
                  background: "rgba(255,255,255,0.2)",
                  border: "1px solid rgba(255,255,255,0.3)",
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: 13,
                  borderRadius: 20,
                  padding: "3px 14px",
                }}
              >
                <ClockCircleOutlined /> 2 MIN
              </Tag>
            </div>
            <Title level={3} style={{ color: "#fff", margin: "0 0 6px 0", fontWeight: 700 }}>
              Get Your Free Quote Instantly
            </Title>
            <Text style={{ color: "rgba(255,255,255,0.9)", fontSize: 16, display: "block", marginBottom: 16, lineHeight: "1.5" }}>
              No payment required. See your price, review it, and only pay when you're ready.
            </Text>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
              {[
                { icon: <FileProtectOutlined />, text: "No obligation" },
                { icon: <RocketOutlined />, text: "Instant pricing" },
                { icon: <SafetyCertificateOutlined />, text: "100% guaranteed" },
              ].map((item) => (
                <div
                  key={item.text}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    color: "rgba(255,255,255,0.95)",
                    fontSize: 14,
                    fontWeight: 500,
                  }}
                >
                  <CheckOutlined style={{ fontSize: 12 }} />
                  {item.text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <TrustBadges className="" />

        <div style={{ marginTop: 24, display: "flex", gap: 28 }}>
          {/* Main Form */}
          <div style={{ flex: 1, minWidth: 0 }}>
            {/* Steps Progress (desktop) */}
            <div className="hidden lg:block" style={{ marginBottom: 24 }}>
              <Steps
                current={visibleSections.findIndex((s) => s.id === formState.currentSection)}
                items={stepsItems}
                size="small"
                style={{ marginBottom: 8 }}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {visibleSections.map((section, index) => {
                const isOpen = formState.currentSection === section.id;
                const isComplete = section.isComplete(formState);
                const canOpen = index === 0 || visibleSections[index - 1].isComplete(formState);

                return (
                  <div
                    key={section.id}
                    ref={(el) => { sectionRefs.current[section.id] = el; }}
                    style={{ scrollMarginTop: 16 }}
                  >
                  <Card
                    style={{
                      borderRadius: 12,
                      borderColor: isOpen ? "#A7F3D0" : undefined,
                      boxShadow: isOpen ? "0 0 0 2px rgba(16, 185, 129, 0.15)" : undefined,
                      overflow: "hidden",
                      transition: "all 0.3s",
                    }}
                    styles={{ body: { padding: 0 } }}
                  >
                    {/* Section Header */}
                    <div
                      onClick={() => canOpen && handleSectionToggle(section.id)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "18px 24px",
                        cursor: canOpen ? "pointer" : "not-allowed",
                        opacity: canOpen ? 1 : 0.5,
                        transition: "background 0.2s",
                        background: isOpen ? "#FAFFFE" : undefined,
                      }}
                      onMouseEnter={(e) => {
                        if (canOpen) (e.currentTarget as HTMLElement).style.background = "#F9FAFB";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.background = isOpen ? "#FAFFFE" : "";
                      }}
                    >
                      <Space size={12}>
                        <div
                          style={{
                            width: 36,
                            height: 36,
                            borderRadius: "50%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontWeight: 600,
                            fontSize: 15,
                            background: isComplete || isOpen ? "#1F7A63" : "#E5E7EB",
                            color: isComplete || isOpen ? "#fff" : "#6B7280",
                            transition: "all 0.2s",
                          }}
                        >
                          {isComplete ? (
                            <CheckCircleFilled style={{ fontSize: 16 }} />
                          ) : (
                            index + 1
                          )}
                        </div>
                        <div>
                          <Text strong style={{ display: "block", fontSize: 17 }}>
                            {section.title}
                          </Text>
                          <Text type="secondary" style={{ fontSize: 14 }}>
                            {section.subtitle}
                          </Text>
                        </div>
                      </Space>
                      <span
                        style={{
                          transform: isOpen ? "rotate(180deg)" : "rotate(0)",
                          transition: "transform 0.3s",
                          fontSize: 12,
                          color: "#9CA3AF",
                        }}
                      >
                        &#9660;
                      </span>
                    </div>

                    {/* Section Content */}
                    {isOpen && (
                      <div style={{ padding: "0 24px 24px", borderTop: "1px solid #F3F4F6" }}>
                        <div style={{ paddingTop: 20 }}>
                          {/* Service Selection */}
                          {section.id === 0 && (
                            <ServiceCards
                              selectedService={formState.selectedService}
                              onServiceSelect={handleServiceSelect}
                            />
                          )}

                          {/* Property Details - Residential or Commercial */}
                          {section.id === 1 && isCommercial && (
                            <CommercialPropertyDetails
                              formState={formState}
                              onUpdate={updateFormState}
                            />
                          )}
                          {section.id === 1 && !isCommercial && !isServiceQuoteOnly && (
                            <PropertyDetails
                              formState={formState}
                              onUpdate={updateFormState}
                              showFurnished={isEOL}
                              selectedService={formState.selectedService}
                            />
                          )}

                          {/* Extras */}
                          {section.id === 2 && (
                            <EOLGuidance
                              formState={formState}
                              onUpdate={updateFormState}
                            />
                          )}

                          {/* Contact & Schedule */}
                          {section.id === 3 && (
                            <>
                              <ContactSchedule
                                formState={formState}
                                onUpdate={updateFormState}
                                hidePromoCode={!showPromoPopup}
                              />

                              {/* Price Confidence Card */}
                              {!isServiceQuoteOnly && !isCommercial && (
                                <div
                                  style={{
                                    marginTop: 20,
                                    padding: "16px 18px",
                                    background: "#F0FDF4",
                                    borderRadius: 12,
                                    border: "1.5px solid #D1FAE5",
                                  }}
                                >
                                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                                    <SafetyCertificateOutlined style={{ fontSize: 17, color: "#1F7A63" }} />
                                    <Text strong style={{ fontSize: 14, color: "#065F46" }}>
                                      Your Price, Confirmed
                                    </Text>
                                  </div>
                                  <Text style={{ fontSize: 14, color: "#166B54", lineHeight: "1.6", display: "block" }}>
                                    This quote is based on our standard cleaning checklist for properties in normal condition — for 95% of bookings, this is exactly what you'll pay.
                                  </Text>
                                  <Text style={{ fontSize: 14, color: "#166B54", lineHeight: "1.6", display: "block", marginTop: 6 }}>
                                    We'll give you a quick confirmation call to finalise details and ensure a smooth experience. No surprises.
                                  </Text>
                                  {isEOL && (
                                    <Text style={{ fontSize: 14, color: "#166B54", lineHeight: "1.6", display: "block", marginTop: 6 }}>
                                      Your bond back guarantee applies to all items listed in the What's Included checklist above.
                                    </Text>
                                  )}
                                </div>
                              )}
                            </>
                          )}

                          {/* Continue Button (inside section) */}
                          {section.id < visibleSections[visibleSections.length - 1].id && (
                            <div style={{ marginTop: 24, paddingTop: 16, borderTop: "1px solid #F3F4F6" }}>
                              {quoteRevealMode && section.id === 2 && !priceRevealed ? (
                                <Button
                                  type="primary"
                                  onClick={() => {
                                    setPriceRevealed(true);
                                    updateFormState({ currentSection: -1 });
                                    setTimeout(() => {
                                      priceRevealRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
                                    }, 150);
                                  }}
                                  disabled={!isComplete}
                                  size="large"
                                  block
                                  style={{
                                    height: 52,
                                    fontSize: 16,
                                    fontWeight: 700,
                                    background: isComplete ? "#FFC857" : undefined,
                                    borderColor: isComplete ? "#FFC857" : undefined,
                                    color: isComplete ? "#000" : undefined,
                                    borderRadius: 12,
                                  }}
                                >
                                  Get My Instant Quote ?
                                </Button>
                              ) : (
                                <Button
                                  type="primary"
                                  onClick={handleContinue}
                                  disabled={!isComplete}
                                  size="large"
                                  style={{
                                    background: isComplete ? "#1F7A63" : undefined,
                                    borderColor: isComplete ? "#1F7A63" : undefined,
                                    minWidth: 160,
                                  }}
                                >
                                  Continue
                                </Button>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </Card>
                  </div>
                );
              })}

              {/* Price Reveal Card — shown after "Get My Instant Quote" is clicked */}
              {quoteRevealMode && priceRevealed && formState.currentSection !== 3 && !formState.isComplete && (
                <div ref={priceRevealRef} style={{ marginTop: 14 }}>
                  <Card
                    style={{
                      borderRadius: 16,
                      border: "2px solid #1F7A63",
                      background: "linear-gradient(135deg, #F0FDF4 0%, #FFF3D6 100%)",
                      overflow: "hidden",
                    }}
                    styles={{ body: { padding: 0 } }}
                  >
                    <div style={{ padding: "32px 24px", textAlign: "center" }}>
                      <SafetyCertificateOutlined style={{ fontSize: 40, color: "#1F7A63", marginBottom: 12 }} />
                      <Title level={4} style={{ margin: "0 0 8px", color: "#065F46" }}>
                        Your Instant Quote
                      </Title>
                      <div style={{ fontSize: 48, fontWeight: 800, color: "#1F7A63", lineHeight: 1, marginBottom: 8 }}>
                        ${pricing.total}
                      </div>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginBottom: 24 }}>
                        <CheckCircleFilled style={{ color: "#1F7A63", fontSize: 14 }} />
                        <Text style={{ color: "#166B54", fontSize: 14, fontWeight: 500 }}>
                          This price is fixed — no surprises on the day
                        </Text>
                      </div>
                      <Button
                        type="primary"
                        size="large"
                        block
                        onClick={() => {
                          updateFormState({ currentSection: 3 });
                          scrollToSection(3);
                        }}
                        style={{
                          height: 56,
                          fontSize: 17,
                          fontWeight: 700,
                          background: "#1F7A63",
                          borderColor: "#1F7A63",
                          borderRadius: 12,
                          maxWidth: 420,
                          margin: "0 auto",
                        }}
                      >
                        I'd Like to Proceed — Book Now ?
                      </Button>
                      <Text style={{ display: "block", marginTop: 14, fontSize: 14, color: "#6B7280" }}>
                        No payment today. We'll call within 2 hours (6am–9pm) to confirm your details.
                      </Text>
                    </div>
                  </Card>
                </div>
              )}

              {/* Submit Button — hidden in quoteRevealMode until price is revealed */}
              {(!quoteRevealMode || priceRevealed) && (
                <div style={{ marginTop: 12 }}>
                  <Button
                    type="primary"
                    onClick={handleSubmit}
                    disabled={!canSubmit || formState.isSubmitting}
                    size="large"
                    block
                    icon={formState.isSubmitting ? <LoadingOutlined /> : undefined}
                    style={{
                      height: 52,
                      fontSize: 16,
                      fontWeight: 600,
                      background: canSubmit ? "#1F7A63" : undefined,
                      borderColor: canSubmit ? "#1F7A63" : undefined,
                    }}
                  >
                    {quoteRevealMode ? (formState.isSubmitting ? "Submitting..." : "Confirm My Booking Request ?") : getSubmitText()}
                  </Button>
                  {quoteRevealMode && (
                    <Text style={{ display: "block", textAlign: "center", marginTop: 8, fontSize: 13, color: "#9CA3AF" }}>
                      We'll call you within 2 hours (6am–9pm, 7 days) to confirm. No payment is taken online.
                    </Text>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar - Price Summary (Desktop) */}
          <div className="hidden lg:block" style={{ width: 380, flexShrink: 0 }}>
            <div style={{ position: "sticky", top: 24, display: "flex", flexDirection: "column", gap: 14 }}>
              {!isServiceQuoteOnly && !isCommercial && priceRevealed && (
                <PriceSummary formState={formState} />
              )}

              {/* Commercial/Quote-only sidebar info */}
              {(isCommercial || isServiceQuoteOnly) && selectedService && (
                <Card style={{ borderRadius: 12, border: "1px solid #D1FAE5" }} styles={{ body: { padding: 0 } }}>
                  {/* Header */}
                  <div
                    style={{
                      background: "linear-gradient(135deg, #1F7A63 0%, #1F7A63 100%)",
                      padding: "20px 20px 16px",
                      borderRadius: "12px 12px 0 0",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                      <DollarOutlined style={{ color: "#fff", fontSize: 18 }} />
                      <Text style={{ color: "#fff", fontSize: 18, fontWeight: 700 }}>
                        100% Free Quote
                      </Text>
                    </div>
                    <Text style={{ color: "rgba(255,255,255,0.9)", fontSize: 13 }}>
                      No payment required. No obligation.
                    </Text>
                  </div>

                  {/* Process Steps */}
                  <div style={{ padding: "20px" }}>
                    <Text strong style={{ fontSize: 14, display: "block", marginBottom: 16, color: "#374151" }}>
                      How it works
                    </Text>
                    {[
                      { step: "1", icon: <FileProtectOutlined style={{ color: "#1F7A63" }} />, title: "Tell us your needs", desc: "Fill in your property details" },
                      { step: "2", icon: <PhoneOutlined style={{ color: "#1F7A63" }} />, title: "We prepare your quote", desc: "Custom pricing within 2 hours (6am–9pm)" },
                      { step: "3", icon: <SmileOutlined style={{ color: "#1F7A63" }} />, title: "Review and decide", desc: "Pay only if you're happy" },
                    ].map((item, i) => (
                      <div key={item.step} style={{ display: "flex", gap: 12, marginBottom: i < 2 ? 16 : 0 }}>
                        <div
                          style={{
                            width: 32,
                            height: 32,
                            borderRadius: "50%",
                            background: "#F0FDF4",
                            border: "1.5px solid #A7F3D0",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            fontSize: 14,
                            fontWeight: 700,
                            color: "#1F7A63",
                          }}
                        >
                          {item.step}
                        </div>
                        <div style={{ flex: 1 }}>
                          <Text strong style={{ fontSize: 14, display: "block" }}>{item.title}</Text>
                          <Text type="secondary" style={{ fontSize: 13 }}>{item.desc}</Text>
                        </div>
                      </div>
                    ))}

                    {/* Trust bar */}
                    <div
                      style={{
                        marginTop: 20,
                        padding: "12px 14px",
                        background: "#FFFBEB",
                        borderRadius: 8,
                        border: "1px solid #FDE68A",
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      <SafetyCertificateOutlined style={{ color: "#E6A820", fontSize: 16 }} />
                      <Text style={{ color: "#92400E", fontSize: 13, fontWeight: 500 }}>
                        Trusted by 5,000+ Italian customers
                      </Text>
                    </div>
                  </div>
                </Card>
              )}

              {/* Sidebar submit button — hidden in quoteRevealMode until price is revealed */}
              {(!quoteRevealMode || priceRevealed) && (
                <Button
                  type="primary"
                  onClick={handleSubmit}
                  disabled={!canSubmit || formState.isSubmitting}
                  size="large"
                  block
                  icon={formState.isSubmitting ? <LoadingOutlined /> : undefined}
                  style={{
                    height: 52,
                    fontSize: 16,
                    fontWeight: 600,
                    background: canSubmit ? "#1F7A63" : undefined,
                    borderColor: canSubmit ? "#1F7A63" : undefined,
                  }}
                >
                  {quoteRevealMode ? (formState.isSubmitting ? "Submitting..." : "Confirm My Booking Request ?") : getSubmitText()}
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Price Bar - only for non-quote services, hidden until price is revealed */}
        {!isServiceQuoteOnly && !isCommercial && priceRevealed && (
          <PriceSummary formState={formState} variant="mobile" className="lg:hidden" />
        )}
      </div>

      {/* Exit-Intent Promo Popup */}
      {showPromoPopup && (
        <PromoPopup
          onPromoCodeGenerated={handlePromoCodeGenerated}
          hasPromoCode={formState.promoValidated}
        />
      )}
    </div>
  );
}
