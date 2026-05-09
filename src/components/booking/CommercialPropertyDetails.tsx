import { Card, InputNumber, Input, Typography, Space, Row, Col } from "antd";
import {
  ShopOutlined,
  ApartmentOutlined,
  MedicineBoxOutlined,
  ReadOutlined,
  CoffeeOutlined,
  AppstoreOutlined,
  CheckCircleFilled,
  HomeOutlined,
  RiseOutlined,
  BankOutlined,
  ToolOutlined,
  EllipsisOutlined,
} from "@ant-design/icons";
import {
  commercialPropertyTypes,
  buildingTypeOptions,
  type InstantQuoteFormState,
} from "@/lib/pricing-data";

const { Title, Text } = Typography;

// Richer commercial property type data with descriptions and better icons
const commercialPropertyData: Record<
  string,
  { icon: React.ReactNode; description: string }
> = {
  office: {
    icon: <ShopOutlined style={{ fontSize: 26 }} />,
    description: "Corporate offices, co-working spaces, reception areas",
  },
  warehouse: {
    icon: <ApartmentOutlined style={{ fontSize: 26 }} />,
    description: "Storage facilities, distribution centers, factory floors",
  },
  hospital: {
    icon: <MedicineBoxOutlined style={{ fontSize: 26 }} />,
    description: "Medical clinics, hospitals, aged care facilities",
  },
  school: {
    icon: <ReadOutlined style={{ fontSize: 26 }} />,
    description: "Schools, universities, childcare centres, libraries",
  },
  restaurant: {
    icon: <CoffeeOutlined style={{ fontSize: 26 }} />,
    description: "Restaurants, cafes, commercial kitchens, food courts",
  },
  other: {
    icon: <AppstoreOutlined style={{ fontSize: 26 }} />,
    description: "Retail stores, gyms, churches, community halls",
  },
};

// Building type data with icons and descriptions
const buildingTypeData: Record<
  string,
  { icon: React.ReactNode; description: string }
> = {
  "single-story": {
    icon: <HomeOutlined style={{ fontSize: 22 }} />,
    description: "Ground level only",
  },
  "multi-story": {
    icon: <ApartmentOutlined style={{ fontSize: 22 }} />,
    description: "2-5 levels",
  },
  "high-rise": {
    icon: <RiseOutlined style={{ fontSize: 22 }} />,
    description: "6+ levels",
  },
  industrial: {
    icon: <ToolOutlined style={{ fontSize: 22 }} />,
    description: "Warehouse / factory",
  },
  other: {
    icon: <EllipsisOutlined style={{ fontSize: 22 }} />,
    description: "Other structure",
  },
};

interface CommercialPropertyDetailsProps {
  formState: InstantQuoteFormState;
  onUpdate: (updates: Partial<InstantQuoteFormState>) => void;
}

