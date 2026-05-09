import { Card, Typography, Row, Col, Tag } from "antd";
import {
  CheckCircleFilled,
  ArrowRightOutlined,
  HomeOutlined,
  KeyOutlined,
  ThunderboltOutlined,
  ShopOutlined,
  ScissorOutlined,
  AppstoreOutlined,
  CloudOutlined,
  SunOutlined,
  BuildOutlined,
  StarFilled,
} from "@ant-design/icons";
import { serviceCategories, type ServiceType, type ServiceCategory } from "@/lib/pricing-data";

const { Title, Text } = Typography;

const serviceIconMap: Record<string, React.ReactNode> = {
  residential: <HomeOutlined style={{ fontSize: 22 }} />,
  "end-of-lease": <KeyOutlined style={{ fontSize: 22 }} />,
  "deep-cleaning": <ThunderboltOutlined style={{ fontSize: 22 }} />,
  commercial: <ShopOutlined style={{ fontSize: 22 }} />,
  "carpet-cleaning": <ScissorOutlined style={{ fontSize: 22 }} />,
  "window-cleaning": <AppstoreOutlined style={{ fontSize: 22 }} />,
  "pressure-washing": <CloudOutlined style={{ fontSize: 22 }} />,
  "solar-panel": <SunOutlined style={{ fontSize: 22 }} />,
  "tile-grout": <BuildOutlined style={{ fontSize: 22 }} />,
};

interface ServiceCardsProps {
  selectedService: ServiceType | null;
  onServiceSelect: (serviceId: ServiceType) => void;
}

export function ServiceCards({ selectedService, onServiceSelect }: ServiceCardsProps) {
  return (
    <div>
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <Title level={4} style={{ marginBottom: 4 }}>
          What service do you need?
        </Title>
        <Text type="secondary" style={{ fontSize: 14 }}>
          Select a service to see instant pricing or request a free quote
        </Text>
      </div>

      <Row gutter={[12, 12]}>
        {serviceCategories.map((service) => (
          <Col xs={24} sm={12} lg={8} key={service.id}>
            <ServiceCard
              service={service}
              isSelected={selectedService === service.id}
              onSelect={() => onServiceSelect(service.id)}
            />
          </Col>
        ))}
      </Row>
    </div>
  );
}

interface ServiceCardProps {
  service: ServiceCategory;
  isSelected: boolean;
  onSelect: () => void;
}

