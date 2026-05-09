import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout, { TopBar } from '@/components/admin/AdminLayout';
import { supabase } from '@/lib/supabase';
import { Card, Statistic, Row, Col, Typography, Space, Button, Tag, List, Skeleton, Empty } from 'antd';
import {
  ThunderboltOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
  DollarOutlined,
  ArrowRightOutlined,
  ArrowUpOutlined,
  ReloadOutlined,
  MessageOutlined,
  TeamOutlined,
  UserOutlined,
  RiseOutlined,
  ClockCircleOutlined,
  StarOutlined,
  FundProjectionScreenOutlined,
  FileTextOutlined,
  ExclamationCircleFilled,
} from '@ant-design/icons';
import { toast } from 'sonner';
import { format, formatDistanceToNow, isToday, startOfWeek, startOfMonth } from 'date-fns';

const { Text, Title } = Typography;

interface DashboardStats {
  totalInstantBookings: number;
  pendingInstantBookings: number;
  confirmedToday: number;
  completedThisWeek: number;
  instantBookingsRevenue: number;
  revenueThisMonth: number;
  totalContacts: number;
  unreadContacts: number;
  newAdsLeads: number;
  totalAdsLeads: number;
  pendingAdsBookings: number;
  totalAdsBookings: number;
  totalQuotes: number;
  newQuotes: number;
}

interface ActivityItem {
  id: string;
  type: 'booking' | 'contact' | 'ads_lead' | 'ads_booking';
  title: string;
  description: string;
  time: string;
  status?: string;
}

const statusTagColor: Record<string, string> = {
  pending: 'orange',
  confirmed: 'blue',
  completed: 'green',
  cancelled: 'red',
  unread: 'purple',
  in_progress: 'cyan',
  new: 'red',
  contacted: 'blue',
  qualified: 'orange',
  converted: 'green',
  archived: 'default',
};

