import { Card, Typography, Divider, Space, Tag } from "antd";
import {
  HomeOutlined,
  ThunderboltOutlined,
  TagOutlined,
  GiftOutlined,
  CalendarOutlined,
  UpOutlined,
  DownOutlined,
  SafetyCertificateOutlined,
  TrophyOutlined,
  ExperimentOutlined,
  FileProtectOutlined,
  InfoCircleOutlined,
} from "@ant-design/icons";
import { useState } from "react";
import {
  calculateTotalPrice,
  bedroomOptions,
  extraServices,
  getActiveBundle,
  serviceCategories,
  isSixPlusBedroomQuoteOnly,
  SAME_DAY_PREMIUM,
  CUPBOARD_BUNDLE_DISCOUNT,
  hasCupboardBundleDiscount,
  hasWindowComboDiscount,
  PROMO_DISCOUNT_AMOUNT,
  type InstantQuoteFormState,
} from "@/lib/pricing-data";

const { Text, Title } = Typography;

interface PriceSummaryProps {
  formState: InstantQuoteFormState;
  className?: string;
  variant?: "sidebar" | "mobile" | "compact";
}

export function PriceSummary({
  formState,
  className,
  variant = "sidebar",
}: PriceSummaryProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const activeBundle = getActiveBundle(formState.furnished, formState.selectedService);
  const pricing = calculateTotalPrice(formState, bedroomOptions, extraServices, activeBundle);

  const selectedService = serviceCategories.find((s) => s.id === formState.selectedService);
  const isSixPlusQuoteFlow = isSixPlusBedroomQuoteOnly(formState.selectedService, formState.bedrooms);
  const selectedBedroom = bedroomOptions.find((b) => b.bedrooms === formState.bedrooms);
  const extrasCount =
    Object.values(formState.selectedExtras).reduce((sum, qty) => sum + qty, 0) +
    (formState.bundleSelected ? 1 : 0);

  if (variant === "compact") {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Text type="secondary">Total</Text>
        <Text strong style={{ fontSize: 24, color: "#1F7A63" }}>
          {isSixPlusQuoteFlow ? `Est. $${pricing.total}` : `$${pricing.total}`}
        </Text>
      </div>
    );
  }

  if (variant === "mobile") {
    return (
      <div
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          background: "#fff",
          borderTop: "1px solid #E5E7EB",
          boxShadow: "0 -4px 12px rgba(0,0,0,0.08)",
          zIndex: 50,
        }}
      >
        <div
          onClick={() => setIsExpanded(!isExpanded)}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "14px 16px",
            cursor: "pointer",
            background: "#F9FAFB",
          }}
        >
          <Space size={8}>
            <Text strong style={{ fontSize: 14 }}>
              {selectedService?.name || "Select a service"}
            </Text>
            {extrasCount > 0 && (
              <Tag color="green" style={{ fontSize: 11, margin: 0 }}>+{extrasCount} extras</Tag>
            )}
          </Space>
          <Space size={8}>
            <Text strong style={{ fontSize: 20, color: "#1F7A63" }}>
              {isSixPlusQuoteFlow ? `Est. $${pricing.total}` : `$${pricing.total}`}
            </Text>
            {isExpanded ? <DownOutlined style={{ fontSize: 12 }} /> : <UpOutlined style={{ fontSize: 12 }} />}
          </Space>
        </div>

        {isExpanded && (
          <div style={{ padding: 16, maxHeight: "50vh", overflowY: "auto" }}>
            <PriceBreakdown formState={formState} pricing={pricing} />
          </div>
        )}

        {pricing.promoDiscount > 0 && (
          <div style={{ padding: "0 16px 10px" }}>
            <PromoBadge discount={pricing.promoDiscount} />
          </div>
        )}
      </div>
    );
  }

  // Sidebar (default)
  return (
    <Card
      style={{ borderRadius: 16 }}
      styles={{ body: { padding: "20px" } }}
    >
      <Title level={4} style={{ marginBottom: 16 }}>Your Quote</Title>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {selectedService && (
          <div style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 14 }}>
            <HomeOutlined style={{ color: "#1F7A63", marginTop: 3, flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <Text strong>{selectedService.name}</Text>
              {selectedBedroom && (
                <Text type="secondary"> - {selectedBedroom.label}</Text>
              )}
            </div>
            <Text strong style={{ flexShrink: 0 }}>${pricing.basePrice}</Text>
          </div>
        )}

        {formState.bundleSelected && (
          <div style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 14 }}>
            <GiftOutlined style={{ color: "#1F7A63", marginTop: 3, flexShrink: 0 }} />
            <Text strong style={{ flex: 1, color: "#166B54" }}>{activeBundle.name}</Text>
            <Text strong style={{ color: "#1F7A63", flexShrink: 0 }}>
              {activeBundle.bundlePrice === 0 ? "Included" : `$${activeBundle.bundlePrice}`}
            </Text>
          </div>
        )}

        {Object.entries(formState.selectedExtras).map(([extraId, qty]) => {
          if (qty === 0) return null;
          const extra = extraServices.find((e) => e.id === extraId);
          if (!extra) return null;
          if (formState.bundleSelected && activeBundle.includedExtras.includes(extraId)) return null;
          return (
            <div key={extraId} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 14 }}>
              <CalendarOutlined style={{ color: "#9CA3AF", marginTop: 3, flexShrink: 0 }} />
              <Text style={{ flex: 1 }}>
                {extra.name}{qty > 1 && <Text type="secondary"> x{qty}</Text>}
              </Text>
              <Text strong style={{ flexShrink: 0 }}>${extra.price * qty}</Text>
            </div>
          );
        })}

        {formState.sameDayBooking && (
          <div style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 14 }}>
            <ThunderboltOutlined style={{ color: "#FFC857", marginTop: 3, flexShrink: 0 }} />
            <Text strong style={{ flex: 1, color: "#A16207" }}>Same Day Booking</Text>
            <Text strong style={{ color: "#E6A820", flexShrink: 0 }}>+${SAME_DAY_PREMIUM}</Text>
          </div>
        )}

        {hasCupboardBundleDiscount(formState.selectedExtras) && !formState.bundleSelected && (
          <div style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 14 }}>
            <GiftOutlined style={{ color: "#1F7A63", marginTop: 3, flexShrink: 0 }} />
            <Text strong style={{ flex: 1, color: "#166B54" }}>Kitchen Cupboards Bundle</Text>
            <Text strong style={{ color: "#1F7A63", flexShrink: 0 }}>-${CUPBOARD_BUNDLE_DISCOUNT}</Text>
          </div>
        )}

        {pricing.windowComboDiscount > 0 && (
          <div style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 14 }}>
            <GiftOutlined style={{ color: "#1F7A63", marginTop: 3, flexShrink: 0 }} />
            <Text strong style={{ flex: 1, color: "#166B54" }}>Window Combo (10% Off)</Text>
            <Text strong style={{ color: "#1F7A63", flexShrink: 0 }}>-${pricing.windowComboDiscount}</Text>
          </div>
        )}

        {pricing.promoDiscount > 0 && (
          <div style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 14 }}>
            <TagOutlined style={{ color: "#1F7A63", marginTop: 3, flexShrink: 0 }} />
            <Text strong style={{ flex: 1, color: "#166B54" }}>
              Promo Code: {formState.promoCode}
            </Text>
            <Text strong style={{ color: "#1F7A63", flexShrink: 0 }}>-${pricing.promoDiscount}</Text>
          </div>
        )}

        {!selectedService && (
          <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14 }}>
            <HomeOutlined style={{ color: "#9CA3AF" }} />
            <Text type="secondary">Select a service to see pricing</Text>
          </div>
        )}
      </div>

      <Divider style={{ margin: "16px 0" }} />

      <div>
        {pricing.promoDiscount > 0 && <PromoBadge discount={pricing.promoDiscount} />}

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", paddingTop: 10 }}>
          <Text strong style={{ fontSize: 16 }}>{isSixPlusQuoteFlow ? "Estimated Total" : "Total"}</Text>
          <Text strong style={{ fontSize: 30, color: "#1F7A63" }}>
            {isSixPlusQuoteFlow ? `Est. $${pricing.total}` : `$${pricing.total}`}
          </Text>
        </div>
      </div>

      <Divider style={{ margin: "14px 0 10px" }} />

      {/* Trust Badges */}
      <Space size={16}>
        <Space size={4}>
          <SafetyCertificateOutlined style={{ color: "#1F7A63", fontSize: 14 }} />
          <Text type="secondary" style={{ fontSize: 12 }}>Insured</Text>
        </Space>
        <Space size={4}>
          <TrophyOutlined style={{ color: "#1F7A63", fontSize: 14 }} />
          <Text type="secondary" style={{ fontSize: 12 }}>Guaranteed</Text>
        </Space>
        <Space size={4}>
          <ExperimentOutlined style={{ color: "#1F7A63", fontSize: 14 }} />
          <Text type="secondary" style={{ fontSize: 12 }}>Eco</Text>
        </Space>
      </Space>

      {/* Complete Clean Commitment - compact info */}
      <Divider style={{ margin: "14px 0 10px" }} />
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: 8,
          padding: "10px 12px",
          background: "#F0FDF4",
          borderRadius: 8,
          border: "1px solid #D1FAE5",
        }}
      >
        <FileProtectOutlined style={{ color: "#1F7A63", fontSize: 16, marginTop: 1, flexShrink: 0 }} />
        <div>
          <Text strong style={{ fontSize: 12, color: "#065F46", display: "block", marginBottom: 2 }}>
            Complete Clean Commitment
          </Text>
          <Text style={{ fontSize: 11, color: "#4B5563", lineHeight: "1.4" }}>
            Results-based service with up to 1hr extra at no charge.{" "}
            <a href="/terms-of-service" target="_blank" style={{ color: "#1F7A63", textDecoration: "underline" }}>
              Full details
            </a>
          </Text>
        </div>
      </div>

      {/* Deep Clean Recommendation */}
      {formState.selectedService === "residential" && (
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: 8,
            padding: "10px 12px",
            background: "#FFFBEB",
            borderRadius: 8,
            border: "1px solid #FDE68A",
            marginTop: 8,
          }}
        >
          <InfoCircleOutlined style={{ color: "#E6A820", fontSize: 14, marginTop: 1, flexShrink: 0 }} />
          <Text style={{ fontSize: 11, color: "#92400E", lineHeight: "1.4" }}>
            <strong>Not cleaned in a while?</strong> If your home hasn't been professionally cleaned 
            in over a month, consider our <strong>Deep Cleaning</strong> service for best results.
          </Text>
        </div>
      )}

      {isSixPlusQuoteFlow && (
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: 8,
            padding: "10px 12px",
            background: "#F0FAF6",
            borderRadius: 8,
            border: "1px solid #BFDBFE",
            marginTop: 8,
          }}
        >
          <InfoCircleOutlined style={{ color: "#2563EB", fontSize: 14, marginTop: 1, flexShrink: 0 }} />
          <Text style={{ fontSize: 11, color: "#1E3A8A", lineHeight: "1.4" }}>
            This is an estimated price for 6+ bedroom {selectedService?.name || "cleaning"}. Submit your request and our team will confirm the final quote by phone.
          </Text>
        </div>
      )}
    </Card>
  );
}