function ServiceCard({ service, isSelected, onSelect }: ServiceCardProps) {
  const isQuoteOnly = service.pricingMode === "quote-only";

  return (
    <Card
      hoverable
      onClick={onSelect}
      role="button"
      tabIndex={0}
      aria-label={`Select ${service.name} service`}
      aria-pressed={isSelected}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      }}
      style={{
        borderColor: isSelected ? "#1F7A63" : "transparent",
        borderWidth: 2,
        background: isSelected ? "#F0FDF4" : "#fff",
        cursor: "pointer",
        height: "100%",
        transition: "all 0.25s ease",
        position: "relative",
        boxShadow: isSelected
          ? "0 0 0 1px rgba(16, 185, 129, 0.2), 0 4px 12px rgba(16, 185, 129, 0.12)"
          : "0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",
      }}
      styles={{
        body: { padding: "18px 16px", display: "flex", flexDirection: "column", height: "100%" },
      }}
    >
      {/* Selection checkmark */}
      {isSelected && (
        <CheckCircleFilled
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            fontSize: 20,
            color: "#1F7A63",
            zIndex: 2,
          }}
        />
      )}

      {/* Popular ribbon */}
      {service.popular && !isSelected && (
        <div
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            display: "flex",
            alignItems: "center",
            gap: 3,
            background: "#FFF3D6",
            color: "#92400E",
            fontSize: 10,
            fontWeight: 700,
            padding: "2px 8px",
            borderRadius: 10,
            textTransform: "uppercase",
            letterSpacing: 0.3,
          }}
        >
          <StarFilled style={{ fontSize: 9 }} /> Popular
        </div>
      )}

      {/* Icon */}
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 12,
          background: isSelected ? "#D1FAE5" : "#F3F4F6",
          color: isSelected ? "#1F7A63" : "#6B7280",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 12,
          transition: "all 0.25s",
        }}
      >
        {serviceIconMap[service.id] || <AppstoreOutlined style={{ fontSize: 22 }} />}
      </div>

      {/* Name */}
      <Text strong style={{ fontSize: 15, display: "block", marginBottom: 4, lineHeight: "1.3" }}>
        {service.name}
      </Text>

      {/* Description */}
      <Text
        type="secondary"
        style={{
          fontSize: 13,
          display: "block",
          marginBottom: 12,
          lineHeight: "1.5",
          flex: 1,
          color: "#6B7280",
        }}
      >
        {service.description}
      </Text>

      {/* Feature Tag */}
      {service.featureTag && (
        <div style={{ marginBottom: 10 }}>
          <Tag
            style={{
              background: isSelected ? "#D1FAE5" : "#F0FDF4",
              border: "1px solid #A7F3D0",
              color: "#166B54",
              fontSize: 11,
              fontWeight: 600,
              borderRadius: 4,
              padding: "1px 8px",
              margin: 0,
            }}
          >
            {service.featureTag}
          </Tag>
        </div>
      )}

      {/* Pricing / CTA */}
      {isQuoteOnly ? (
        <div style={{ marginTop: "auto" }}>
          {service.guidancePriceText && (
            <Text
              type="secondary"
              style={{
                display: "block",
                fontSize: 11,
                marginBottom: 6,
                color: "#6B7280",
                fontStyle: "italic",
              }}
            >
              {service.guidancePriceText}
            </Text>
          )}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "8px 12px",
              background: isSelected ? "#D1FAE5" : "#F0FDF4",
              borderRadius: 8,
            }}
          >
            <Text style={{ color: "#1F7A63", fontWeight: 600, fontSize: 14 }}>
              Get Free Quote
            </Text>
            <ArrowRightOutlined style={{ color: "#1F7A63", fontSize: 12 }} />
          </div>
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 12px",
            background: isSelected ? "#D1FAE5" : "#F9FAFB",
            borderRadius: 8,
            marginTop: "auto",
          }}
        >
          {service.price && service.priceUnit === "from" ? (
            <Text strong style={{ fontSize: 16, color: "#1F7A63" }}>
              From ${service.price}
            </Text>
          ) : (
            <>
              {service.price && (
                <Text strong style={{ fontSize: 18, color: "#1F7A63" }}>
                  ${service.price}
                </Text>
              )}
              {service.priceUnit && (
                <Text type="secondary" style={{ fontSize: 11 }}>
                  {service.priceUnit}
                </Text>
              )}
            </>
          )}
        </div>
      )}
    </Card>
  );
}

// Compact version for mobile bottom sheet
export function ServiceCardsCompact({
  selectedService,
  onServiceSelect,
}: ServiceCardsProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {serviceCategories.map((service) => {
        const isSelected = selectedService === service.id;
        const isQuoteOnly = service.pricingMode === "quote-only";

        return (
          <Card
            key={service.id}
            hoverable
            size="small"
            onClick={() => onServiceSelect(service.id)}
            style={{
              borderColor: isSelected ? "#1F7A63" : undefined,
              borderWidth: isSelected ? 2 : 1,
              background: isSelected ? "#F0FDF4" : undefined,
              cursor: "pointer",
            }}
            styles={{
              body: { padding: "10px 14px" },
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  padding: 8,
                  borderRadius: 8,
                  background: isSelected ? "#D1FAE5" : "#F3F4F6",
                  color: isSelected ? "#1F7A63" : "#6B7280",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {serviceIconMap[service.id] || <AppstoreOutlined style={{ fontSize: 20 }} />}
              </div>
              <div style={{ flex: 1 }}>
                <Text strong style={{ fontSize: 14 }}>
                  {service.name}
                </Text>
                {!isQuoteOnly && service.price && (
                  <Text type="secondary" style={{ display: "block", fontSize: 12 }}>
                    From ${service.price}
                  </Text>
                )}
                {isQuoteOnly && (
                  <Text style={{ display: "block", fontSize: 12, color: "#1F7A63" }}>
                    Free Quote
                    {service.guidancePriceText && (
                      <span style={{ color: "#9CA3AF", fontStyle: "italic", marginLeft: 6, fontSize: 11 }}>
                        ({service.guidancePriceText})
                      </span>
                    )}
                  </Text>
                )}
              </div>
              {isSelected && (
                <CheckCircleFilled style={{ fontSize: 18, color: "#1F7A63" }} />
              )}
            </div>
          </Card>
        );
      })}
    </div>
  );
}
