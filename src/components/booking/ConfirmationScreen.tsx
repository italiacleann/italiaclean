import { Result, Card, Typography, Space, Button, Divider } from "antd";
import {
  CheckCircleFilled,
  CalendarOutlined,
  EnvironmentOutlined,
  PhoneOutlined,
  MailOutlined,
  MessageOutlined,
  DownloadOutlined,
  FileSearchOutlined,
  ClockCircleOutlined,
  SmileOutlined,
  DollarOutlined,
} from "@ant-design/icons";
import { format } from "date-fns";
import {
  calculateTotalPrice,
  bedroomOptions,
  extraServices,
  getActiveBundle,
  isSixPlusBedroomQuoteOnly,
  serviceCategories,
  commercialPropertyTypes,
  timeSlots,
  type InstantQuoteFormState,
} from "@/lib/pricing-data";

const { Text, Title } = Typography;

interface ConfirmationScreenProps {
  formState: InstantQuoteFormState;
  bookingId: string;
  onReset: () => void;
}

export function ConfirmationScreen({
  formState,
  bookingId,
  onReset,
}: ConfirmationScreenProps) {
  const pricing = calculateTotalPrice(formState, bedroomOptions, extraServices, getActiveBundle(formState.furnished, formState.selectedService));
  const selectedService = serviceCategories.find((s) => s.id === formState.selectedService);
  const selectedBedroom = bedroomOptions.find((b) => b.bedrooms === formState.bedrooms);
  const selectedTime = timeSlots.find((t) => t.id === formState.preferredTime);
  const isCommercial = formState.selectedService === "commercial";
  const isQuoteOnly =
    selectedService?.pricingMode === "quote-only" ||
    isSixPlusBedroomQuoteOnly(formState.selectedService, formState.bedrooms);
  const selectedCommercialType = commercialPropertyTypes.find(
    (t) => t.id === formState.commercialPropertyType
  );

  const handleAddToCalendar = () => {
    if (!formState.preferredDate) return;
    const startDate = formState.preferredDate;
    const title = `Italia Clean Cleaning - ${selectedService?.name || "Cleaning Service"}`;
    const description = `Booking ID: ${bookingId.slice(0, 8).toUpperCase()}%0AService: ${selectedService?.name || "Cleaning"}%0ATotal: $${pricing.total}`;
    const location = `${formState.address}, ${formState.suburb} ${formState.postcode}`;
    const dateStr = format(startDate, "yyyyMMdd");
    const googleUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${dateStr}/${dateStr}&details=${description}&location=${encodeURIComponent(location)}`;
    window.open(googleUrl, "_blank");
  };

  const handleWhatsApp = () => {
    const idLabel = isCommercial || isQuoteOnly ? "Quote Request" : "Booking";
    const message = `Hi! I just submitted a ${idLabel} (ID: ${bookingId.slice(0, 8).toUpperCase()}) for ${selectedService?.name || "cleaning"}. Looking forward to hearing from you!`;
    const whatsappUrl = `https://wa.me/61403971720?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ maxWidth: 540, width: "100%", textAlign: "center" }}>
        <Result
          icon={<CheckCircleFilled style={{ color: "#1F7A63", fontSize: 64 }} />}
          title={
            isCommercial || isQuoteOnly
              ? "Your Free Quote Request Has Been Received!"
              : "Booking Confirmed!"
          }
          subTitle={
            isCommercial || isQuoteOnly
              ? `Thanks ${formState.firstName}! We'll prepare a custom quote tailored to your needs and get back to you shortly. No payment has been taken.`
              : `Thanks ${formState.firstName}! Your cleaning has been scheduled. Our team will contact you to confirm all details before the clean.`
          }
          extra={
            <div
              style={{
                display: "inline-block",
                padding: "6px 16px",
                background: "#D1FAE5",
                borderRadius: 20,
              }}
            >
              <Text strong style={{ color: "#1F7A63", fontSize: 13 }}>
                {isCommercial || isQuoteOnly ? "Request" : "Booking"} ID: {bookingId.slice(0, 8).toUpperCase()}
              </Text>
            </div>
          }
        />

        {/* What Happens Next - shown for ALL booking types */}
        <Card
          style={{ textAlign: "left", marginTop: 8, borderRadius: 12, border: "1px solid #D1FAE5" }}
          styles={{ body: { padding: 24 } }}
        >
          <Title level={5} style={{ marginBottom: 20, textAlign: "center" }}>
            What Happens Next?
          </Title>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {(isCommercial || isQuoteOnly
              ? [
                  {
                    icon: <FileSearchOutlined style={{ fontSize: 18, color: "#1F7A63" }} />,
                    title: "We Review Your Request",
                    desc: "Our team reviews your property details and requirements",
                    time: "Right now",
                  },
                  {
                    icon: <PhoneOutlined style={{ fontSize: 18, color: "#1F7A63" }} />,
                    title: "We Prepare & Send Your Quote",
                    desc: "You'll receive a detailed, no-obligation quote via email or phone",
                    time: "Within 2 hrs (6am–9pm)",
                  },
                  {
                    icon: <SmileOutlined style={{ fontSize: 18, color: "#1F7A63" }} />,
                    title: "You Decide - No Pressure",
                    desc: "Review the quote, ask questions, and only proceed if you're happy",
                    time: "At your pace",
                  },
                ]
              : [
                  {
                    icon: <FileSearchOutlined style={{ fontSize: 18, color: "#1F7A63" }} />,
                    title: "Request Received",
                    desc: "Your booking details are being reviewed by our team",
                    time: "Right now",
                  },
                  {
                    icon: <PhoneOutlined style={{ fontSize: 18, color: "#1F7A63" }} />,
                    title: "We Call to Confirm",
                    desc: "Our team will contact you to confirm the scope, schedule, and final pricing",
                    time: "Within 2 hrs (6am–9pm)",
                  },
                  {
                    icon: <ClockCircleOutlined style={{ fontSize: 18, color: "#1F7A63" }} />,
                    title: "Service Day",
                    desc: "Our professional team arrives on time and gets your home sparkling",
                    time: "On your date",
                  },
                ]
            ).map((step, index) => (
              <div key={step.title}>
                <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: "50%",
                        background: "#F0FDF4",
                        border: "2px solid #A7F3D0",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {step.icon}
                    </div>
                    {index < 2 && (
                      <div
                        style={{
                          width: 2,
                          height: 24,
                          background: "#D1FAE5",
                          margin: "4px 0",
                        }}
                      />
                    )}
                  </div>
                  <div style={{ paddingTop: 2, flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                      <Text strong style={{ fontSize: 14 }}>{step.title}</Text>
                      <Text style={{ fontSize: 11, color: "#1F7A63", fontWeight: 600, whiteSpace: "nowrap" }}>
                        {step.time}
                      </Text>
                    </div>
                    <Text type="secondary" style={{ fontSize: 12, lineHeight: "1.5" }}>
                      {step.desc}
                    </Text>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* No payment taken notice - shown for ALL types */}
          <div
            style={{
              marginTop: 20,
              padding: "12px 16px",
              background: "#FFFBEB",
              borderRadius: 8,
              border: "1px solid #FDE68A",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <DollarOutlined style={{ color: "#E6A820", fontSize: 18, flexShrink: 0 }} />
            <Text style={{ color: "#92400E", fontSize: 13, fontWeight: 500 }}>
              {isCommercial || isQuoteOnly
                ? "No payment has been taken. This quote is 100% free with zero obligation."
                : "No payment has been taken. Our team will confirm the final details and pricing before your service."}
            </Text>
          </div>

          {/* WhatsApp photo sharing suggestion */}
          <div
            style={{
              marginTop: 12,
              padding: "12px 16px",
              background: "#F0FDF4",
              borderRadius: 8,
              border: "1px solid #D1FAE5",
              display: "flex",
              alignItems: "flex-start",
              gap: 10,
            }}
          >
            <MessageOutlined style={{ color: "#1F7A63", fontSize: 16, marginTop: 2, flexShrink: 0 }} />
            <div>
              <Text style={{ color: "#065F46", fontSize: 13, fontWeight: 500, display: "block" }}>
                Help us give you the most accurate quote
              </Text>
              <Text style={{ color: "#4B5563", fontSize: 12, lineHeight: "1.5" }}>
                Share photos of your property via{" "}
                <a
                  href={`https://wa.me/61403971720?text=${encodeURIComponent(`Hi! My booking ID is ${bookingId.slice(0, 8).toUpperCase()}. Here are some photos of my property to help with the quote.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#1F7A63", fontWeight: 600, textDecoration: "underline" }}
                >
                  WhatsApp
                </a>{" "}
                so we can provide the most accurate pricing for your property.
              </Text>
            </div>
          </div>
        </Card>

        {/* Booking Details Card */}
        <Card style={{ textAlign: "left", marginTop: 16, borderRadius: 12 }} styles={{ body: { padding: 20 } }}>
          {/* Service */}
          <Space size={12} style={{ marginBottom: 16 }}>
            <div style={{ padding: 8, borderRadius: 8, background: "#D1FAE5" }}>
              <CheckCircleFilled style={{ fontSize: 18, color: "#1F7A63" }} />
            </div>
            <div>
              <Text strong>{selectedService?.name}</Text>
              {selectedBedroom && !isCommercial && (
                <Text type="secondary" style={{ display: "block", fontSize: 13 }}>
                  {selectedBedroom.label}
                </Text>
              )}
              {isCommercial && selectedCommercialType && (
                <Text type="secondary" style={{ display: "block", fontSize: 13 }}>
                  {selectedCommercialType.label}
                  {formState.numberOfRooms > 0 && ` - ${formState.numberOfRooms} rooms`}
                  {formState.approximateArea && ` - ${formState.approximateArea} sqm`}
                </Text>
              )}
            </div>
          </Space>

          {/* Date & Time */}
          {formState.preferredDate && (
            <Space size={12} style={{ marginBottom: 16 }}>
              <div style={{ padding: 8, borderRadius: 8, background: "#D1FAE5" }}>
                <CalendarOutlined style={{ fontSize: 18, color: "#1F7A63" }} />
              </div>
              <div>
                <Text strong>{format(formState.preferredDate, "EEEE, MMMM d, yyyy")}</Text>
                {selectedTime && (
                  <Text type="secondary" style={{ display: "block", fontSize: 13 }}>
                    {selectedTime.label} ({selectedTime.description})
                  </Text>
                )}
              </div>
            </Space>
          )}

          {/* Address */}
          <Space size={12} style={{ marginBottom: 16 }}>
            <div style={{ padding: 8, borderRadius: 8, background: "#D1FAE5" }}>
              <EnvironmentOutlined style={{ fontSize: 18, color: "#1F7A63" }} />
            </div>
            <div>
              <Text strong>{formState.address}</Text>
              <Text type="secondary" style={{ display: "block", fontSize: 13 }}>
                {formState.suburb}, {formState.postcode}
              </Text>
            </div>
          </Space>

          {/* Total - only for non-quote */}
          {!isQuoteOnly && !isCommercial && (
            <>
              <Divider style={{ margin: "12px 0" }} />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Text strong>Total</Text>
                <Text strong style={{ fontSize: 24, color: "#1F7A63" }}>${pricing.total}</Text>
              </div>
              {pricing.promoDiscount > 0 && (
                <Text style={{ display: "block", textAlign: "right", fontSize: 13, color: "#1F7A63", marginTop: 2 }}>
                  ${pricing.promoDiscount} promo discount applied!
                </Text>
              )}
            </>
          )}
        </Card>

        {/* Contact Info */}
        <Card
          style={{ marginTop: 16, borderRadius: 12, background: "#F9FAFB" }}
          styles={{ body: { padding: 14, textAlign: "center" } }}
        >
          <Text strong style={{ fontSize: 13, display: "block", marginBottom: 8 }}>
            {isCommercial || isQuoteOnly
              ? "We'll reach out to you via:"
              : "We'll contact you to confirm the details:"}
          </Text>
          <Space size={20}>
            <Space size={4}>
              <PhoneOutlined style={{ fontSize: 14, color: "#6B7280" }} />
              <Text type="secondary" style={{ fontSize: 13 }}>{formState.phone}</Text>
            </Space>
            <Space size={4}>
              <MailOutlined style={{ fontSize: 14, color: "#6B7280" }} />
              <Text type="secondary" style={{ fontSize: 13 }}>{formState.email}</Text>
            </Space>
          </Space>
        </Card>

        {/* Action Buttons */}
        <Space size={12} style={{ marginTop: 20, justifyContent: "center", width: "100%", flexWrap: "wrap" }}>
          {!isQuoteOnly && !isCommercial && (
            <Button icon={<DownloadOutlined />} onClick={handleAddToCalendar}>
              Add to Calendar
            </Button>
          )}
          <Button
            type="primary"
            icon={<MessageOutlined />}
            onClick={handleWhatsApp}
            style={{ background: "#1F7A63", borderColor: "#1F7A63" }}
          >
            Chat on WhatsApp
          </Button>
        </Space>

        <div style={{ marginTop: 16 }}>
          <Button type="link" onClick={onReset} style={{ color: "#9CA3AF" }}>
            {isCommercial || isQuoteOnly ? "Request another quote" : "Book another cleaning"}
          </Button>
        </div>
      </div>
    </div>
  );
}