export default function DashboardPage() {
  const navigate = useNavigate();
  const [stats, setStats] = useState<DashboardStats>({
    totalInstantBookings: 0, pendingInstantBookings: 0, confirmedToday: 0, completedThisWeek: 0,
    instantBookingsRevenue: 0, revenueThisMonth: 0, totalContacts: 0, unreadContacts: 0,
    newAdsLeads: 0, totalAdsLeads: 0, pendingAdsBookings: 0, totalAdsBookings: 0,
    totalQuotes: 0, newQuotes: 0,
  });
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => { loadDashboardData(); }, []);

  const loadDashboardData = async () => {
    try {
      setIsLoading(true);

      const [
        { data: instantBookings, error: bookingsError },
        { data: contacts, error: contactsError },
        { data: adsLeads, error: adsLeadsError },
        { data: adsBookings, error: adsBookingsError },
        { data: quoteRows, error: quotesError },
      ] = await Promise.all([
        supabase.from('instant_bookings').select('*').order('created_at', { ascending: false }),
        supabase.from('contact_messages').select('*').order('created_at', { ascending: false }),
        supabase.from('ads_leads').select('*').order('created_at', { ascending: false }),
        supabase.from('ads_bookings').select('*').order('created_at', { ascending: false }),
        supabase.from('quotes').select('id,name,email,services,status,created_at').order('created_at', { ascending: false }),
      ]);

      if (bookingsError) throw bookingsError;
      if (contactsError) throw contactsError;
      if (adsLeadsError) console.error('ads_leads error:', adsLeadsError);
      if (adsBookingsError) console.error('ads_bookings error:', adsBookingsError);
      if (quotesError) console.error('quotes error:', quotesError);

      const now = new Date();
      const weekStart = startOfWeek(now);
      const monthStart = startOfMonth(now);

      const pendingInstant = instantBookings?.filter(b => b.status === 'pending').length || 0;
      const confirmedToday = instantBookings?.filter(b => b.status === 'confirmed' && isToday(new Date(b.created_at))).length || 0;
      const completedThisWeek = instantBookings?.filter(b => b.status === 'completed' && new Date(b.created_at) >= weekStart).length || 0;
      const totalRevenue = instantBookings?.filter(b => b.status !== 'cancelled').reduce((sum, b) => sum + (b.final_price || 0), 0) || 0;
      const monthlyRevenue = instantBookings?.filter(b => b.status !== 'cancelled' && new Date(b.created_at) >= monthStart).reduce((sum, b) => sum + (b.final_price || 0), 0) || 0;
      const unreadContacts = contacts?.filter(c => c.status === 'unread').length || 0;

      const newAdsLeads = adsLeads?.filter(l => l.status === 'new').length || 0;
      const pendingAdsBookings = adsBookings?.filter(b => b.status === 'pending').length || 0;
      const totalQuotes = quoteRows?.length || 0;
      const newQuotes = quoteRows?.filter(q => (q.status || 'new') === 'new').length || 0;

      setStats({
        totalInstantBookings: instantBookings?.length || 0, pendingInstantBookings: pendingInstant,
        confirmedToday, completedThisWeek, instantBookingsRevenue: totalRevenue,
        revenueThisMonth: monthlyRevenue, totalContacts: contacts?.length || 0, unreadContacts,
        newAdsLeads, totalAdsLeads: adsLeads?.length || 0,
        pendingAdsBookings, totalAdsBookings: adsBookings?.length || 0,
        totalQuotes, newQuotes,
      });

      const activityItems: ActivityItem[] = [];

      instantBookings?.slice(0, 4).forEach(b => {
        activityItems.push({ id: b.id, type: 'booking', title: `${b.first_name} ${b.last_name}`, description: `${b.service_name} - ${b.suburb}`, time: b.created_at, status: b.status });
      });
      contacts?.slice(0, 8).forEach(c => {
        activityItems.push({ id: c.id, type: 'contact', title: c.name || 'Anonymous', description: (c.subject ? `${c.subject} — ` : '') + (c.message?.substring(0, 60) ?? '') + (c.message && c.message.length > 60 ? '…' : ''), time: c.created_at, status: c.status });
      });
      adsLeads?.slice(0, 3).forEach(l => {
        activityItems.push({ id: l.id, type: 'ads_lead', title: l.name, description: `${l.service || 'General enquiry'} � ${l.phone}`, time: l.created_at, status: l.status });
      });
      adsBookings?.slice(0, 3).forEach(b => {
        activityItems.push({ id: b.id, type: 'ads_booking', title: b.name, description: `${(b.services || []).slice(0, 2).join(', ')} � ${b.suburb}`, time: b.created_at, status: b.status });
      });

      activityItems.sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());
      setActivities(activityItems.slice(0, 10));
    } catch (error) {
      console.error('Error loading dashboard:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setIsLoading(false);
    }
  };

  const activityIcon = (type: ActivityItem['type']) => {
    if (type === 'booking') return { bg: '#D1FAE5', color: '#1F7A63', icon: <ThunderboltOutlined /> };
    if (type === 'contact') return { bg: '#EDE9FE', color: '#7C3AED', icon: <MessageOutlined /> };
    if (type === 'ads_lead') return { bg: '#FFF3D6', color: '#E6A820', icon: <FundProjectionScreenOutlined /> };
    return { bg: '#DBEAFE', color: '#2563EB', icon: <FileTextOutlined /> };
  };

  return (
    <AdminLayout>
      <TopBar title="Dashboard" subtitle={`Welcome back! Here's what's happening today, ${format(new Date(), 'EEEE, MMMM d')}`} />

      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 24 }}>

        {/* Instant Bookings Stats */}
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} lg={6}>
            <Card hoverable onClick={() => navigate('/admin/instant-bookings')} style={{ borderRadius: 12 }}>
              <Statistic title="Instant Bookings" value={stats.totalInstantBookings} prefix={<ThunderboltOutlined style={{ color: '#1F7A63' }} />} loading={isLoading} />
              <Text type="secondary" style={{ fontSize: 12 }}><ArrowUpOutlined style={{ color: '#1F7A63' }} /> {stats.pendingInstantBookings} pending</Text>
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic title="Today's Confirmed" value={stats.confirmedToday} prefix={<CalendarOutlined style={{ color: '#3B82F6' }} />} loading={isLoading} />
              <Text type="secondary" style={{ fontSize: 12 }}>Confirmed for today</Text>
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic title="Completed This Week" value={stats.completedThisWeek} prefix={<CheckCircleOutlined style={{ color: '#8B5CF6' }} />} loading={isLoading} />
              <Text type="secondary" style={{ fontSize: 12 }}>Jobs completed</Text>
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic title="Revenue" value={stats.instantBookingsRevenue} prefix={<DollarOutlined style={{ color: '#FFC857' }} />} precision={0} loading={isLoading} formatter={(value) => `$${Number(value).toLocaleString()}`} />
              <Text type="secondary" style={{ fontSize: 12 }}>${stats.revenueThisMonth.toLocaleString()} this month</Text>
            </Card>
          </Col>
        </Row>

        {/* Ads Stats */}
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} lg={6}>
            <Card hoverable onClick={() => navigate('/admin/ads-leads')} style={{ borderRadius: 12, borderLeft: '4px solid #FFC857' }}>
              <Statistic
                title="Ads Quote Leads"
                value={stats.totalAdsLeads}
                prefix={<FundProjectionScreenOutlined style={{ color: '#E6A820' }} />}
                loading={isLoading}
              />
              {stats.newAdsLeads > 0
                ? <Text style={{ fontSize: 12, color: '#EF4444', fontWeight: 600 }}><ExclamationCircleFilled /> {stats.newAdsLeads} new � action needed</Text>
                : <Text type="secondary" style={{ fontSize: 12 }}>No new leads</Text>
              }
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card hoverable onClick={() => navigate('/admin/ads-bookings')} style={{ borderRadius: 12, borderLeft: '4px solid #3B82F6' }}>
              <Statistic
                title="Ads Bookings"
                value={stats.totalAdsBookings}
                prefix={<FileTextOutlined style={{ color: '#2563EB' }} />}
                loading={isLoading}
              />
              {stats.pendingAdsBookings > 0
                ? <Text style={{ fontSize: 12, color: '#FFC857', fontWeight: 600 }}><ArrowUpOutlined /> {stats.pendingAdsBookings} pending</Text>
                : <Text type="secondary" style={{ fontSize: 12 }}>No pending bookings</Text>
              }
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card hoverable onClick={() => navigate('/admin/quotes')} style={{ borderRadius: 12, borderLeft: '4px solid #1F7A63' }}>
              <Statistic
                title="Quote Requests"
                value={stats.totalQuotes}
                prefix={<FileTextOutlined style={{ color: '#1F7A63' }} />}
                loading={isLoading}
              />
              {stats.newQuotes > 0
                ? <Text style={{ fontSize: 12, color: '#EF4444', fontWeight: 600 }}><ExclamationCircleFilled /> {stats.newQuotes} new — needs follow-up</Text>
                : <Text type="secondary" style={{ fontSize: 12 }}>All quotes contacted</Text>
              }
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card hoverable onClick={() => navigate('/admin/contacts')} style={{ borderRadius: 12 }}>
              <Statistic title="Unread Messages" value={stats.unreadContacts} prefix={<MessageOutlined style={{ color: '#8B5CF6' }} />} loading={isLoading} />
              <Text type="secondary" style={{ fontSize: 12 }}>{stats.totalContacts} total contact messages</Text>
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic title="Pending Action" value={stats.pendingInstantBookings + stats.newAdsLeads + stats.pendingAdsBookings} prefix={<ExclamationCircleFilled style={{ color: '#EF4444' }} />} loading={isLoading} valueStyle={{ color: (stats.pendingInstantBookings + stats.newAdsLeads + stats.pendingAdsBookings) > 0 ? '#EF4444' : undefined }} />
              <Text type="secondary" style={{ fontSize: 12 }}>Across all channels</Text>
            </Card>
          </Col>
        </Row>

        {/* Main Content Grid */}
        <Row gutter={[24, 24]}>
          {/* Activity Feed */}
          <Col xs={24} lg={16}>
            <Card
              title={<Space><ClockCircleOutlined /> Recent Activity</Space>}
              extra={<Button type="text" icon={<ReloadOutlined />} onClick={loadDashboardData} />}
              style={{ borderRadius: 12 }}
            >
              {isLoading ? (
                <Skeleton active paragraph={{ rows: 6 }} />
              ) : activities.length > 0 ? (
                <List
                  dataSource={activities}
                  renderItem={(item) => {
                    const ic = activityIcon(item.type);
                    const targetPath: string | null =
                      item.type === 'booking' ? `/admin/booking/${item.id}` :
                      item.type === 'contact' ? '/admin/contacts' :
                      item.type === 'ads_lead' ? '/admin/ads-leads' :
                      item.type === 'ads_booking' ? '/admin/ads-bookings' :
                      null;
                    return (
                      <List.Item
                        style={{ padding: '12px 0', cursor: targetPath ? 'pointer' : 'default' }}
                        onClick={() => targetPath && navigate(targetPath)}
                      >
                        <List.Item.Meta
                          avatar={
                            <div style={{ width: 40, height: 40, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: ic.bg, color: ic.color }}>
                              {ic.icon}
                            </div>
                          }
                          title={
                            <Space>
                              <Text strong>{item.title}</Text>
                              {item.type === 'ads_lead' && <Tag color="gold" style={{ fontSize: 10 }}>Ads Lead</Tag>}
                              {item.type === 'ads_booking' && <Tag color="blue" style={{ fontSize: 10 }}>Ads Booking</Tag>}
                              {item.status && <Tag color={statusTagColor[item.status] || 'default'}>{item.status}</Tag>}
                            </Space>
                          }
                          description={
                            <>
                              <Text type="secondary" style={{ fontSize: 13 }}>{item.description}</Text>
                              <br />
                              <Text type="secondary" style={{ fontSize: 11 }}>{formatDistanceToNow(new Date(item.time), { addSuffix: true })}</Text>
                            </>
                          }
                        />
                      </List.Item>
                    );
                  }}
                />
              ) : (
                <Empty description="No recent activity" image={Empty.PRESENTED_IMAGE_SIMPLE} />
              )}
            </Card>
          </Col>

          {/* Quick Actions */}
          <Col xs={24} lg={8}>
            <Card title="Quick Actions" style={{ borderRadius: 12 }}>
              <Space direction="vertical" style={{ width: '100%' }} size={8}>
                <Button block onClick={() => navigate('/admin/instant-bookings')} type="primary" style={{ height: 48, textAlign: 'left', background: 'linear-gradient(135deg, #1F7A63, #1F7A63)', border: 'none' }}>
                  <Space><ThunderboltOutlined /> Instant Bookings {stats.pendingInstantBookings > 0 && `(${stats.pendingInstantBookings} pending)`}</Space>
                </Button>
                <Button
                  block
                  onClick={() => navigate('/admin/ads-leads')}
                  style={{ height: 48, textAlign: 'left', background: stats.newAdsLeads > 0 ? '#FFF3D6' : undefined, borderColor: '#FFC857', color: '#92400E' }}
                >
                  <Space>
                    <FundProjectionScreenOutlined />
                    Ads Quote Leads {stats.newAdsLeads > 0 && `(${stats.newAdsLeads} new)`}
                    {stats.newAdsLeads > 0 && <ArrowRightOutlined />}
                  </Space>
                </Button>
                <Button
                  block
                  onClick={() => navigate('/admin/ads-bookings')}
                  style={{ height: 44, textAlign: 'left', background: stats.pendingAdsBookings > 0 ? '#F0FAF6' : undefined, borderColor: '#3B82F6', color: '#1D4ED8' }}
                >
                  <Space>
                    <FileTextOutlined />
                    Ads Bookings {stats.pendingAdsBookings > 0 && `(${stats.pendingAdsBookings} pending)`}
                  </Space>
                </Button>
                <Button block onClick={() => navigate('/admin/quotes')} style={{ height: 44, textAlign: 'left', background: stats.newQuotes > 0 ? '#F0FDF4' : undefined, borderColor: '#1F7A63', color: '#065F46' }}>
                  <Space><FileTextOutlined /> Quote Requests {stats.newQuotes > 0 && `(${stats.newQuotes} new)`}</Space>
                </Button>
                <Button block onClick={() => navigate('/admin/contacts')} style={{ height: 44, textAlign: 'left' }}>
                  <Space><MessageOutlined /> Messages {stats.unreadContacts > 0 && `(${stats.unreadContacts} unread)`}</Space>
                </Button>
                <Button block onClick={() => navigate('/admin/cleaners')} style={{ height: 44, textAlign: 'left' }}>
                  <Space><TeamOutlined /> Manage Cleaners</Space>
                </Button>
                <Button block onClick={() => navigate('/admin/customers')} style={{ height: 44, textAlign: 'left' }}>
                  <Space><UserOutlined /> View Customers</Space>
                </Button>
                <Button block onClick={() => navigate('/admin/analytics')} style={{ height: 44, textAlign: 'left' }}>
                  <Space><RiseOutlined /> Analytics</Space>
                </Button>
              </Space>
            </Card>
          </Col>
        </Row>

        {/* Performance Overview */}
        <Card title={<Space><StarOutlined style={{ color: '#1F7A63' }} /> Performance Overview</Space>} style={{ borderRadius: 12 }}>
          <Row gutter={[16, 16]}>
            <Col xs={12} md={6}>
              <div style={{ textAlign: 'center', padding: 16, background: '#F0FDF4', borderRadius: 12 }}>
                <Title level={3} style={{ color: '#1F7A63', margin: 0 }}>
                  {Math.round((stats.completedThisWeek / Math.max(stats.totalInstantBookings, 1)) * 100)}%
                </Title>
                <Text type="secondary" style={{ fontSize: 13 }}>Completion Rate</Text>
              </div>
            </Col>
            <Col xs={12} md={6}>
              <div style={{ textAlign: 'center', padding: 16, background: '#F0FAF6', borderRadius: 12 }}>
                <Title level={3} style={{ color: '#3B82F6', margin: 0 }}>
                  ${stats.totalInstantBookings > 0 ? Math.round(stats.instantBookingsRevenue / stats.totalInstantBookings) : 0}
                </Title>
                <Text type="secondary" style={{ fontSize: 13 }}>Avg. Booking Value</Text>
              </div>
            </Col>
            <Col xs={12} md={6}>
              <div style={{ textAlign: 'center', padding: 16, background: '#FFF3D6', borderRadius: 12 }}>
                <Title level={3} style={{ color: '#E6A820', margin: 0 }}>{stats.newAdsLeads}</Title>
                <Text type="secondary" style={{ fontSize: 13 }}>New Ads Leads</Text>
              </div>
            </Col>
            <Col xs={12} md={6}>
              <div style={{ textAlign: 'center', padding: 16, background: '#FFFBEB', borderRadius: 12 }}>
                <Title level={3} style={{ color: '#FFC857', margin: 0 }}>{stats.pendingInstantBookings + stats.newAdsLeads + stats.pendingAdsBookings}</Title>
                <Text type="secondary" style={{ fontSize: 13 }}>Total Pending</Text>
              </div>
            </Col>
          </Row>
        </Card>
      </div>
    </AdminLayout>
  );
}