export function CommercialPropertyDetails({
  formState,
  onUpdate,
}: CommercialPropertyDetailsProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
      {/* Commercial Property Type */}
      <div>
        <Title level={5} style={{ marginBottom: 4 }}>
          Type of Property
        </Title>
        <Text type="secondary" style={{ display: "block", marginBottom: 16, fontSize: 14 }}>
          Select the type of commercial property you need cleaned
        </Text>
        <Row gutter={[12, 12]}>
          {commercialPropertyTypes.map((type) => {
            const isSelected = formState.commercialPropertyType === type.id;
            const data = commercialPropertyData[type.id];
            return (
              <Col xs={24} sm={12} lg={8} key={type.id}>
                <Card
                  hoverable
                  onClick={() => onUpdate({ commercialPropertyType: type.id })}
                  style={{
                    borderColor: isSelected ? "#1F7A63" : "transparent",
                    borderWidth: 2,
                    background: isSelected ? "#F0FDF4" : "#fff",
                    cursor: "pointer",
                    transition: "all 0.25s ease",
                    height: "100%",
                    boxShadow: isSelected
                      ? "0 0 0 1px rgba(16, 185, 129, 0.2), 0 4px 12px rgba(16, 185, 129, 0.12)"
                      : "0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",
                  }}
                  styles={{
                    body: { padding: "18px 16px", position: "relative" },
                  }}
                >
                  {/* Checkmark */}
                  {isSelected && (
                    <CheckCircleFilled
                      style={{
                        position: "absolute",
                        top: 12,
                        right: 12,
                        fontSize: 18,
                        color: "#1F7A63",
                      }}
                    />
                  )}

                  {/* Icon circle */}
                  <div
                    style={{
                      width: 48,
                      height: 48,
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
                    {data?.icon}
                  </div>

                  {/* Label */}
                  <Text
                    strong
                    style={{
                      fontSize: 14,
                      display: "block",
                      marginBottom: 4,
                      color: isSelected ? "#1F7A63" : "#1F2937",
                    }}
                  >
                    {type.label}
                  </Text>

                  {/* Description */}
                  <Text
                    type="secondary"
                    style={{ fontSize: 13, lineHeight: "1.4", display: "block" }}
                  >
                    {data?.description}
                  </Text>
                </Card>
              </Col>
            );
          })}
        </Row>
      </div>

      {/* Number of Rooms & Approximate Area - side by side */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12}>
          <Card
            style={{
              borderRadius: 10,
              boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
              height: "100%",
            }}
            styles={{ body: { padding: "18px 16px" } }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 2 }}>
              <Title level={5} style={{ marginBottom: 0, fontSize: 14 }}>
                How Many Rooms
              </Title>
              <Text type="secondary" style={{ fontSize: 11, fontStyle: "italic" }}>Optional</Text>
            </div>
            <Text type="secondary" style={{ display: "block", marginBottom: 12, fontSize: 13 }}>
              Approximate number of rooms to clean
            </Text>
            <InputNumber
              min={1}
              max={200}
              value={formState.numberOfRooms || undefined}
              onChange={(value) => onUpdate({ numberOfRooms: value || 0 })}
              placeholder="e.g. 10"
              size="large"
              style={{ width: "100%" }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12}>
          <Card
            style={{
              borderRadius: 10,
              boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
              height: "100%",
            }}
            styles={{ body: { padding: "18px 16px" } }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 2 }}>
              <Title level={5} style={{ marginBottom: 0, fontSize: 14 }}>
                Approximate Area
              </Title>
              <Text type="secondary" style={{ fontSize: 11, fontStyle: "italic" }}>Optional</Text>
            </div>
            <Text type="secondary" style={{ display: "block", marginBottom: 12, fontSize: 13 }}>
              Estimated total area of the property
            </Text>
            <Input
              value={formState.approximateArea}
              onChange={(e) => onUpdate({ approximateArea: e.target.value })}
              placeholder="e.g. 500"
              size="large"
              suffix={<Text type="secondary" style={{ fontSize: 12 }}>sqm</Text>}
            />
          </Card>
        </Col>
      </Row>

      {/* Building Type - Visual cards */}
      <div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
          <Title level={5} style={{ marginBottom: 0 }}>
            Building Type
          </Title>
          <Text type="secondary" style={{ fontSize: 11, fontStyle: "italic" }}>Optional</Text>
        </div>
        <Text type="secondary" style={{ display: "block", marginBottom: 16, fontSize: 14 }}>
          Select the structure type of your building
        </Text>
        <Row gutter={[10, 10]}>
          {buildingTypeOptions.map((option) => {
            const isSelected = formState.buildingType === option.id;
            const data = buildingTypeData[option.id];
            return (
              <Col xs={12} sm={8} lg={4} key={option.id}>
                <Card
                  hoverable
                  onClick={() => onUpdate({ buildingType: option.id })}
                  style={{
                    borderColor: isSelected ? "#1F7A63" : "transparent",
                    borderWidth: 2,
                    background: isSelected ? "#F0FDF4" : "#fff",
                    cursor: "pointer",
                    textAlign: "center",
                    transition: "all 0.25s ease",
                    height: "100%",
                    boxShadow: isSelected
                      ? "0 0 0 1px rgba(16, 185, 129, 0.2), 0 2px 8px rgba(16, 185, 129, 0.1)"
                      : "0 1px 3px rgba(0,0,0,0.04)",
                  }}
                  styles={{
                    body: { padding: "14px 10px" },
                  }}
                >
                  <Space direction="vertical" size={4} align="center" style={{ width: "100%" }}>
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 10,
                        background: isSelected ? "#D1FAE5" : "#F3F4F6",
                        color: isSelected ? "#1F7A63" : "#6B7280",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "0 auto 4px",
                        transition: "all 0.25s",
                      }}
                    >
                      {data?.icon}
                    </div>
                    <Text
                      strong={isSelected}
                      style={{
                        fontSize: 13,
                        color: isSelected ? "#1F7A63" : "#374151",
                        display: "block",
                      }}
                    >
                      {option.label}
                    </Text>
                    <Text
                      type="secondary"
                      style={{ fontSize: 10, display: "block", lineHeight: "1.3" }}
                    >
                      {data?.description}
                    </Text>
                  </Space>
                </Card>
              </Col>
            );
          })}
        </Row>
      </div>
    </div>
  );
}
