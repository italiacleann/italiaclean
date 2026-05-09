import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AdminLayout, { TopBar } from '@/components/admin/AdminLayout';
import { supabase } from '@/lib/supabase';
import {
  Card, Row, Col, Button, Avatar, Tag, Tabs, Space, Typography, Statistic,
  List, Skeleton, Modal, Form, Input, InputNumber, Select, message,
} from 'antd';
import {
  ArrowLeftOutlined, EditOutlined, PhoneOutlined, MailOutlined,
  CalendarOutlined, DollarOutlined, DeleteOutlined, SaveOutlined,
  CheckCircleOutlined, TeamOutlined, CopyOutlined,
} from '@ant-design/icons';
import { format } from 'date-fns';

const { Text, Title } = Typography;

interface Cleaner {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  hourly_rate: number;
  status: 'active' | 'inactive' | 'on_leave';
  skills: string[];
  notes: string | null;
  created_at: string;
  updated_at: string;
}

interface Booking {
  id: string;
  created_at: string;
  status: string;
  service_name: string;
  first_name: string;
  last_name: string;
  suburb: string;
  address: string;
  final_price: number;
  preferred_date: string;
  preferred_time: string;
}

const statusColors: Record<string, string> = {
  active: 'green', inactive: 'red', on_leave: 'orange',
  pending: 'orange', confirmed: 'blue', completed: 'green', cancelled: 'red', in_progress: 'cyan',
};

const SKILL_OPTIONS = [
  'Residential', 'End of Lease', 'Deep Cleaning', 'Commercial',
  'Carpet Cleaning', 'Window Cleaning', 'Pressure Washing', 'Oven Cleaning',
];

