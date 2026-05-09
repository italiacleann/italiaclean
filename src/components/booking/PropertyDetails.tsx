import { useRef, useEffect, useState } from "react";
import { Card, Typography, Row, Col, Space, Badge } from "antd";
import { CheckCircleFilled, ArrowDownOutlined, CheckOutlined } from "@ant-design/icons";
import {
  propertyTypes,
  bedroomOptions,
  bathroomOptions,
  endOfLeaseBedroomPricing,
  deepCleaningBedroomPricing,
  serviceCategories,
  type ServiceType,
  type InstantQuoteFormState,
} from "@/lib/pricing-data";

const { Title, Text } = Typography;

interface PropertyDetailsProps {
  formState: InstantQuoteFormState;
  onUpdate: (updates: Partial<InstantQuoteFormState>) => void;
  showFurnished?: boolean;
  selectedService?: ServiceType | null;
}

export function PropertyDetails({
  formState,
  onUpdate,
  showFurnished: showFurnishedProp = false,
  selectedService = null,
}: PropertyDetailsProps) {
  // Progressive reveal: show next section only after previous is filled
  const canShowBedrooms = formState.propertyType !== "";
  const canShowBathrooms = formState.bedrooms > 0;
  const canShowFurnished = showFurnishedProp && formState.bathrooms > 0;

  // Refs for auto-scroll
  const bedroomsRef = useRef<HTMLDivElement>(null);
  const bathroomsRef = useRef<HTMLDivElement>(null);
  const furnishedRef = useRef<HTMLDivElement>(null);

  // Track previous values so we only scroll on change
  const [prevPropertyType, setPrevPropertyType] = useState(formState.propertyType);
  const [prevBedrooms, setPrevBedrooms] = useState(formState.bedrooms);
  const [prevBathrooms, setPrevBathrooms] = useState(formState.bathrooms);

  useEffect(() => {
    if (formState.propertyType !== "" && formState.propertyType !== prevPropertyType) {
      setPrevPropertyType(formState.propertyType);
      setTimeout(() => {
        bedroomsRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 80);
    }
  }, [formState.propertyType, prevPropertyType]);

  useEffect(() => {
    if (formState.bedrooms > 0 && formState.bedrooms !== prevBedrooms) {
      setPrevBedrooms(formState.bedrooms);
      setTimeout(() => {
        bathroomsRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 80);
    }
  }, [formState.bedrooms, prevBedrooms]);

  useEffect(() => {
    if (showFurnishedProp && formState.bathrooms > 0 && formState.bathrooms !== prevBathrooms) {
      setPrevBathrooms(formState.bathrooms);
      setTimeout(() => {
        furnishedRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 80);
    }
  }, [formState.bathrooms, prevBathrooms, showFurnishedProp]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
      {/* Property Type */}
      <div>
        <Title level={5} style={{ marginBottom: 4 }}>Property Type</Title>
        <Text type="secondary" style={{ display: "block", marginBottom: 14 }}>
          Select your property type
        </Text>
        {/* Prompt indicator when nothing selected yet */}
        {formState.propertyType === "" && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              marginBottom: 10,
              padding: "6px 12px",
              background: "#FFF3D6",
              borderRadius: 8,
              border: "1px solid #FDE68A",
            }}
          >
            <ArrowDownOutlined style={{ color: "#E6A820", fontSize: 13 }} />
            <Text style={{ fontSize: 13, color: "#92400E", fontWeight: 500 }}>
              Tap one of the options below to continue
            </Text>
          </div>
        )}
        <Row gutter={[10, 10]}>
          {propertyTypes.map((type) => {
            const isSelected = formState.propertyType === type.id;
            return (
              <Col xs={8} sm={4} key={type.id}>
                <Card
                  hoverable
                  onClick={() => onUpdate({ propertyType: type.id })}
                  role="button"
                  tabIndex={0}
                  aria-label={`Select ${type.label} property type`}
                  aria-pressed={isSelected}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onUpdate({ propertyType: type.id });
                    }
                  }}
                  style={{
                    borderColor: isSelected ? "#1F7A63" : undefined,
                    borderWidth: isSelected ? 2 : 1,
                    background: isSelected ? "#F0FDF4" : undefined,
                    cursor: "pointer",
                    textAlign: "center",
                    transition: "all 0.2s",
                  }}
                  styles={{
                    body: { padding: "12px 8px" },
                  }}
                >
                  <div style={{ fontSize: 28, marginBottom: 4 }}>{type.icon}</div>
                  <Text
                    strong={isSelected}
                    style={{ fontSize: 13, color: isSelected ? "#1F7A63" : undefined }}
                  >
                    {type.label}
                  </Text>
                </Card>
              </Col>
            );
          })}
        </Row>
      </div>

      {/* Bedrooms - revealed after property type selected */}
      {canShowBedrooms && (
      <div ref={bedroomsRef}>
        <Title level={5} style={{ marginBottom: 4 }}>Number of Bedrooms</Title>
        <Text type="secondary" style={{ display: "block", marginBottom: 14 }}>
          Select how many bedrooms your property has
        </Text>
        <Row gutter={[10, 10]}>
          {bedroomOptions.map((option) => {
            const isSelected = formState.bedrooms === option.bedrooms;
            const isEOL = selectedService === "end-of-lease";
            const isDeep = selectedService === "deep-cleaning";
            const isSixPlusQuote = option.bedrooms >= 6;
            const displayPrice = isEOL
              ? endOfLeaseBedroomPricing[option.bedrooms]
              : isDeep
                ? deepCleaningBedroomPricing[option.bedrooms]
                : option.price;
            const cardContent = (
              <Card
                hoverable
                onClick={() => onUpdate({ bedrooms: option.bedrooms })}
                role="button"
                tabIndex={0}
                aria-label={`Select ${option.label}`}
                aria-pressed={isSelected}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onUpdate({ bedrooms: option.bedrooms });
                  }
                }}
                style={{
                  borderColor: isSelected ? "#1F7A63" : undefined,
                  borderWidth: isSelected ? 2 : 1,
                  background: isSelected ? "#F0FDF4" : undefined,
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
                styles={{
                  body: { padding: "14px 12px" },
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Text strong style={{ fontSize: 14 }}>{option.label}</Text>
                  {isSelected && (
                    <CheckCircleFilled style={{ fontSize: 16, color: "#1F7A63" }} />
                  )}
                </div>
                <Text type="secondary" style={{ fontSize: 13, display: "block", marginTop: 4 }}>
                  {option.description}
                </Text>
                <div style={{ marginTop: 8 }}>
                  <Text strong style={{ fontSize: 18, color: "#1F7A63" }}>
                    {isSixPlusQuote ? `Estimated $${displayPrice}` : `$${displayPrice}`}
                  </Text>
                </div>
              </Card>
            );

            return (
              <Col xs={12} sm={8} key={option.id}>
                {option.popular ? (
                  <Badge.Ribbon text="Popular" color="#1F7A63" style={{ fontSize: 10 }}>
                    {cardContent}
                  </Badge.Ribbon>
                ) : (
                  cardContent
                )}
              </Col>
            );
          })}
        </Row>
      </div>
      )}

      {/* What's Included - shown after bedrooms selected */}
      {canShowBathrooms && (() => {
        const currentService = serviceCategories.find((s) => s.id === selectedService);
        const whatsIncluded = currentService?.whatsIncluded;
        if (!whatsIncluded || whatsIncluded.length === 0) return null;
        return (
          <div
            style={{
              padding: "14px 16px",
              background: "#F0FDF4",
              borderRadius: 10,
              border: "1px solid #D1FAE5",
            }}
          >
            <Text strong style={{ fontSize: 14, color: "#065F46", display: "block", marginBottom: 8 }}>
              What's included in your {currentService?.name}:
            </Text>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {whatsIncluded.map((item, idx) => (
                <div key={idx} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <CheckOutlined style={{ color: "#1F7A63", fontSize: 13, marginTop: 3, flexShrink: 0 }} />
                  <Text style={{ fontSize: 13, color: "#374151", lineHeight: "1.5" }}>{item}</Text>
                </div>
              ))}
            </div>
          </div>
        );
      })()}

      {/* Bathrooms - revealed after bedrooms selected */}
      {canShowBathrooms && (
      <div ref={bathroomsRef}>
        <Title level={5} style={{ marginBottom: 4 }}>Number of Bathrooms</Title>
        <Text type="secondary" style={{ display: "block", marginBottom: 14 }}>
          Select the number of bathrooms
        </Text>
        <Space wrap>
          {bathroomOptions.map((option) => {
            const isSelected = formState.bathrooms === option.value;
            return (
              <div
                key={option.id}
                onClick={() => onUpdate({ bathrooms: option.value })}
                role="button"
                tabIndex={0}
                aria-label={`Select ${option.label}`}
                aria-pressed={isSelected}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onUpdate({ bathrooms: option.value });
                  }
                }}
                style={{
                  padding: "8px 20px",
                  borderRadius: 24,
                  border: `2px solid ${isSelected ? "#1F7A63" : "#E5E7EB"}`,
                  background: isSelected ? "#1F7A63" : "transparent",
                  color: isSelected ? "#fff" : undefined,
                  cursor: "pointer",
                  fontWeight: 500,
                  fontSize: 14,
                  transition: "all 0.2s",
                  userSelect: "none",
                }}
              >
                {option.label}
              </div>
            );
          })}
        </Space>
      </div>
      )}

      {/* Furnished/Empty (for EOL) - revealed after bathrooms selected */}
      {canShowFurnished && (
        <div ref={furnishedRef}>
          <Title level={5} style={{ marginBottom: 4 }}>
            Is the property furnished or empty?
          </Title>
          <Text type="secondary" style={{ display: "block", marginBottom: 14 }}>
            This helps us recommend the right extras for your bond back
          </Text>
          <Row gutter={[10, 10]}>
            <Col xs={12}>
              <Card
                hoverable
                onClick={() => onUpdate({ furnished: "furnished" })}
                style={{
                  borderColor: formState.furnished === "furnished" ? "#1F7A63" : undefined,
                  borderWidth: formState.furnished === "furnished" ? 2 : 1,
                  background: formState.furnished === "furnished" ? "#F0FDF4" : undefined,
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
                styles={{
                  body: { padding: "12px 10px" },
                }}
              >
                <Space size={8}>
                  <div
                    style={{
                      padding: 8,
                      borderRadius: 10,
                      background: formState.furnished === "furnished" ? "#D1FAE5" : "#F3F4F6",
                      flexShrink: 0,
                    }}
                  >
                    <span style={{ fontSize: 20 }}>???</span>
                  </div>
                  <div style={{ whiteSpace: "nowrap", minWidth: 0 }}>
                    <Text strong style={{ display: "block", fontSize: 14 }}>Furnished</Text>
                    <Text type="secondary" style={{ fontSize: 12 }}>With furniture</Text>
                  </div>
                </Space>
              </Card>
            </Col>
            <Col xs={12}>
              <Card
                hoverable
                onClick={() => onUpdate({ furnished: "empty" })}
                style={{
                  borderColor: formState.furnished === "empty" ? "#1F7A63" : undefined,
                  borderWidth: formState.furnished === "empty" ? 2 : 1,
                  background: formState.furnished === "empty" ? "#F0FDF4" : undefined,
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
                styles={{
                  body: { padding: "12px 10px" },
                }}
              >
                <Space size={8}>
                  <div
                    style={{
                      padding: 8,
                      borderRadius: 10,
                      background: formState.furnished === "empty" ? "#D1FAE5" : "#F3F4F6",
                      flexShrink: 0,
                    }}
                  >
                    <span style={{ fontSize: 20 }}>??</span>
                  </div>
                  <div style={{ whiteSpace: "nowrap", minWidth: 0 }}>
                    <Text strong style={{ display: "block", fontSize: 14 }}>Empty</Text>
                    <Text type="secondary" style={{ fontSize: 12 }}>All moved out</Text>
                  </div>
                </Space>
              </Card>
            </Col>
          </Row>
        </div>
      )}
    </div>
  );
}