function PromoBadge({ discount }: { discount: number }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "8px 12px",
        background: "#F0FDF4",
        border: "1px solid #A7F3D0",
        borderRadius: 8,
      }}
    >
      <TagOutlined style={{ color: "#1F7A63" }} />
      <Text strong style={{ fontSize: 13, color: "#166B54" }}>
        ${discount} OFF Applied!
      </Text>
    </div>
  );
}

function PriceBreakdown({
  formState,
  pricing,
}: {
  formState: InstantQuoteFormState;
  pricing: ReturnType<typeof calculateTotalPrice>;
}) {
  const selectedBedroom = bedroomOptions.find((b) => b.bedrooms === formState.bedrooms);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 14 }}>
      {selectedBedroom && (
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <Text>{selectedBedroom.label} Clean</Text>
          <Text strong>${pricing.basePrice}</Text>
        </div>
      )}
      {formState.bundleSelected && (() => {
        const bundle = getActiveBundle(formState.furnished, formState.selectedService);
        return (
          <div style={{ display: "flex", justifyContent: "space-between", color: "#166B54" }}>
            <Text style={{ color: "inherit" }}>{bundle.name}</Text>
            <Text strong style={{ color: "inherit" }}>{bundle.bundlePrice === 0 ? "Included" : `$${bundle.bundlePrice}`}</Text>
          </div>
        );
      })()}
      {Object.entries(formState.selectedExtras).map(([extraId, qty]) => {
        if (qty === 0) return null;
        const extra = extraServices.find((e) => e.id === extraId);
        if (!extra) return null;
        if (formState.bundleSelected && getActiveBundle(formState.furnished, formState.selectedService).includedExtras.includes(extraId)) return null;
        return (
          <div key={extraId} style={{ display: "flex", justifyContent: "space-between" }}>
            <Text>{extra.name} {qty > 1 && `x${qty}`}</Text>
            <Text strong>${extra.price * qty}</Text>
          </div>
        );
      })}
      {formState.sameDayBooking && (
        <div style={{ display: "flex", justifyContent: "space-between", color: "#A16207" }}>
          <Text style={{ color: "inherit" }}>Same Day Booking</Text>
          <Text strong style={{ color: "inherit" }}>+${SAME_DAY_PREMIUM}</Text>
        </div>
      )}
      {hasCupboardBundleDiscount(formState.selectedExtras) && !formState.bundleSelected && (
        <div style={{ display: "flex", justifyContent: "space-between", color: "#166B54" }}>
          <Text style={{ color: "inherit" }}>Kitchen Cupboards Bundle</Text>
          <Text strong style={{ color: "inherit" }}>-${CUPBOARD_BUNDLE_DISCOUNT}</Text>
        </div>
      )}
      {pricing.windowComboDiscount > 0 && (
        <div style={{ display: "flex", justifyContent: "space-between", color: "#166B54" }}>
          <Text style={{ color: "inherit" }}>Window Combo (10% Off)</Text>
          <Text strong style={{ color: "inherit" }}>-${pricing.windowComboDiscount}</Text>
        </div>
      )}
      {pricing.promoDiscount > 0 && (
        <div style={{ display: "flex", justifyContent: "space-between", color: "#166B54" }}>
          <Text style={{ color: "inherit" }}>Promo: {formState.promoCode}</Text>
          <Text strong style={{ color: "inherit" }}>-${pricing.promoDiscount}</Text>
        </div>
      )}
    </div>
  );
}

export { calculateTotalPrice };
