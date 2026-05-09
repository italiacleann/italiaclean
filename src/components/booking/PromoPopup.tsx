import { useState, useEffect, useCallback } from "react";
import { Modal, Input, Button, Typography, Space } from "antd";
import {
  GiftOutlined,
  MailOutlined,
  CheckCircleFilled,
  CopyOutlined,
} from "@ant-design/icons";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { PROMO_DISCOUNT_AMOUNT } from "@/lib/pricing-data";

const { Text, Title } = Typography;

interface PromoPopupProps {
  onPromoCodeGenerated: (code: string) => void;
  hasPromoCode: boolean;
}

function generatePromoCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // No I, O, 0, 1 for clarity
  let code = "FRESH40-";
  for (let i = 0; i < 5; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

export function PromoPopup({ onPromoCodeGenerated, hasPromoCode }: PromoPopupProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [hasTriggered, setHasTriggered] = useState(false);

  // Helper to check if device is mobile/touch (no hover capability)
  const isMobile = useCallback(() => {
    return window.matchMedia("(max-width: 768px)").matches || 
           window.matchMedia("(pointer: coarse)").matches;
  }, []);

  // Shared trigger logic
  const triggerPopup = useCallback(() => {
    if (hasTriggered || hasPromoCode) return;
    const alreadyShown = sessionStorage.getItem("freshplus_promo_shown");
    if (alreadyShown) return;

    setIsOpen(true);
    setHasTriggered(true);
    sessionStorage.setItem("freshplus_promo_shown", "true");
  }, [hasTriggered, hasPromoCode]);

  // Desktop: exit-intent (mouse leaves through the top of the viewport)
  const handleExitIntent = useCallback(
    (e: MouseEvent) => {
      if (e.clientY <= 0) {
        triggerPopup();
      }
    },
    [triggerPopup]
  );

  useEffect(() => {
    // Only attach exit-intent listener on non-mobile devices
    if (!isMobile()) {
      document.documentElement.addEventListener("mouseleave", handleExitIntent);
      return () => {
        document.documentElement.removeEventListener("mouseleave", handleExitIntent);
      };
    }
  }, [handleExitIntent, isMobile]);

  // Mobile: show popup after 12 seconds (since exit-intent doesn't work on touch devices)
  useEffect(() => {
    if (!isMobile()) return;
    if (hasTriggered || hasPromoCode) return;
    const alreadyShown = sessionStorage.getItem("freshplus_promo_shown");
    if (alreadyShown) return;

    const timer = setTimeout(() => {
      triggerPopup();
    }, 12000); // 12 seconds

    return () => clearTimeout(timer);
  }, [isMobile, hasTriggered, hasPromoCode, triggerPopup]);

  const handleSubmit = async () => {
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);
    const code = generatePromoCode();

    try {
      const { error } = await supabase.from("promo_subscribers").insert({
        email: email.trim().toLowerCase(),
        promo_code: code,
        source: "exit_popup",
      });

      if (error) {
        // If duplicate email, check for existing code
        if (error.code === "23505") {
          const { data: existing } = await supabase
            .from("promo_subscribers")
            .select("promo_code, is_used")
            .eq("email", email.trim().toLowerCase())
            .single();

          if (existing && !existing.is_used) {
            setGeneratedCode(existing.promo_code);
            onPromoCodeGenerated(existing.promo_code);
            toast.success("Welcome back! Here's your existing code.");
            setIsSubmitting(false);
            return;
          }
        }
        console.error("Promo insert error:", error);
        toast.error("Something went wrong. Please try again.");
        setIsSubmitting(false);
        return;
      }

      // Send promo code email
      try {
        await supabase.functions.invoke("email-dispatch", {
          body: {
            type: "promo_code",
            email: email.trim().toLowerCase(),
            promoCode: code,
            discountAmount: PROMO_DISCOUNT_AMOUNT,
          },
        });
      } catch (emailError) {
        console.error("Promo email error:", emailError);
        // Don't fail if email doesn't send
      }

      setGeneratedCode(code);
      onPromoCodeGenerated(code);
      toast.success("Your discount code has been sent to your email!");
    } catch (err) {
      console.error("Promo error:", err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyCode = () => {
    if (generatedCode) {
      navigator.clipboard.writeText(generatedCode);
      toast.success("Code copied to clipboard!");
    }
  };

  return (
    <Modal
      open={isOpen}
      onCancel={() => setIsOpen(false)}
      footer={null}
      centered
      width={440}
      styles={{
        body: { padding: "32px 28px", textAlign: "center" },
      }}
    >
      {!generatedCode ? (
        // Email capture state
        <div>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #1F7A63, #1F7A63)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 20px",
            }}
          >
            <GiftOutlined style={{ fontSize: 32, color: "#fff" }} />
          </div>

          <Title level={3} style={{ margin: "0 0 8px", color: "#111827" }}>
            Wait! Get ${PROMO_DISCOUNT_AMOUNT} OFF
          </Title>
          <Title level={4} style={{ margin: "0 0 6px", color: "#1F7A63", fontWeight: 700 }}>
            Your First Clean
          </Title>
          <Text
            type="secondary"
            style={{ display: "block", marginBottom: 24, fontSize: 14, lineHeight: "1.6" }}
          >
            Enter your email and we'll send you an exclusive ${PROMO_DISCOUNT_AMOUNT} discount
            code you can apply at checkout.
          </Text>

          <Space.Compact style={{ width: "100%", marginBottom: 16 }}>
            <Input
              size="large"
              prefix={<MailOutlined style={{ color: "#9CA3AF" }} />}
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onPressEnter={handleSubmit}
              style={{ flex: 1 }}
            />
            <Button
              type="primary"
              size="large"
              onClick={handleSubmit}
              loading={isSubmitting}
              style={{
                background: "#1F7A63",
                borderColor: "#1F7A63",
                fontWeight: 600,
                paddingInline: 24,
              }}
            >
              Send My Code
            </Button>
          </Space.Compact>

          <Text type="secondary" style={{ fontSize: 12 }}>
            No spam. We respect your privacy. Unsubscribe anytime.
          </Text>
        </div>
      ) : (
        // Success state
        <div>
          <CheckCircleFilled
            style={{ fontSize: 56, color: "#1F7A63", marginBottom: 16 }}
          />

          <Title level={3} style={{ margin: "0 0 8px", color: "#111827" }}>
            Your Code is Ready!
          </Title>
          <Text
            type="secondary"
            style={{ display: "block", marginBottom: 20, fontSize: 14 }}
          >
            We've also sent it to your email. Use it at checkout for ${PROMO_DISCOUNT_AMOUNT} off.
          </Text>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              padding: "16px 24px",
              background: "#F0FDF4",
              border: "2px dashed #1F7A63",
              borderRadius: 12,
              marginBottom: 20,
              cursor: "pointer",
            }}
            onClick={handleCopyCode}
          >
            <Text
              strong
              style={{
                fontSize: 24,
                letterSpacing: 2,
                color: "#1F7A63",
                fontFamily: "monospace",
              }}
            >
              {generatedCode}
            </Text>
            <CopyOutlined style={{ fontSize: 18, color: "#1F7A63" }} />
          </div>

          <Text type="secondary" style={{ fontSize: 12, display: "block", marginBottom: 20 }}>
            Click code to copy. It will be auto-applied to your booking.
          </Text>

          <Button
            type="primary"
            size="large"
            block
            onClick={() => setIsOpen(false)}
            style={{
              background: "#1F7A63",
              borderColor: "#1F7A63",
              fontWeight: 600,
              height: 48,
            }}
          >
            Continue Booking
          </Button>
        </div>
      )}
    </Modal>
  );
}
