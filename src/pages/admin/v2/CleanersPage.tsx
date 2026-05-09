import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout, { TopBar } from '@/components/admin/AdminLayout';
import { supabase } from '@/lib/supabase';
import {
  Card, Row, Col, Input, Select, Button, Avatar, Tag, Space, Typography,
  Statistic, Empty, Modal, Form, InputNumber, message,
} from 'antd';
import {
  SearchOutlined, PlusOutlined, TeamOutlined, CheckCircleOutlined,
  StarFilled, DeleteOutlined, EditOutlined, ReloadOutlined,
} from '@ant-design/icons';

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

const statusColors: Record<string, string> = { active: 'green', inactive: 'red', on_leave: 'orange' };

const SKILL_OPTIONS = [
  'Residential', 'End of Lease', 'Deep Cleaning', 'Commercial',
  'Carpet Cleaning', 'Window Cleaning', 'Pressure Washing', 'Oven Cleaning',
];

export default function CleanersPage() {
  const navigate = useNavigate();
  const [cleaners, setCleaners] = useState<Cleaner[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingCleaner, setEditingCleaner] = useState<Cleaner | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [addForm] = Form.useForm();
  const [editForm] = Form.useForm();

  const loadCleaners = useCallback(async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('cleaners')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setCleaners(data || []);
    } catch {
      message.error('Failed to load cleaners');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { loadCleaners(); }, [loadCleaners]);

  const filtered = cleaners.filter(c => {
    const matchesSearch = !searchQuery ||
      c.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.phone.includes(searchQuery);
    const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const activeCount = cleaners.filter(c => c.status === 'active').length;
  const onLeaveCount = cleaners.filter(c => c.status === 'on_leave').length;

  const handleAddCleaner = async (values: any) => {
    try {
      setIsSaving(true);
      const { error } = await supabase.from('cleaners').insert({
        full_name: values.full_name,
        email: values.email,
        phone: values.phone,
        hourly_rate: values.hourly_rate || 30,
        status: values.status || 'active',
        skills: values.skills || [],
        notes: values.notes || null,
      });
      if (error) throw error;
      message.success('Cleaner added successfully');
      setShowAddModal(false);
      addForm.resetFields();
      loadCleaners();
    } catch {
      message.error('Failed to add cleaner');
    } finally {
      setIsSaving(false);
    }
  };

  const handleEditCleaner = async (values: any) => {
    if (!editingCleaner) return;
    try {
      setIsSaving(true);
      const { error } = await supabase.from('cleaners').update({
        full_name: values.full_name,
        email: values.email,
        phone: values.phone,
        hourly_rate: values.hourly_rate,
        status: values.status,
        skills: values.skills || [],
        notes: values.notes || null,
        updated_at: new Date().toISOString(),
      }).eq('id', editingCleaner.id);
      if (error) throw error;
      message.success('Cleaner updated successfully');
      setEditingCleaner(null);
      loadCleaners();
    } catch {
      message.error('Failed to update cleaner');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteCleaner = (cleaner: Cleaner) => {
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
          setCleaners(prev => prev.filter(c => c.id !== cleaner.id));
          message.success('Cleaner deleted');
        } catch {
          message.error('Failed to delete cleaner');
        }
      },
    });
  };

  const openEditModal = (cleaner: Cleaner, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingCleaner(cleaner);
    editForm.setFieldsValue({
      full_name: cleaner.full_name,
      email: cleaner.email,
      phone: cleaner.phone,
      hourly_rate: cleaner.hourly_rate,
      status: cleaner.status,
      skills: cleaner.skills,
      notes: cleaner.notes,
    });
  };

  const renderCleanerForm = (form: any, onFinish: (v: any) => void, isEdit: boolean) => (
    <Form form={form} layout="vertical" onFinish={onFinish} initialValues={isEdit ? undefined : { hourly_rate: 30, status: 'active', skills: [] }}>
      <Form.Item label="Full Name" name="full_name" rules={[{ required: true, message: 'Please enter full name' }]}>
        <Input size="large" placeholder="e.g. Maria Santos" />
      </Form.Item>
      <Row gutter={12}>
        <Col span={12}>
          <Form.Item label="Email" name="email" rules={[{ required: true, type: 'email', message: 'Please enter a valid email' }]}>
            <Input size="large" placeholder="email@example.com" />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item label="Phone" name="phone" rules={[{ required: true, message: 'Please enter phone number' }]}>
            <Input size="large" placeholder="04XXXXXXXX" />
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
      <Form.Item label="Notes" name="notes">
        <Input.TextArea rows={3} placeholder="Any notes about this cleaner..." />
      </Form.Item>
      <Form.Item style={{ marginBottom: 0 }}>
        <Button type="primary" htmlType="submit" block size="large" loading={isSaving} style={{ background: '#1F7A63', borderColor: '#1F7A63' }}>
          {isEdit ? 'Save Changes' : 'Add Cleaner'}
        </Button>
      </Form.Item>
    </Form>
  );

  return (
    <AdminLayout>
      <TopBar title="Cleaners" subtitle={`${cleaners.length} team members`} />
      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Stats */}
        <Row gutter={[16, 16]}>
          <Col xs={12} md={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic title="Total Cleaners" value={cleaners.length} prefix={<TeamOutlined style={{ color: '#1F7A63' }} />} />
            </Card>
          </Col>
          <Col xs={12} md={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic title="Active" value={activeCount} prefix={<CheckCircleOutlined style={{ color: '#3B82F6' }} />} />
            </Card>
          </Col>
          <Col xs={12} md={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic title="On Leave" value={onLeaveCount} prefix={<StarFilled style={{ color: '#FFC857' }} />} />
            </Card>
          </Col>
          <Col xs={12} md={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic title="Inactive" value={cleaners.filter(c => c.status === 'inactive').length} prefix={<TeamOutlined style={{ color: '#EF4444' }} />} />
            </Card>
          </Col>
        </Row>

        {/* Filters */}
        <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 16 } }}>
          <Space wrap>
            <Input
              prefix={<SearchOutlined />}
              placeholder="Search cleaners..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{ width: 300 }}
              allowClear
            />
            <Select value={statusFilter} onChange={setStatusFilter} style={{ width: 160 }}>
              <Select.Option value="all">All Statuses</Select.Option>
              <Select.Option value="active">Active</Select.Option>
              <Select.Option value="inactive">Inactive</Select.Option>
              <Select.Option value="on_leave">On Leave</Select.Option>
            </Select>
            <Button icon={<ReloadOutlined />} onClick={loadCleaners} />
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => { addForm.resetFields(); setShowAddModal(true); }}
              style={{ background: '#1F7A63', borderColor: '#1F7A63' }}
            >
              Add Cleaner
            </Button>
          </Space>
        </Card>

        {/* Cleaner Cards */}
        {isLoading ? (
          <Row gutter={[16, 16]}>
            {[1, 2, 3, 4].map(i => (
              <Col xs={24} sm={12} lg={8} xl={6} key={i}>
                <Card loading style={{ borderRadius: 12 }} />
              </Col>
            ))}
          </Row>
        ) : filtered.length === 0 ? (
          <Card style={{ borderRadius: 12 }}>
            <Empty description={cleaners.length === 0 ? 'No cleaners yet. Add your first cleaner!' : 'No cleaners match your search'} />
          </Card>
        ) : (
          <Row gutter={[16, 16]}>
            {filtered.map(cleaner => (
              <Col xs={24} sm={12} lg={8} xl={6} key={cleaner.id}>
                <Card
                  hoverable
                  onClick={() => navigate(`/admin/cleaner/${cleaner.id}`)}
                  style={{ borderRadius: 12 }}
                  actions={[
                    <Button
                      type="text"
                      icon={<EditOutlined />}
                      key="edit"
                      onClick={(e) => openEditModal(cleaner, e)}
                    />,
                    <Button
                      type="text"
                      danger
                      icon={<DeleteOutlined />}
                      key="delete"
                      onClick={(e) => { e.stopPropagation(); handleDeleteCleaner(cleaner); }}
                    />,
                  ]}
                >
                  <div style={{ textAlign: 'center', marginBottom: 12 }}>
                    <Avatar size={56} style={{ backgroundColor: '#D1FAE5', color: '#1F7A63', fontWeight: 600, fontSize: 20, marginBottom: 8 }}>
                      {cleaner.full_name.split(' ').map(n => n[0]).join('')}
                    </Avatar>
                    <Title level={5} style={{ margin: 0 }}>{cleaner.full_name}</Title>
                    <Tag color={statusColors[cleaner.status]} style={{ marginTop: 4 }}>
                      {cleaner.status.replace('_', ' ')}
                    </Tag>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center', marginBottom: 12 }}>
                    {cleaner.skills.slice(0, 3).map(skill => (
                      <Tag key={skill} style={{ fontSize: 11, margin: 0 }}>{skill}</Tag>
                    ))}
                    {cleaner.skills.length > 3 && (
                      <Tag style={{ fontSize: 11, margin: 0 }}>+{cleaner.skills.length - 3}</Tag>
                    )}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#6B7280' }}>
                    <span>${cleaner.hourly_rate}/hr</span>
                    <span>{cleaner.email}</span>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        )}

        {/* Add Cleaner Modal */}
        <Modal
          title="Add New Cleaner"
          open={showAddModal}
          onCancel={() => setShowAddModal(false)}
          footer={null}
          destroyOnClose
        >
          {renderCleanerForm(addForm, handleAddCleaner, false)}
        </Modal>

        {/* Edit Cleaner Modal */}
        <Modal
          title="Edit Cleaner"
          open={!!editingCleaner}
          onCancel={() => setEditingCleaner(null)}
          footer={null}
          destroyOnClose
        >
          {renderCleanerForm(editForm, handleEditCleaner, true)}
        </Modal>
      </div>
    </AdminLayout>
  );
}
