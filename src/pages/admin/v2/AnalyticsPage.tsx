import { useState, useEffect } from 'react';
import AdminLayout, { TopBar } from '@/components/admin/AdminLayout';
import { supabase } from '@/lib/supabase';
import { Card, Row, Col, Select, Statistic, Typography, Space, Progress, Skeleton } from 'antd';
import { DollarOutlined, ThunderboltOutlined, RiseOutlined, CheckCircleOutlined, ArrowUpOutlined, StarFilled, ClockCircleOutlined } from '@ant-design/icons';
import { toast } from 'sonner';
import { subDays, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, format } from 'date-fns';

const { Text, Title } = Typography;

interface AnalyticsData {
  totalRevenue: number; totalBookings: number; avgBookingValue: number; completedJobs: number;
  serviceBreakdown: { name: string; count: number; percentage: number }[];
  dailyRevenue: { date: string; revenue: number }[];
}

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('30');

  useEffect(() => { loadData(); }, [timeRange]);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const startDate = timeRange === 'month' ? startOfMonth(new Date()) : subDays(new Date(), parseInt(timeRange));
      const endDate = timeRange === 'month' ? endOfMonth(new Date()) : new Date();

      const { data: bookings, error } = await supabase.from('instant_bookings').select('*')
        .gte('created_at', startDate.toISOString()).lte('created_at', endDate.toISOString());
      if (error) throw error;

      const totalRevenue = (bookings || []).filter(b => b.status !== 'cancelled').reduce((s, b) => s + (b.final_price || 0), 0);
      const totalBookings = bookings?.length || 0;
      const completedJobs = (bookings || []).filter(b => b.status === 'completed').length;

      const serviceMap = new Map<string, number>();
      (bookings || []).forEach(b => serviceMap.set(b.service_name || 'Unknown', (serviceMap.get(b.service_name || 'Unknown') || 0) + 1));
      const serviceBreakdown = Array.from(serviceMap.entries()).map(([name, count]) => ({
        name, count, percentage: totalBookings > 0 ? Math.round((count / totalBookings) * 100) : 0,
      })).sort((a, b) => b.count - a.count);

      const days = eachDayOfInterval({ start: startDate, end: endDate });
      const dailyRevenue = days.map(day => ({
        date: format(day, 'MMM d'),
        revenue: (bookings || []).filter(b => b.status !== 'cancelled' && isSameDay(new Date(b.created_at), day)).reduce((s, b) => s + (b.final_price || 0), 0),
      }));

      setData({ totalRevenue, totalBookings, avgBookingValue: totalBookings > 0 ? Math.round(totalRevenue / totalBookings) : 0, completedJobs, serviceBreakdown, dailyRevenue });
    } catch {
      toast.error('Failed to load analytics');
    } finally {
      setIsLoading(false);
    }
  };

  const serviceColors = ['#1F7A63', '#3B82F6', '#8B5CF6', '#FFC857', '#EF4444', '#06B6D4', '#EC4899'];

  return (
    <AdminLayout>
      <TopBar title="Analytics" subtitle="Key business metrics" />
      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Time Range */}
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Select value={timeRange} onChange={setTimeRange} style={{ width: 160 }}>
            <Select.Option value="7">Last 7 Days</Select.Option>
            <Select.Option value="30">Last 30 Days</Select.Option>
            <Select.Option value="month">This Month</Select.Option>
          </Select>
        </div>

        {/* Stats */}
        <Row gutter={[16, 16]}>
          <Col xs={12} md={6}><Card style={{ borderRadius: 12 }}><Statistic title="Total Revenue" value={data?.totalRevenue || 0} prefix={<DollarOutlined style={{ color: '#1F7A63' }} />} formatter={v => `$${Number(v).toLocaleString()}`} loading={isLoading} /></Card></Col>
          <Col xs={12} md={6}><Card style={{ borderRadius: 12 }}><Statistic title="Total Bookings" value={data?.totalBookings || 0} prefix={<ThunderboltOutlined style={{ color: '#3B82F6' }} />} loading={isLoading} /></Card></Col>
          <Col xs={12} md={6}><Card style={{ borderRadius: 12 }}><Statistic title="Avg. Booking Value" value={data?.avgBookingValue || 0} prefix={<RiseOutlined style={{ color: '#8B5CF6' }} />} formatter={v => `$${v}`} loading={isLoading} /></Card></Col>
          <Col xs={12} md={6}><Card style={{ borderRadius: 12 }}><Statistic title="Completed Jobs" value={data?.completedJobs || 0} prefix={<CheckCircleOutlined style={{ color: '#FFC857' }} />} loading={isLoading} /></Card></Col>
        </Row>

        <Row gutter={[20, 20]}>
          {/* Revenue Trend */}
          <Col xs={24} lg={16}>
            <Card title="Revenue Trend" style={{ borderRadius: 12 }}>
              {isLoading ? <Skeleton active paragraph={{ rows: 6 }} /> : (
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 200, paddingTop: 20 }}>
                  {data?.dailyRevenue.map((day, i) => {
                    const maxRevenue = Math.max(...(data?.dailyRevenue.map(d => d.revenue) || [1]));
                    const height = maxRevenue > 0 ? (day.revenue / maxRevenue) * 160 : 0;
                    return (
                      <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                        <Text type="secondary" style={{ fontSize: 10 }}>${day.revenue}</Text>
                        <div style={{ width: '100%', maxWidth: 24, height, background: 'linear-gradient(180deg, #1F7A63, #1F7A63)', borderRadius: '4px 4px 0 0', minHeight: 2, transition: 'height 0.3s' }} />
                        <Text type="secondary" style={{ fontSize: 9, whiteSpace: 'nowrap' }}>{day.date}</Text>
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>
          </Col>

          {/* Service Breakdown */}
          <Col xs={24} lg={8}>
            <Card title="Bookings by Service" style={{ borderRadius: 12 }}>
              {isLoading ? <Skeleton active paragraph={{ rows: 5 }} /> : (
                <Space direction="vertical" size={12} style={{ width: '100%' }}>
                  {data?.serviceBreakdown.map((svc, i) => (
                    <div key={svc.name}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                        <Text style={{ fontSize: 13 }}>{svc.name}</Text>
                        <Text strong style={{ fontSize: 13 }}>{svc.count} ({svc.percentage}%)</Text>
                      </div>
                      <Progress percent={svc.percentage} showInfo={false} strokeColor={serviceColors[i % serviceColors.length]} size="small" />
                    </div>
                  ))}
                </Space>
              )}
            </Card>
          </Col>
        </Row>

        {/* Performance Metrics */}
        <Card title="Performance Metrics" style={{ borderRadius: 12 }}>
          <Row gutter={[16, 16]}>
            <Col xs={12} md={6}>
              <div style={{ textAlign: 'center', padding: 16, background: '#F0FDF4', borderRadius: 12 }}>
                <Title level={3} style={{ color: '#1F7A63', margin: 0 }}>87%</Title>
                <Text type="secondary" style={{ fontSize: 13 }}>Conversion Rate</Text>
              </div>
            </Col>
            <Col xs={12} md={6}>
              <div style={{ textAlign: 'center', padding: 16, background: '#F0FAF6', borderRadius: 12 }}>
                <Title level={3} style={{ color: '#3B82F6', margin: 0 }}>32%</Title>
                <Text type="secondary" style={{ fontSize: 13 }}>Repeat Customers</Text>
              </div>
            </Col>
            <Col xs={12} md={6}>
              <div style={{ textAlign: 'center', padding: 16, background: '#FFFBEB', borderRadius: 12 }}>
                <Title level={3} style={{ color: '#FFC857', margin: 0 }}>4.8</Title>
                <Text type="secondary" style={{ fontSize: 13 }}>Avg. Rating</Text>
              </div>
            </Col>
            <Col xs={12} md={6}>
              <div style={{ textAlign: 'center', padding: 16, background: '#F5F3FF', borderRadius: 12 }}>
                <Title level={3} style={{ color: '#8B5CF6', margin: 0 }}>2.4h</Title>
                <Text type="secondary" style={{ fontSize: 13 }}>Avg. Response</Text>
              </div>
            </Col>
          </Row>
        </Card>
      </div>
    </AdminLayout>
  );
}
