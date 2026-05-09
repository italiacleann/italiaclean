import { Space, Typography } from "antd";
import {
  SafetyCertificateOutlined,
  TrophyOutlined,
  ClockCircleOutlined,
  EnvironmentOutlined,
  ExperimentOutlined,
  DollarOutlined,
} from "@ant-design/icons";

const { Text } = Typography;

interface TrustBadgeItem {
  icon: React.ReactNode;
  label: string;
  highlight?: boolean;
}

const trustBadges: TrustBadgeItem[] = [
  { icon: <DollarOutlined />, label: "Free Quote - No Payment Required", highlight: true },
  { icon: <SafetyCertificateOutlined />, label: "Fully Insured" },
  { icon: <TrophyOutlined />, label: "100% Guarantee" },
  { icon: <ClockCircleOutlined />, label: "12+ Years" },
  { icon: <EnvironmentOutlined />, label: "local expert in Italy" },
  { icon: <ExperimentOutlined />, label: "Eco-Friendly" },
];

interface TrustBadgesProps {
  variant?: "horizontal" | "vertical" | "compact";
  className?: string;
}

export function TrustBadges({ variant = "horizontal", className }: TrustBadgesProps) {
  if (variant === "compact") {
    return (
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }} className={className}>
        {trustBadges.map((badge) => (
          <div
            key={badge.label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "4px 10px",
              background: badge.highlight ? "#F0FDF4" : "#F9FAFB",
              borderRadius: 20,
              border: badge.highlight ? "1px solid #A7F3D0" : "1px solid transparent",
            }}
          >
            <span style={{ color: "#1F7A63", fontSize: 14 }}>{badge.icon}</span>
            <Text
              style={{
                fontSize: 13,
                fontWeight: badge.highlight ? 600 : 500,
                color: badge.highlight ? "#166B54" : "#6B7280",
              }}
            >
              {badge.label}
            </Text>
          </div>
        ))}
      </div>
    );
  }

  if (variant === "vertical") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }} className={className}>
        {trustBadges.map((badge) => (
          <div key={badge.label} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14 }}>
            <div style={{ padding: 6, borderRadius: 8, background: "#D1FAE5", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "#1F7A63", fontSize: 16 }}>{badge.icon}</span>
            </div>
            <Text type="secondary">{badge.label}</Text>
          </div>
        ))}
      </div>
    );
  }

  // Horizontal (default)
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        padding: "12px 16px",
        background: "#fff",
        borderRadius: 12,
        border: "1px solid #F3F4F6",
        boxShadow: "0 1px 2px rgba(0,0,0,0.03)",
      }}
      className={className}
    >
      {trustBadges.map((badge, index) => (
        <div key={badge.label} style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              padding: badge.highlight ? "4px 12px" : "4px 8px",
              background: badge.highlight ? "#F0FDF4" : "transparent",
              borderRadius: badge.highlight ? 20 : 0,
              border: badge.highlight ? "1px solid #A7F3D0" : "none",
            }}
          >
            <span style={{ color: "#1F7A63", fontSize: badge.highlight ? 14 : 14 }}>
              {badge.icon}
            </span>
            <Text
              style={{
                fontSize: 13,
                fontWeight: badge.highlight ? 600 : 500,
                color: badge.highlight ? "#166B54" : "#6B7280",
                whiteSpace: "nowrap",
              }}
            >
              {badge.label}
            </Text>
          </div>
          {index < trustBadges.length - 1 && !badge.highlight && (
            <span style={{ color: "#E5E7EB", margin: "0 4px", fontSize: 10 }}>|</span>
          )}
        </div>
      ))}
    </div>
  );
}

export function TrustBadgesMini() {
  return (
    <Space size={16}>
      <Space size={4}>
        <DollarOutlined style={{ color: "#1F7A63", fontSize: 14 }} />
        <Text type="secondary" style={{ fontSize: 12 }}>Free Quote</Text>
      </Space>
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
  );
}
