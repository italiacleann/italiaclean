import { useState } from "react";
import { Card, Input, Button, DatePicker, Switch, Typography, Row, Col, Space, Modal } from "antd";
import {
  ThunderboltOutlined,
  ClockCircleOutlined,
  CalendarOutlined,
  TagOutlined,
  CheckCircleFilled,
  CheckOutlined,
  CloseCircleFilled,
  FileProtectOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import { supabase } from "@/lib/supabase";
import {
  timeSlots,
  SAME_DAY_PREMIUM,
  PROMO_DISCOUNT_AMOUNT,
  importantNotes,
  type InstantQuoteFormState,
  type ServiceType,
} from "@/lib/pricing-data";

const { Title, Text } = Typography;
const { TextArea } = Input;

interface ContactScheduleProps {
  formState: InstantQuoteFormState;
  onUpdate: (updates: Partial<InstantQuoteFormState>) => void;
  /** Hide the promo code input section entirely (used on ad landing pages). */
  hidePromoCode?: boolean;
}

export function ContactSchedule({ formState, onUpdate, hidePromoCode }: ContactScheduleProps) {
  const [promoInput, setPromoInput] = useState(formState.promoCode || "");
  const [promoLoading, setPromoLoading] = useState(false);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [showPromoField, setShowPromoField] = useState(formState.promoValidated || false);
  const [showTermsModal, setShowTermsModal] = useState(false);

  const handleApplyPromo = async () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setPromoError("Please enter a promo code.");
      return;
    }

    setPromoLoading(true);
    setPromoError(null);

    try {
      const { data, error } = await supabase
        .from("promo_subscribers")
        .select("promo_code, is_used")
        .eq("promo_code", code)
        .single();

      if (error || !data) {
        setPromoError("Invalid promo code. Please check and try again.");
        onUpdate({ promoCode: "", promoValidated: false });
      } else if (data.is_used) {
        setPromoError("This promo code has already been used.");
        onUpdate({ promoCode: "", promoValidated: false });
      } else {
        setPromoError(null);
        onUpdate({ promoCode: code, promoValidated: true });
      }
    } catch {
      setPromoError("Could not validate code. Please try again.");
    } finally {
      setPromoLoading(false);
    }
  };

  const handleRemovePromo = () => {
    setPromoInput("");
    setPromoError(null);
    onUpdate({ promoCode: "", promoValidated: false });
  };

  const handleSameDayToggle = (checked: boolean) => {
    if (checked) {
      onUpdate({
        sameDayBooking: true,
        preferredDate: new Date(),
      });
    } else {
      onUpdate({
        sameDayBooking: false,
        preferredDate: null,
      });
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Promo Code Section — hidden on ad landing pages */}
      {!hidePromoCode && (
      <div>
        {!showPromoField && !formState.promoValidated ? (
          <div
            onClick={() => setShowPromoField(true)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              cursor: "pointer",
              padding: "10px 14px",
              borderRadius: 8,
              border: "1px dashed #D1D5DB",
              background: "#FAFAFA",
              transition: "all 0.2s",
            }}
          >
            <TagOutlined style={{ color: "#6B7280", fontSize: 16 }} />
            <Text style={{ color: "#6B7280", fontSize: 14 }}>Have a promo code?</Text>
          </div>
        ) : formState.promoValidated ? (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "12px 16px",
              borderRadius: 8,
              border: "1px solid #A7F3D0",
              background: "#F0FDF4",
            }}
          >
            <Space size={10}>
              <CheckCircleFilled style={{ color: "#1F7A63", fontSize: 18 }} />
              <div>
                <Text strong style={{ color: "#065F46", fontSize: 14 }}>
                  ${PROMO_DISCOUNT_AMOUNT} OFF Applied!
                </Text>
                <Text style={{ display: "block", color: "#166B54", fontSize: 12, fontFamily: "monospace" }}>
                  {formState.promoCode}
                </Text>
              </div>
            </Space>
            <Button
              type="text"
              size="small"
              icon={<CloseCircleFilled style={{ color: "#9CA3AF" }} />}
              onClick={handleRemovePromo}
              style={{ color: "#9CA3AF" }}
            >
              Remove
            </Button>
          </div>
        ) : (
          <div>
            <Text strong style={{ fontSize: 14, display: "block", marginBottom: 8 }}>
              Promo Code
            </Text>
            <Space.Compact style={{ width: "100%" }}>
              <Input
                value={promoInput}
                onChange={(e) => {
                  setPromoInput(e.target.value.toUpperCase());
                  setPromoError(null);
                }}
                onPressEnter={handleApplyPromo}
                placeholder="Enter your promo code"
                size="large"
                style={{ fontFamily: "monospace", letterSpacing: 1 }}
                status={promoError ? "error" : undefined}
              />
              <Button
                type="primary"
                size="large"
                onClick={handleApplyPromo}
                loading={promoLoading}
                style={{
                  background: "#1F7A63",
                  borderColor: "#1F7A63",
                  fontWeight: 600,
                }}
              >
                Apply
              </Button>
            </Space.Compact>
            {promoError && (
              <Text type="danger" style={{ fontSize: 12, display: "block", marginTop: 6 }}>
                {promoError}
              </Text>
            )}
          </div>
        )}
      </div>
      )}

      {/* Same Day Booking Toggle */}
      <Card
        style={{
          borderColor: formState.sameDayBooking ? "#FFC857" : "#FDE68A",
          borderWidth: 2,
          borderStyle: formState.sameDayBooking ? "solid" : "dashed",
          background: formState.sameDayBooking ? "#FFFBEB" : "#FFFEF5",
        }}
        styles={{ body: { padding: 16 } }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          <Space size={12}>
            <div
              style={{
                padding: 8,
                borderRadius: 10,
                background: formState.sameDayBooking ? "#FDE68A" : "#FFF3D6",
              }}
            >
              <ThunderboltOutlined
                style={{
                  fontSize: 20,
                  color: formState.sameDayBooking ? "#B45309" : "#E6A820",
                }}
              />
            </div>
            <div>
              <Text strong style={{ color: "#92400E", display: "block" }}>
                Need it today?
              </Text>
              <Text style={{ fontSize: 14, color: "#A16207" }}>
                Same day booking available (+${SAME_DAY_PREMIUM})
              </Text>
            </div>
          </Space>
          <Switch
            checked={formState.sameDayBooking}
            onChange={handleSameDayToggle}
            style={{ background: formState.sameDayBooking ? "#FFC857" : undefined }}
          />
        </div>
      </Card>

      {/* Date Selection */}
      {!formState.sameDayBooking && (
        <div>
          <Title level={5} style={{ marginBottom: 4 }}>Preferred Date</Title>
          <Text type="secondary" style={{ display: "block", marginBottom: 12 }}>
            When would you like us to come?
          </Text>
          <DatePicker
            value={formState.preferredDate ? dayjs(formState.preferredDate) : null}
            onChange={(date) => onUpdate({ preferredDate: date ? date.toDate() : null })}
            disabledDate={(current) => current && current.isBefore(dayjs().startOf("day"))}
            size="large"
            style={{ width: "100%" }}
            format="dddd, MMMM D, YYYY"
            placeholder="Select a date"
            suffixIcon={<CalendarOutlined />}
          />
        </div>
      )}

      {/* Time Selection */}
      <div>
        <Title level={5} style={{ marginBottom: 4 }}>Preferred Time</Title>
        <Text type="secondary" style={{ display: "block", marginBottom: 12 }}>
          Choose your preferred time slot
        </Text>
        <Row gutter={[10, 10]}>
          {timeSlots.map((slot) => {
            const isSelected = formState.preferredTime === slot.id;
            return (
              <Col xs={8} key={slot.id}>
                <Card
                  hoverable
                  onClick={() => onUpdate({ preferredTime: slot.id })}
                  style={{
                    borderColor: isSelected ? "#1F7A63" : undefined,
                    borderWidth: isSelected ? 2 : 1,
                    background: isSelected ? "#F0FDF4" : undefined,
                    cursor: "pointer",
                    textAlign: "center",
                    transition: "all 0.2s",
                  }}
                  styles={{ body: { padding: "12px 8px" } }}
                >
                  <ClockCircleOutlined
                    style={{
                      fontSize: 20,
                      color: isSelected ? "#1F7A63" : "#9CA3AF",
                      display: "block",
                      marginBottom: 4,
                    }}
                  />
                  <Text strong style={{ fontSize: 14, display: "block" }}>
                    {slot.label}
                  </Text>
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    {slot.description}
                  </Text>
                </Card>
              </Col>
            );
          })}
        </Row>
      </div>

      {/* Contact Information */}
      <div>
        <div style={{ borderTop: "1px solid #F3F4F6", paddingTop: 20, marginTop: 4 }}>
          <Title level={5} style={{ marginBottom: 16 }}>Contact Details</Title>

          <Row gutter={[16, 16]}>
            <Col xs={24} sm={12}>
              <div>
                <Text strong style={{ fontSize: 14, display: "block", marginBottom: 6 }}>
                  First Name <Text type="danger">*</Text>
                </Text>
                <Input
                  value={formState.firstName}
                  onChange={(e) => onUpdate({ firstName: e.target.value })}
                  size="large"
                />
              </div>
            </Col>
            <Col xs={24} sm={12}>
              <div>
                <Text strong style={{ fontSize: 14, display: "block", marginBottom: 6 }}>
                  Last Name <Text type="danger">*</Text>
                </Text>
                <Input
                  value={formState.lastName}
                  onChange={(e) => onUpdate({ lastName: e.target.value })}
                  size="large"
                />
              </div>
            </Col>
          </Row>

          <div style={{ marginTop: 16 }}>
            <Text strong style={{ fontSize: 14, display: "block", marginBottom: 6 }}>
              Email <Text type="danger">*</Text>
            </Text>
            <Input
              type="email"
              value={formState.email}
              onChange={(e) => onUpdate({ email: e.target.value })}
              size="large"
            />
          </div>

          <div style={{ marginTop: 16 }}>
            <Text strong style={{ fontSize: 14, display: "block", marginBottom: 6 }}>
              Phone <Text type="danger">*</Text>
            </Text>
            <Input
              type="tel"
              value={formState.phone}
              onChange={(e) => onUpdate({ phone: e.target.value })}
              size="large"
            />
          </div>

          <div style={{ marginTop: 16 }}>
            <Text strong style={{ fontSize: 14, display: "block", marginBottom: 6 }}>
              Address <Text type="danger">*</Text>
            </Text>
            <Input
              value={formState.address}
              onChange={(e) => onUpdate({ address: e.target.value })}
              size="large"
            />
          </div>

          <Row gutter={16} style={{ marginTop: 16 }}>
            <Col xs={12}>
              <div>
                <Text strong style={{ fontSize: 14, display: "block", marginBottom: 6 }}>
                  Suburb <Text type="danger">*</Text>
                </Text>
                <Input
                  value={formState.suburb}
                  onChange={(e) => onUpdate({ suburb: e.target.value })}
                  size="large"
                />
              </div>
            </Col>
            <Col xs={12}>
              <div>
                <Text strong style={{ fontSize: 14, display: "block", marginBottom: 6 }}>
                  Postcode <Text type="danger">*</Text>
                </Text>
                <Input
                  value={formState.postcode}
                  onChange={(e) => onUpdate({ postcode: e.target.value })}
                  size="large"
                  maxLength={4}
                />
              </div>
            </Col>
          </Row>

          <div style={{ marginTop: 16 }}>
            <Text strong style={{ fontSize: 14, display: "block", marginBottom: 6 }}>
              Special Instructions (Optional)
            </Text>
            <TextArea
              value={formState.comments}
              onChange={(e) => onUpdate({ comments: e.target.value })}
              placeholder="Any special requirements, access instructions, or areas to focus on..."
              rows={4}
              style={{ resize: "none" }}
            />
          </div>
        </div>
      </div>

      {/* Terms & Conditions Agreement */}
      <div
        style={{
          marginTop: 12,
          padding: "18px 20px",
          background: formState.agreedToTerms ? "#F0FDF4" : "#FFFBEB",
          borderRadius: 12,
          border: `2px solid ${formState.agreedToTerms ? "#6EE7B7" : "#FDE68A"}`,
          transition: "all 0.3s",
          cursor: "pointer",
          display: "flex",
          gap: 14,
          alignItems: "flex-start",
        }}
        onClick={() => onUpdate({ agreedToTerms: !formState.agreedToTerms })}
      >
        {/* Custom checkbox — clearly visible */}
        <div
          style={{
            width: 28,
            height: 28,
            minWidth: 28,
            borderRadius: 6,
            border: formState.agreedToTerms ? "none" : "3px solid #9CA3AF",
            background: formState.agreedToTerms ? "#1F7A63" : "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 0.2s",
            marginTop: 2,
            boxShadow: formState.agreedToTerms ? "0 2px 8px rgba(16, 185, 129, 0.3)" : "0 1px 3px rgba(0,0,0,0.08)",
          }}
        >
          {formState.agreedToTerms && (
            <CheckOutlined style={{ color: "#fff", fontSize: 16, fontWeight: 700 }} />
          )}
        </div>
        <Text style={{ fontSize: 14, color: "#374151", lineHeight: "1.7", flex: 1 }}>
          I agree to the{" "}
          <span
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); setShowTermsModal(true); }}
            style={{ color: "#1F7A63", fontWeight: 600, textDecoration: "underline", cursor: "pointer" }}
          >
            Terms & Conditions
          </span>{" "}
          and understand that all prices shown are estimates only. Final pricing will be confirmed during a follow-up phone call before any work begins.
          <Text type="danger" style={{ fontWeight: 600 }}> *</Text>
        </Text>
      </div>

      {/* Important Notes */}
      <div
        style={{
          padding: "16px 18px",
          background: "#F9FAFB",
          borderRadius: 10,
          border: "1px solid #E5E7EB",
        }}
      >
        <Text strong style={{ fontSize: 14, color: "#374151", display: "block", marginBottom: 10 }}>
          Important Notes
        </Text>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {importantNotes
            .filter((note) => {
              if (!note.serviceFilter || note.serviceFilter.length === 0) return true;
              return note.serviceFilter.includes(formState.selectedService as ServiceType);
            })
            .map((note) => (
              <div key={note.id} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                <div
                  style={{
                    width: 4,
                    height: 4,
                    borderRadius: "50%",
                    background: "#9CA3AF",
                    marginTop: 7,
                    flexShrink: 0,
                  }}
                />
                <Text style={{ fontSize: 13, color: "#6B7280", lineHeight: "1.5" }}>
                  {note.text}
                </Text>
              </div>
            ))}
        </div>
      </div>

      {/* Terms & Conditions Modal */}
      <Modal
        title={
          <Space size={10}>
            <FileProtectOutlined style={{ color: "#1F7A63", fontSize: 20 }} />
            <span style={{ fontWeight: 700, fontSize: 18 }}>Terms & Conditions</span>
          </Space>
        }
        open={showTermsModal}
        onCancel={() => setShowTermsModal(false)}
        footer={
          <Button
            type="primary"
            onClick={() => { onUpdate({ agreedToTerms: true }); setShowTermsModal(false); }}
            size="large"
            block
            style={{ background: "#1F7A63", borderColor: "#1F7A63", fontWeight: 600 }}
          >
            I Agree to These Terms
          </Button>
        }
        width={640}
        centered
      >
        <div style={{ maxHeight: "60vh", overflowY: "auto", paddingRight: 8 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 20, paddingTop: 8 }}>
            {/* 1. Pricing Disclaimer */}
            <div>
              <Text strong style={{ fontSize: 14, color: "#111827", display: "block", marginBottom: 6 }}>
                1. Pricing & Estimates
              </Text>
              <Text style={{ fontSize: 14, color: "#4B5563", lineHeight: "1.7" }}>
                All prices displayed on this website are <strong>general estimates only</strong> and are based on standard property conditions. 
                These prices are intended to give you an approximate guide and <strong>do not constitute a final or binding quote</strong>. 
                The actual cost of your service may vary depending on the specific condition, size, and requirements of your property as assessed 
                during the confirmation phone call.
              </Text>
            </div>

            {/* 2. Confirmation Process */}
            <div>
              <Text strong style={{ fontSize: 14, color: "#111827", display: "block", marginBottom: 6 }}>
                2. Confirmation Phone Call
              </Text>
              <Text style={{ fontSize: 14, color: "#4B5563", lineHeight: "1.7" }}>
                After submitting your booking or quote request, a member of our team will contact you via phone to confirm all details, 
                discuss your specific needs, and provide a <strong>final confirmed price</strong>. No work will commence until both parties 
                have agreed on the scope and price during this call. If the confirmed price differs from the online estimate, you are under 
                <strong> no obligation</strong> to proceed.
              </Text>
            </div>

            {/* 3. No Payment Taken Online */}
            <div>
              <Text strong style={{ fontSize: 14, color: "#111827", display: "block", marginBottom: 6 }}>
                3. No Upfront Payment
              </Text>
              <Text style={{ fontSize: 14, color: "#4B5563", lineHeight: "1.7" }}>
                Italia Clean Cleaning <strong>does not collect any payment online</strong> at the time of booking. Payment is only 
                due after the service has been confirmed via phone and the work has been completed to your satisfaction. 
                This is a quote and booking request only — not a transaction.
              </Text>
            </div>

            {/* 4. Right to Adjust */}
            <div>
              <Text strong style={{ fontSize: 14, color: "#111827", display: "block", marginBottom: 6 }}>
                4. Right to Adjust or Decline
              </Text>
              <Text style={{ fontSize: 14, color: "#4B5563", lineHeight: "1.7" }}>
                Italia Clean Cleaning reserves the right to <strong>adjust pricing</strong> based on the actual condition of the property 
                upon inspection, including but not limited to excessive dirt, hoarding, pest issues, or properties not in standard liveable condition. 
                We also reserve the right to <strong>decline a booking</strong> if the scope of work is beyond what was originally described 
                or if the property condition poses health or safety risks to our team.
              </Text>
            </div>

            {/* 5. Customer's Right to Decline */}
            <div>
              <Text strong style={{ fontSize: 14, color: "#111827", display: "block", marginBottom: 6 }}>
                5. Your Right to Decline
              </Text>
              <Text style={{ fontSize: 14, color: "#4B5563", lineHeight: "1.7" }}>
                If the final confirmed price differs from the online estimate and you are not comfortable proceeding, 
                you have <strong>every right to decline</strong> the service with no charges, fees, or penalties. 
                There is absolutely no obligation until both parties agree on the final terms.
              </Text>
            </div>

            {/* 6. Limitation of Liability */}
            <div>
              <Text strong style={{ fontSize: 14, color: "#111827", display: "block", marginBottom: 6 }}>
                6. Limitation of Liability
              </Text>
              <Text style={{ fontSize: 14, color: "#4B5563", lineHeight: "1.7" }}>
                Italia Clean Cleaning shall not be held liable for any discrepancies between the estimated price shown online 
                and the final confirmed price. The online pricing tool is provided as a <strong>convenience and guide only</strong>. 
                By using this service, you acknowledge that the final price is determined during the confirmation process 
                and may differ from the estimate. Italia Clean Cleaning is not liable for any decisions made based solely on the online estimate.
              </Text>
            </div>

            {/* 7. Additional Charges */}
            <div>
              <Text strong style={{ fontSize: 14, color: "#111827", display: "block", marginBottom: 6 }}>
                7. Additional Charges
              </Text>
              <Text style={{ fontSize: 14, color: "#4B5563", lineHeight: "1.7" }}>
                Additional charges may apply for: properties not in standard condition, multi-level properties, 
                excessive cleaning requirements, properties requiring specialised equipment or products, 
                and any work outside the originally agreed scope. All additional charges will be communicated and agreed upon 
                <strong> before</strong> any extra work is carried out.
              </Text>
            </div>

            {/* 8. Cancellation */}
            <div>
              <Text strong style={{ fontSize: 14, color: "#111827", display: "block", marginBottom: 6 }}>
                8. Cancellation & Rescheduling
              </Text>
              <Text style={{ fontSize: 14, color: "#4B5563", lineHeight: "1.7" }}>
                You may cancel or reschedule your booking at no charge by notifying us at least <strong>24 hours</strong> before the 
                scheduled service. Cancellations made within 24 hours of the service may incur a cancellation fee. 
                Same-day bookings are non-refundable once our team has been dispatched.
              </Text>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