export default function CleanerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [cleaner, setCleaner] = useState<Cleaner | null>(null);
  const [assignedBookings, setAssignedBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [notes, setNotes] = useState('');
  const [editForm] = Form.useForm();

  useEffect(() => {
    if (id) loadCleaner(id);
  }, [id]);

  const loadCleaner = async (cleanerId: string) => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('cleaners')
        .select('*')
        .eq('id', cleanerId)
        .single();

      if (error) throw error;
      setCleaner(data);
      setNotes(data.notes || '');

      // Load bookings assigned to this cleaner (by email match)
      const { data: bookingsData } = await supabase
        .from('instant_bookings')
        .select('id, created_at, status, service_name, first_name, last_name, suburb, address, final_price, preferred_date, preferred_time')
        .eq('assigned_cleaner_id', cleanerId)
        .order('created_at', { ascending: false })
        .limit(20);

      setAssignedBookings(bookingsData || []);
    } catch {
      message.error('Failed to load cleaner');
      navigate('/admin/cleaners');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = async (values: any) => {
    if (!cleaner) return;
    try {
      setIsSaving(true);
      const { error } = await supabase.from('cleaners').update({
        full_name: values.full_name,
        email: values.email,
        phone: values.phone,
        hourly_rate: values.hourly_rate,
        status: values.status,
        skills: values.skills || [],
        updated_at: new Date().toISOString(),
      }).eq('id', cleaner.id);
      if (error) throw error;
      message.success('Cleaner updated');
      setShowEditModal(false);
      loadCleaner(cleaner.id);
    } catch {
      message.error('Failed to update cleaner');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveNotes = async () => {
    if (!cleaner) return;
    try {
      const { error } = await supabase.from('cleaners').update({
        notes,
        updated_at: new Date().toISOString(),
      }).eq('id', cleaner.id);
      if (error) throw error;
      message.success('Notes saved');
    } catch {
      message.error('Failed to save notes');
    }
  };

  const handleDelete = () => {
    if (!cleaner) return;
    Modal.confirm({
      title: 'Delete Cleaner',
      content: `Are you sure you want to permanently delete ${cleaner.full_name}? This action cannot be undone.`,
      okText: 'Delete',
      okType: 'danger',
      cancelText: 'Cancel',
      onOk: async () => {
        try {
          const { error } = await supabase.from('cleaners').delete().eq('id', cleaner.id);
          if (error) throw error;
          message.success('Cleaner deleted');
          navigate('/admin/cleaners');
        } catch {
          message.error('Failed to delete cleaner');
        }
      },
    });
  };

  const openEditModal = () => {
    if (!cleaner) return;
    editForm.setFieldsValue({
      full_name: cleaner.full_name,
      email: cleaner.email,
      phone: cleaner.phone,
      hourly_rate: cleaner.hourly_rate,
      status: cleaner.status,
      skills: cleaner.skills,
    });
    setShowEditModal(true);
  };

  if (isLoading) {
    return (
      <AdminLayout>
        <TopBar title="Cleaner Details" />
        <div style={{ padding: 24 }}><Skeleton active paragraph={{ rows: 10 }} /></div>
      </AdminLayout>
    );
  }

  if (!cleaner) return null;

  const tabItems = [
    {
      key: 'bookings',
      label: <Space><CalendarOutlined /> Assigned Bookings ({assignedBookings.length})</Space>,
      children: (
        <Card style={{ borderRadius: 12 }}>
          {assignedBookings.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '24px 0' }}>
              <Text type="secondary">No bookings assigned to this cleaner yet.</Text>
              <br />
              <Text type="secondary" style={{ fontSize: 12 }}>
                Assign bookings from the Booking Detail page.
              </Text>
            </div>
          ) : (
            <List
              dataSource={assignedBookings}
              renderItem={booking => (
                <List.Item
                  style={{ cursor: 'pointer' }}
                  onClick={() => navigate(`/admin/booking/${booking.id}`)}
                  actions={[
                    <Text strong style={{ color: '#1F7A63' }} key="price">${booking.final_price}</Text>,
                    <Tag color={statusColors[booking.status] || 'default'} key="status">{booking.status}</Tag>,
                  ]}
                >
                  <List.Item.Meta
                    avatar={<div style={{ padding: 8, background: '#F0FDF4', borderRadius: 8 }}><CalendarOutlined style={{ color: '#1F7A63' }} /></div>}
                    title={
                      <Space>
                        <Text strong>
                          {booking.preferred_date
                            ? format(new Date(booking.preferred_date), 'MMM d, yyyy')
                            : format(new Date(booking.created_at), 'MMM d, yyyy')}
                        </Text>
                        <Text type="secondary">{booking.service_name}</Text>
                      </Space>
                    }
                    description={
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        {booking.first_name} {booking.last_name} — {booking.address}, {booking.suburb}
                      </Text>
                    }
                  />
                </List.Item>
              )}
            />
          )}
        </Card>
      ),
    },
    {
      key: 'skills',
      label: <Space><TeamOutlined /> Skills & Info</Space>,
      children: (
        <Space direction="vertical" size={20} style={{ width: '100%' }}>
          <Card title="Skills" style={{ borderRadius: 12 }}>
            {cleaner.skills.length === 0 ? (
              <Text type="secondary">No skills added yet.</Text>
            ) : (
              <Space wrap>
                {cleaner.skills.map(s => <Tag key={s} color="green">{s}</Tag>)}
              </Space>
            )}
          </Card>
          <Card title="Notes" style={{ borderRadius: 12 }}>
            <Input.TextArea
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Add notes about this cleaner..."
              rows={4}
              style={{ marginBottom: 12 }}
            />
            <Button
              type="primary"
              icon={<SaveOutlined />}
              onClick={handleSaveNotes}
              style={{ background: '#1F7A63', borderColor: '#1F7A63' }}
            >
              Save Notes
            </Button>
          </Card>
        </Space>
      ),
    },
    {
      key: 'contact',
      label: <Space><PhoneOutlined /> Contact</Space>,
      children: (
        <Card title="Contact Information" style={{ borderRadius: 12 }}>
          <Space direction="vertical" size={12} style={{ width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', background: '#F9FAFB', borderRadius: 8 }}>
              <MailOutlined style={{ color: '#6B7280' }} />
              <Text style={{ flex: 1, fontSize: 13 }}>{cleaner.email}</Text>
              <Button
                type="text"
                size="small"
                icon={<CopyOutlined />}
                onClick={() => { navigator.clipboard.writeText(cleaner.email); message.success('Email copied'); }}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', background: '#F9FAFB', borderRadius: 8 }}>
              <PhoneOutlined style={{ color: '#6B7280' }} />
              <Text style={{ flex: 1, fontSize: 13 }}>{cleaner.phone}</Text>
              <Button
                type="text"
                size="small"
                icon={<PhoneOutlined />}
                onClick={() => window.open(`tel:${cleaner.phone}`)}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', background: '#F9FAFB', borderRadius: 8 }}>
              <CalendarOutlined style={{ color: '#6B7280' }} />
              <Text style={{ flex: 1, fontSize: 13 }}>
                Joined {format(new Date(cleaner.created_at), 'MMM d, yyyy')}
              </Text>
            </div>
          </Space>
        </Card>
      ),
    },
  ];

  return (
    <AdminLayout>
      <TopBar title="Cleaner Details" />
      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <Space size={16}>
            <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/admin/cleaners')} />
            <Avatar size={56} style={{ backgroundColor: '#D1FAE5', color: '#1F7A63', fontWeight: 600, fontSize: 22 }}>
              {cleaner.full_name.split(' ').map(n => n[0]).join('')}
            </Avatar>
            <div>
              <Title level={4} style={{ margin: 0 }}>{cleaner.full_name}</Title>
              <Space size={8}>
                <Tag color={statusColors[cleaner.status]}>{cleaner.status.replace('_', ' ')}</Tag>
                <Text type="secondary">${cleaner.hourly_rate}/hr</Text>
              </Space>
            </div>
          </Space>
          <Space>
            <Button icon={<EditOutlined />} onClick={openEditModal}>Edit</Button>
            <Button danger icon={<DeleteOutlined />} onClick={handleDelete}>Delete</Button>
          </Space>
        </div>

        {/* Stats */}
        <Row gutter={[16, 16]}>
          <Col xs={12} md={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic
                title="Assigned Bookings"
                value={assignedBookings.length}
                prefix={<CheckCircleOutlined style={{ color: '#1F7A63' }} />}
              />
            </Card>
          </Col>
          <Col xs={12} md={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic
                title="Completed"
                value={assignedBookings.filter(b => b.status === 'completed').length}
                prefix={<CalendarOutlined style={{ color: '#3B82F6' }} />}
              />
            </Card>
          </Col>
          <Col xs={12} md={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic
                title="Total Earnings"
                value={assignedBookings.filter(b => b.status === 'completed').reduce((s, b) => s + (b.final_price || 0), 0)}
                prefix={<DollarOutlined style={{ color: '#FFC857' }} />}
                formatter={v => `$${Number(v).toLocaleString()}`}
              />
            </Card>
          </Col>
          <Col xs={12} md={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic
                title="Hourly Rate"
                value={cleaner.hourly_rate}
                prefix={<DollarOutlined style={{ color: '#8B5CF6' }} />}
                formatter={v => `$${v}/hr`}
              />
            </Card>
          </Col>
        </Row>

        <Tabs items={tabItems} defaultActiveKey="bookings" />

        {/* Edit Modal */}
        <Modal
          title="Edit Cleaner"
          open={showEditModal}
          onCancel={() => setShowEditModal(false)}
          footer={null}
          destroyOnClose
        >
          <Form form={editForm} layout="vertical" onFinish={handleEdit}>
            <Form.Item label="Full Name" name="full_name" rules={[{ required: true, message: 'Please enter full name' }]}>
              <Input size="large" />
            </Form.Item>
            <Row gutter={12}>
              <Col span={12}>
                <Form.Item label="Email" name="email" rules={[{ required: true, type: 'email', message: 'Please enter a valid email' }]}>
                  <Input size="large" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Phone" name="phone" rules={[{ required: true, message: 'Please enter phone number' }]}>
                  <Input size="large" />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={12}>
              <Col span={12}>
                <Form.Item label="Hourly Rate ($)" name="hourly_rate">
                  <InputNumber size="large" style={{ width: '100%' }} min={0} />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Status" name="status">
                  <Select size="large">
                    <Select.Option value="active">Active</Select.Option>
                    <Select.Option value="inactive">Inactive</Select.Option>
                    <Select.Option value="on_leave">On Leave</Select.Option>
                  </Select>
                </Form.Item>
              </Col>
            </Row>
            <Form.Item label="Skills" name="skills">
              <Select mode="multiple" size="large" placeholder="Select skills" options={SKILL_OPTIONS.map(s => ({ label: s, value: s }))} />
            </Form.Item>
            <Form.Item style={{ marginBottom: 0 }}>
              <Button type="primary" htmlType="submit" block size="large" loading={isSaving} style={{ background: '#1F7A63', borderColor: '#1F7A63' }}>
                Save Changes
              </Button>
            </Form.Item>
          </Form>
        </Modal>
      </div>
    </AdminLayout>
  );
}
