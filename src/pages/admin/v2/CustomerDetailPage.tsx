import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AdminLayout, { TopBar } from '@/components/admin/AdminLayout';
import { supabase } from '@/lib/supabase';
import { Card, Row, Col, Button, Avatar, Tag, Space, Typography, Statistic, Input, List, Skeleton, Empty, message } from 'antd';
import { ArrowLeftOutlined, PhoneOutlined, MailOutlined, EnvironmentOutlined, SaveOutlined, CopyOutlined, DollarOutlined, CalendarOutlined, UserOutlined } from '@ant-design/icons';
import { toast } from 'sonner';
import { format } from 'date-fns';

const { Text, Title } = Typography;
const { TextArea } = Input;

const statusTagColor: Record<string, string> = {
  pending: 'orange', confirmed: 'blue', completed: 'green', cancelled: 'red', in_progress: 'cyan',
};

export default function CustomerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState<any>(null);
  const [bookings, setBookings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [notes, setNotes] = useState('');

  useEffect(() => { if (id) loadCustomer(id); }, [id]);

  const loadCustomer = async (email: string) => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase.from('instant_bookings').select('*')
        .eq('email', email).order('created_at', { ascending: false });
      if (error) throw error;
      if (data && data.length > 0) {
        const latest = data[0];
        setCustomer({ first_name: latest.first_name, last_name: latest.last_name, email: latest.email, phone: latest.phone, suburb: latest.suburb, address: latest.address, postcode: latest.postcode });
        setBookings(data);
        // Load saved notes from localStorage
        const savedNotes = localStorage.getItem(`customer_notes_${email}`);
        if (savedNotes) setNotes(savedNotes);
      }
    } catch {
      toast.error('Failed to load customer');
      navigate('/admin/customers');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveNotes = () => {
    if (!customer) return;
    localStorage.setItem(`customer_notes_${customer.email}`, notes);
    toast.success('Customer notes saved');
  };

  const totalSpent = bookings.reduce((s, b) => s + (b.final_price || 0), 0);

  if (isLoading) {
    return <AdminLayout><TopBar title="Customer Details" /><div style={{ padding: 24 }}><Skeleton active paragraph={{ rows: 10 }} /></div></AdminLayout>;
  }

  if (!customer) return null;

  return (
    <AdminLayout>
      <TopBar title="Customer Details" />
      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Header */}
        <Space size={16}>
          <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/admin/customers')} />
          <Avatar size={56} style={{ backgroundColor: '#D1FAE5', color: '#1F7A63', fontWeight: 600, fontSize: 22 }}>
            {customer.first_name[0]}{customer.last_name[0]}
          </Avatar>
          <div>
            <Title level={4} style={{ margin: 0 }}>{customer.first_name} {customer.last_name}</Title>
            <Text type="secondary">{customer.suburb}</Text>
          </div>
        </Space>

        <Row gutter={[20, 20]}>
          {/* Bookings */}
          <Col xs={24} lg={16}>
            <Card title={`Booking History (${bookings.length})`} style={{ borderRadius: 12 }}>
              {bookings.length === 0 ? <Empty description="No bookings" /> : (
                <List
                  dataSource={bookings}
                  renderItem={booking => (
                    <List.Item
                      style={{ cursor: 'pointer' }}
                      onClick={() => navigate(`/admin/booking/${booking.id}`)}
                      actions={[
                        <Text strong style={{ color: '#1F7A63' }} key="price">${booking.final_price}</Text>,
                        <Tag color={statusTagColor[booking.status] || 'default'} key="status">{booking.status}</Tag>,
                      ]}
                    >
                      <List.Item.Meta
                        avatar={<div style={{ padding: 8, background: '#F0FDF4', borderRadius: 8 }}><CalendarOutlined style={{ color: '#1F7A63' }} /></div>}
                        title={<Space><Text strong>{format(new Date(booking.created_at), 'MMM d, yyyy')}</Text><Text type="secondary">{booking.service_name}</Text></Space>}
                        description={<Text type="secondary" style={{ fontSize: 12 }}>{booking.address}, {booking.suburb}</Text>}
                      />
                    </List.Item>
                  )}
                />
              )}
            </Card>

            {/* Notes */}
            <Card title="Customer Notes" style={{ borderRadius: 12, marginTop: 20 }}>
              <TextArea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Add notes about this customer..." rows={4} style={{ marginBottom: 12 }} />
              <Button type="primary" icon={<SaveOutlined />} onClick={handleSaveNotes} style={{ background: '#1F7A63', borderColor: '#1F7A63' }}>Save Notes</Button>
            </Card>
          </Col>

          {/* Sidebar */}
          <Col xs={24} lg={8}>
            <Space direction="vertical" size={20} style={{ width: '100%' }}>
              <Card style={{ borderRadius: 12 }}>
                <Row gutter={[12, 12]}>
                  <Col xs={12}><Statistic title="Total Spent" value={totalSpent} prefix={<DollarOutlined style={{ color: '#1F7A63' }} />} formatter={v => `$${v}`} /></Col>
                  <Col xs={12}><Statistic title="Bookings" value={bookings.length} prefix={<CalendarOutlined style={{ color: '#3B82F6' }} />} /></Col>
                </Row>
              </Card>

              <Card title="Contact" style={{ borderRadius: 12 }}>
                <Space direction="vertical" size={10} style={{ width: '100%' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', background: '#F9FAFB', borderRadius: 8 }}>
                    <MailOutlined style={{ color: '#6B7280' }} />
                    <Text style={{ flex: 1, fontSize: 13 }}>{customer.email}</Text>
                    <Button type="text" size="small" icon={<CopyOutlined />} onClick={() => { navigator.clipboard.writeText(customer.email); message.success('Email copied'); }} />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', background: '#F9FAFB', borderRadius: 8 }}>
                    <PhoneOutlined style={{ color: '#6B7280' }} />
                    <Text style={{ flex: 1, fontSize: 13 }}>{customer.phone}</Text>
                    <Button type="text" size="small" icon={<PhoneOutlined />} onClick={() => window.open(`tel:${customer.phone}`)} />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', background: '#F9FAFB', borderRadius: 8 }}>
                    <EnvironmentOutlined style={{ color: '#6B7280' }} />
                    <Text style={{ flex: 1, fontSize: 13 }}>{customer.address}, {customer.suburb} {customer.postcode}</Text>
                  </div>
                </Space>
              </Card>
            </Space>
          </Col>
        </Row>
      </div>
    </AdminLayout>
  );
}
