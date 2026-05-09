import { useState, useEffect } from "react";
import { Button, Card, Tag, Typography, Space, Tooltip, Alert } from "antd";
import {
  CheckOutlined,
  PlusOutlined,
  MinusOutlined,
  GiftOutlined,
  InfoCircleOutlined,
  StarFilled,
  ThunderboltOutlined,
  CheckCircleFilled,
} from "@ant-design/icons";
import {
  extraServices,
  getActiveBundle,
  getExtrasByCategory,
  getCupboardBundleInfo,
  getWindowComboInfo,
  mostPopularExtras,
  CUPBOARD_BUNDLE_DISCOUNT,
  type InstantQuoteFormState,
  type ExtraService,
  type BundlePackage,
} from "@/lib/pricing-data";

const { Text, Title } = Typography;

interface EOLGuidanceProps {
  formState: InstantQuoteFormState;
  onUpdate: (updates: Partial<InstantQuoteFormState>) => void;
}

export function EOLGuidance({ formState, onUpdate }: EOLGuidanceProps) {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const [prevBedrooms, setPrevBedrooms] = useState(formState.bedrooms);
  const extrasByCategory = getExtrasByCategory();
  const cupboardBundleInfo = getCupboardBundleInfo(formState.selectedExtras);
  const isEOL = formState.selectedService === "end-of-lease";
  const isDeepClean = formState.selectedService === "deep-cleaning";
  const hasBundleService = isEOL || isDeepClean;
  const isEmptyProperty = formState.furnished === "empty";
  const activeBundle = getActiveBundle(formState.furnished, formState.selectedService);
  const windowComboInfo = getWindowComboInfo(formState.selectedExtras, formState.bundleSelected, activeBundle.includedExtras);
  const hiddenExtras = new Set(
    isEOL ? ["bathroom-deep", "toilet-extra"] : []
  );

  const filterByFurnished = (extra: ExtraService): boolean => {
    if (isEmptyProperty && extra.requiresFurnished) return false;
    return true;
  };

  const filterByServiceVisibility = (extra: ExtraService): boolean => {
    if (!hasBundleService) return true;
    if (hiddenExtras.has(extra.id)) return false;
    if (activeBundle.includedExtras.includes(extra.id)) return false;
    return true;
  };

  const popularExtras = extraServices
    .filter((e) => mostPopularExtras.includes(e.id))
    .filter(filterByFurnished)
    .filter(filterByServiceVisibility);

  useEffect(() => {
    if (hasBundleService && !formState.bundleSelected) {
      onUpdate({ bundleSelected: true });
    }
  }, [hasBundleService, formState.bundleSelected, onUpdate]);

  useEffect(() => {
    if (formState.bedrooms !== prevBedrooms && formState.bedrooms > 0) {
      const updatedExtras = { ...formState.selectedExtras };
      let hasChanges = false;
      Object.keys(updatedExtras).forEach((extraId) => {
        const extra = extraServices.find((e) => e.id === extraId);
        if (extra && extra.quantityType === "room" && updatedExtras[extraId] > 0) {
          const newQty = Math.min(formState.bedrooms, extra.maxQty || 10);
          if (updatedExtras[extraId] !== newQty) {
            updatedExtras[extraId] = newQty;
            hasChanges = true;
          }
        }
      });
      if (hasChanges) onUpdate({ selectedExtras: updatedExtras });
      setPrevBedrooms(formState.bedrooms);
    }
  }, [formState.bedrooms, formState.selectedExtras, prevBedrooms, onUpdate]);

  useEffect(() => {
    if (isEmptyProperty) {
      const updatedExtras = { ...formState.selectedExtras };
      let hasChanges = false;
      Object.keys(updatedExtras).forEach((extraId) => {
        const extra = extraServices.find((e) => e.id === extraId);
        if (extra && extra.requiresFurnished) {
          delete updatedExtras[extraId];
          hasChanges = true;
        }
      });
      if (hasChanges) onUpdate({ selectedExtras: updatedExtras });
    }
  }, [isEmptyProperty, formState.selectedExtras, onUpdate]);

  const toggleExpanded = (extraId: string) => {
    setExpandedItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(extraId)) {
        newSet.delete(extraId);
      } else {
        newSet.add(extraId);
      }
      return newSet;
    });
  };

  const getInitialQuantity = (extra: ExtraService): number => {
    if (extra.quantityType === "room" && formState.bedrooms > 0) {
      return Math.min(formState.bedrooms, extra.maxQty || 10);
    }
    return extra.minQty || 1;
  };

  const handleExtraToggle = (extraId: string, extra: ExtraService) => {
    const currentQty = formState.selectedExtras[extraId] || 0;
    if (currentQty === 0) {
      const newQty = extra.quantityType === "flat" ? 1 : getInitialQuantity(extra);
      onUpdate({ selectedExtras: { ...formState.selectedExtras, [extraId]: newQty } });
    } else {
      const { [extraId]: _, ...rest } = formState.selectedExtras;
      onUpdate({ selectedExtras: rest });
    }
  };

  const handleExtraQtyChange = (extraId: string, delta: number, extra: ExtraService) => {
    const currentQty = formState.selectedExtras[extraId] || 0;
    const newQty = Math.max(extra.minQty || 0, Math.min(extra.maxQty || 99, currentQty + delta));
    if (newQty === 0) {
      const { [extraId]: _, ...rest } = formState.selectedExtras;
      onUpdate({ selectedExtras: rest });
    } else {
      onUpdate({ selectedExtras: { ...formState.selectedExtras, [extraId]: newQty } });
    }
  };

  const handleBundleToggle = () => {
    if (hasBundleService) return;
    if (formState.bundleSelected) {
      const newExtras = { ...formState.selectedExtras };
      activeBundle.includedExtras.forEach((id) => delete newExtras[id]);
      onUpdate({ bundleSelected: false, selectedExtras: newExtras });
    } else {
      onUpdate({ bundleSelected: true });
    }
  };

  const renderExtraItem = (extra: ExtraService, showInPopular: boolean = false) => {
    const qty = formState.selectedExtras[extra.id] || 0;
    const isInActiveBundle = activeBundle.includedExtras.includes(extra.id);
    const isSelected = qty > 0 || (formState.bundleSelected && isInActiveBundle);
    const isInBundle = formState.bundleSelected && isInActiveBundle;
    const isExpanded = expandedItems.has(extra.id);
    const isFlat = extra.quantityType === "flat";
    const canIncrement = !isFlat && extra.quantityType !== undefined;

    return (
      <Card
        key={extra.id}
        size="small"
        style={{
          borderColor: isSelected ? "#A7F3D0" : undefined,
          background: isSelected ? "rgba(240, 253, 244, 0.5)" : undefined,
          opacity: isInBundle ? 0.6 : 1,
          marginBottom: 8,
          transition: "all 0.2s",
        }}
        styles={{ body: { padding: "12px 14px" } }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <Space size={6} wrap>
              <Text strong style={{ fontSize: 14 }}>{extra.name}</Text>
              {extra.eolRecommended && isEOL && (
                <ThunderboltOutlined style={{ color: "#FFC857", fontSize: 13 }} />
              )}
              {showInPopular && extra.popular && (
                <StarFilled style={{ color: "#FFC857", fontSize: 13 }} />
              )}
              {isInBundle && (
                <Tag color="green" style={{ fontSize: 11, margin: 0 }}>In Bundle</Tag>
              )}
              {extra.details && (
                <Tooltip title={<><strong>What's included:</strong><br />{extra.details}</>}>
                  <InfoCircleOutlined
                    onClick={(e) => { e.stopPropagation(); toggleExpanded(extra.id); }}
                    style={{
                      cursor: "pointer",
                      color: isExpanded ? "#1F7A63" : "#9CA3AF",
                      fontSize: 13,
                    }}
                  />
                </Tooltip>
              )}
            </Space>
            {extra.description && (
              <Text type="secondary" style={{ fontSize: 13, display: "block", marginTop: 2 }}>
                {extra.description}
              </Text>
            )}
            {extra.eolTip && isEOL && (
              <Text style={{ fontSize: 13, color: "#E6A820", display: "block", marginTop: 2 }}>
                {extra.eolTip}
              </Text>
            )}
            <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 4 }}>
              <Text strong style={{ fontSize: 14, color: "#1F7A63" }}>${extra.price}</Text>
              <Text type="secondary" style={{ fontSize: 12 }}>{extra.unit}</Text>
            </div>
          </div>

          {/* Quantity Controls */}
          <div style={{ marginLeft: 12, flexShrink: 0 }}>
            {isInBundle ? (
              <Text type="secondary" style={{ fontSize: 12 }}>Included</Text>
            ) : isSelected && canIncrement ? (
              <Space size={4}>
                <Button
                  size="small"
                  icon={<MinusOutlined />}
                  onClick={() => handleExtraQtyChange(extra.id, -1, extra)}
                />
                <span style={{ width: 28, textAlign: "center", fontWeight: 600, fontSize: 13, display: "inline-block" }}>
                  {qty}
                </span>
                <Button
                  size="small"
                  icon={<PlusOutlined />}
                  onClick={() => handleExtraQtyChange(extra.id, 1, extra)}
                  disabled={extra.maxQty !== undefined && qty >= extra.maxQty}
                />
              </Space>
            ) : isSelected && isFlat ? (
              <Button
                type="primary"
                size="small"
                icon={<CheckOutlined />}
                onClick={() => handleExtraToggle(extra.id, extra)}
                style={{ background: "#1F7A63", borderColor: "#1F7A63" }}
              >
                Added
              </Button>
            ) : (
              <Button
                size="small"
                onClick={() => handleExtraToggle(extra.id, extra)}
                style={{ color: "#1F7A63", borderColor: "#A7F3D0" }}
              >
                Add
              </Button>
            )}
          </div>
        </div>

        {/* Expandable details (mobile) */}
        {extra.details && isExpanded && (
          <div style={{ marginTop: 8, padding: "10px 12px", background: "#F0FDF4", borderRadius: 8, border: "1px solid #D1FAE5" }}>
            <Text strong style={{ fontSize: 13, color: "#065F46", display: "block", marginBottom: 4 }}>
              What's included:
            </Text>
            <Text style={{ fontSize: 13, color: "#4B5563", lineHeight: "1.5" }}>{extra.details}</Text>
          </div>
        )}
      </Card>
    );
  };

  // Calculate total value of bundle items for display
  const bundleItemsValue = activeBundle.includedExtras.reduce((sum, extraId) => {
    const extra = extraServices.find((e) => e.id === extraId);
    return sum + (extra?.price || 0);
  }, 0);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Auto-Included Bundle (EOL + Deep Cleaning) — shown first for prominence */}
      {hasBundleService && (
        <Card
          style={{
            borderColor: formState.bundleSelected ? "#1F7A63" : "#A7F3D0",
            borderWidth: 2,
            borderStyle: formState.bundleSelected ? "solid" : "dashed",
            background: formState.bundleSelected ? "#F0FDF4" : "rgba(240, 253, 244, 0.5)",
          }}
          styles={{ body: { padding: "14px 14px" } }}
        >
          {/* Header row — icon, title, tag inline */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <div style={{ padding: 8, borderRadius: 10, background: "#D1FAE5", flexShrink: 0 }}>
              <GiftOutlined style={{ fontSize: 20, color: "#1F7A63" }} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                <Text strong style={{ fontSize: 14, color: "#065F46" }}>{activeBundle.name}</Text>
                <Tag color="green" style={{ fontWeight: 600, fontSize: 11, margin: 0 }}>Included</Tag>
              </div>
              <Text style={{ fontSize: 13, color: "#166B54", display: "block", marginTop: 2 }}>
                ${bundleItemsValue} worth of services in your base price
              </Text>
            </div>
          </div>

          {/* Bundle items — compact 2-column grid on mobile */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3px 8px", marginBottom: 10 }}>
            {activeBundle.includedExtras.map((extraId) => {
              const extra = extraServices.find((e) => e.id === extraId);
              return extra ? (
                <div key={extraId} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 13, padding: "3px 0" }}>
                  <CheckCircleFilled style={{ color: "#1F7A63", fontSize: 13, flexShrink: 0 }} />
                  <Text style={{ color: "#065F46", fontSize: 13, lineHeight: 1.3 }}>{extra.name}</Text>
                </div>
              ) : null;
            })}
          </div>

          {/* Footer */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 8, borderTop: "1px solid #D1FAE5" }}>
            <Text style={{ fontSize: 13, color: "#065F46" }}>
              {isEOL ? "All included in base price" : "All included in base price"}
            </Text>
            <Button
              type="primary"
              onClick={handleBundleToggle}
              icon={<CheckOutlined />}
              disabled
              size="small"
              style={{ background: "#1F7A63", borderColor: "#1F7A63" }}
            >
              Included
            </Button>
          </div>
        </Card>
      )}

      {/* Transition from bundle to extras */}
      {hasBundleService && (
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "0 4px",
        }}>
          <div style={{ flex: 1, height: 1, background: "#E5E7EB" }} />
          <Text type="secondary" style={{ fontSize: 13, fontWeight: 500, whiteSpace: "nowrap" }}>
            Optional Add-Ons
          </Text>
          <div style={{ flex: 1, height: 1, background: "#E5E7EB" }} />
        </div>
      )}

      {hasBundleService && (
        <Text type="secondary" style={{ fontSize: 13, textAlign: "center", marginTop: -12 }}>
          Need more? Add extras to customise your clean below.
        </Text>
      )}

      {/* Most Popular Section */}
      {popularExtras.length > 0 && (
        <div>
          <Space size={8} style={{ marginBottom: 12 }}>
            <StarFilled style={{ color: "#FFC857" }} />
            <Title level={5} style={{ margin: 0, textTransform: "uppercase", letterSpacing: 1, fontSize: 13 }}>
              Most Popular
            </Title>
          </Space>
          <div>{popularExtras.map((extra) => renderExtraItem(extra, true))}</div>
        </div>
      )}

      {/* Kitchen Cupboards Bundle Suggestion */}
      {cupboardBundleInfo.hasOnlyOne && !formState.bundleSelected && !hasBundleService && (
        <Alert
          message="Complete your kitchen cupboards"
          description={`Add ${cupboardBundleInfo.hasOnlyOne === "inside" ? "outside" : "inside"} cupboards and save $${CUPBOARD_BUNDLE_DISCOUNT} with our automatic bundle discount!`}
          type="info"
          showIcon
          icon={<InfoCircleOutlined />}
          style={{ borderColor: "#99F6E4", background: "#F0FDFA" }}
        />
      )}

      {/* Kitchen Cupboards Bundle Applied */}
      {cupboardBundleInfo.hasDiscount && !formState.bundleSelected && !hasBundleService && (
        <Alert
          message="Kitchen Cupboards Bundle Applied!"
          description={`You saved $${CUPBOARD_BUNDLE_DISCOUNT} by adding both inside & outside cupboards`}
          type="success"
          showIcon
          icon={<CheckCircleFilled />}
        />
      )}

      {/* Window Combo Suggestion */}
      {windowComboInfo.hasOnlyOne && (
        <Alert
          message="Save 10% on windows"
          description={`Add ${windowComboInfo.hasOnlyOne === "inside" ? "outside" : "inside"} windows and save $${windowComboInfo.discountAmount} with our automatic 10% window combo discount!`}
          type="info"
          showIcon
          icon={<InfoCircleOutlined />}
          style={{ borderColor: "#99F6E4", background: "#F0FDFA" }}
        />
      )}

      {/* Window Combo Applied */}
      {windowComboInfo.hasDiscount && (
        <Alert
          message="Window Combo Discount Applied!"
          description={`You saved $${windowComboInfo.discountAmount} (10% off) by adding both inside & outside windows`}
          type="success"
          showIcon
          icon={<CheckCircleFilled />}
        />
      )}

      {/* EOL Recommended Extras Notice */}
      {isEOL && (
        <Alert
          message="Recommended for Bond Back"
          description="Items marked with a star are commonly required by real estate agents"
          type="warning"
          showIcon
          style={{ borderColor: "#FDE68A", background: "#FFFBEB" }}
        />
      )}

      {/* Extras by Category */}
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {Object.entries(extrasByCategory).map(([category, extras]) => {
          const filteredExtras = extras
            .filter((e) => !mostPopularExtras.includes(e.id))
            .filter(filterByFurnished)
            .filter(filterByServiceVisibility);
          if (filteredExtras.length === 0) return null;

          return (
            <div key={category}>
              <Title
                level={5}
                type="secondary"
                style={{
                  textTransform: "uppercase",
                  letterSpacing: 1,
                  fontSize: 13,
                  marginBottom: 12,
                }}
              >
                {category}
              </Title>
              <div>{filteredExtras.map((extra) => renderExtraItem(extra))}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
