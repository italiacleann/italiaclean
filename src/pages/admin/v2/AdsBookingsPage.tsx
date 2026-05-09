import { useState, useEffect, useCallback } from 'react';
import AdminLayout, { TopBar } from '@/components/admin/AdminLayout';
import { supabase } from '@/lib/supabase';
import {
  Card, Table, Tag, Input, Select, Button, Space, Typography, Row, Col,
  Statistic, message, Modal, Divider,
} from 'antd';
import {
  SearchOutlined, MailOutlined, PhoneOutlined,
  EyeOutlined, DeleteOutlined, CheckCircleFilled, ClockCircleFilled,
  ReloadOutlined, CopyOutlined, ExclamationCircleFilled,
  CalendarOutlined, EnvironmentOutlined, FileTextOutlined,
} from '@ant-design/icons';
import { format } from 'date-fns';
import type { ColumnsType } from 'antd/es/table';

const { Text } = Typography;

interface AdsBooking {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  suburb: string;
  postcode: string;
  services: string[];
  preferred_date: string | null;
  notes: string | null;
  terms_accepted: boolean;
  status: string;
  admin_notes: string | null;
  assigned_to: string | null;
  created_at: string;
  updated_at: string;
}

const statusConfig: Record<string, { color: string; label: string }> = {
  pending: { color: 'orange', label: 'Pending' },
  confirmed: { color: 'blue', label: 'Confirmed' },
  in_progress: { color: 'purple', label: 'In Progress' },
  completed: { color: 'green', label: 'Completed' },
  cancelled: { color: 'red', label: 'Cancelled' },
};

export default function AdsBookingsPage() {
  const [bookings, setBookings] = useState<AdsBooking[]>([]);
  const [filtered, setFiltered] = useState<AdsBooking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selected, setSelected] = useState<AdsBooking | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [adminNotes, setAdminNotes] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [stats, setStats] = useState({ total: 0, pending: 0, confirmed: 0, completed: 0 });

  const load = useCallback(async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('ads_bookings')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      const items = data || [];
      setBookings(items);
      setFiltered(items);
      setStats({
        total: items.length,
        pending: items.filter(b => b.status === 'pending').length,
        confirmed: items.filter(b => b.status === 'confirmed').length,
        completed: items.filter(b => b.status === 'completed').length,
      });
    } catch {
      message.error('Failed to load ads bookings');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    let result = bookings;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(b =>
        b.name.toLowerCase().includes(q) ||
        b.email.toLowerCase().includes(q) ||
        b.phone.includes(q) ||
        b.suburb.toLowerCase().includes(q) ||
        b.postcode.includes(q) ||
        (b.services || []).some(s => s.toLowerCase().includes(q))
      );
    }
    if (statusFilter !== 'all') result = result.filter(b => b.status === statusFilter);
    setFiltered(result);
  }, [searchQuery, statusFilter, bookings]);

  const openBooking = (booking: AdsBooking) => {
    setSelected(booking);
    setAdminNotes(booking.admin_notes || '');
    setAssignedTo(booking.assigned_to || '');
    setShowModal(true);
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      const { error } = await supabase
        .from('ads_bookings')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', id);
      if (error) throw error;
      setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
      if (selected?.id === id) setSelected(prev => prev ? { ...prev, status } : null);
      message.success(`Status updated to ${statusConfig[status]?.label || status}`);
    } catch {
      message.error('Failed to update status');
    }
  };

  const handleSave = async () => {
    if (!selected) return;
    try {
      setIsSaving(true);
      const { error } = await supabase
        .from('ads_bookings')
        .update({
          admin_notes: adminNotes,
          assigned_to: assignedTo || null,
          updated_at: new Date().toISOString(),
        })
        .eq('id', selected.id);
      if (error) throw error;
      setBookings(prev => prev.map(b =>
        b.id === selected.id ? { ...b, admin_notes: adminNotes, assigned_to: assignedTo || null } : b
      ));
      message.success('Saved');
    } catch {
      message.error('Failed to save');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = (booking: AdsBooking, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    Modal.confirm({
      title: 'Delete Booking',
      content: `Delete the booking from "${booking.name}"? This cannot be undone.`,
      okText: 'Delete',
      okType: 'danger',
      cancelText: 'Cancel',
      onOk: async () => {
        try {
          const { error } = await supabase.from('ads_bookings').delete().eq('id', booking.id);
          if (error) throw error;
          setBookings(prev => prev.filter(b => b.id !== booking.id));
          if (selected?.id === booking.id) { setShowModal(false); setSelected(null); }
          message.success('Booking deleted');
        } catch {
          message.error('Failed to delete booking');
        }
      },
    });
  };

  const formatDate = (d: string | null) => {
    if (!d) return '—';
    try { return format(new Date(d + 'T00:00:00'), 'MMM d, yyyy'); } catch { return d; }
  };

  const columns: ColumnsType<AdsBooking> = [
    {
      title: 'Customer',
      key: 'customer',
      width: 180,
      render: (_, r) => (
        <div>
          <Text strong style={{ display: 'block', fontSize: 13 }}>
            {r.status === 'pending' && <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: '#FFC857', marginRight: 8 }} />}
            {r.name}
          </Text>
          <Text type="secondary" style={{ fontSize: 12 }}>{r.email}</Text>
        </div>
      ),
    },
    {
      title: 'Phone',
      dataIndex: 'phone',
      key: 'phone',
      width: 140,
      render: (phone: string) => (
        <a href={`tel:${phone}`} style={{ color: '#1F7A63', fontWeight: 600, fontSize: 13 }}>{phone}</a>
      ),
    },
    {
      title: 'Location',
      key: 'location',
      width: 140,
      render: (_, r) => (
        <div>
          <Text style={{ fontSize: 13 }}>{r.suburb}</Text>
          <Text type="secondary" style={{ fontSize: 12, display: 'block' }}>{r.postcode}</Text>
        </div>
      ),
    },
    {
      title: 'Services',
      key: 'services',
      render: (_, r) => (
        <div style={{ maxWidth: 220 }}>
          {(r.services || []).slice(0, 2).map(s => (
            <Tag key={s} color="blue" style={{ fontSize: 11, marginBottom: 2 }}>{s}</Tag>
          ))}
          {(r.services || []).length > 2 && (
            <Tag style={{ fontSize: 11 }}>+{r.services.length - 2} more</Tag>
          )}
        </div>
      ),
    },
    {
      title: 'Date',
      key: 'preferred_date',
      width: 110,
      render: (_, r) => (
        <Text style={{ fontSize: 13 }}>{formatDate(r.preferred_date)}</Text>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 110,
      render: (status: string) => (
        <Tag color={statusConfig[status]?.color || 'default'}>{statusConfig[status]?.label || status}</Tag>
      ),
      filters: Object.entries(statusConfig).map(([v, c]) => ({ text: c.label, value: v })),
      onFilter: (value, record) => record.status === value,
    },
    {
      title: 'Received',
      dataIndex: 'created_at',
      key: 'created_at',
      width: 130,
      render: (date: string) => (
        <div>
          <Text style={{ fontSize: 13, display: 'block' }}>{format(new Date(date), 'MMM d, yyyy')}</Text>
          <Text type="secondary" style={{ fontSize: 11 }}>{format(new Date(date), 'h:mm a')}</Text>
        </div>
      ),
      sorter: (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime(),
      defaultSortOrder: 'descend',
    },
    {
      title: '',
      key: 'actions',
      width: 90,
      render: (_, record) => (
        <Space size={4} onClick={e => e.stopPropagation()}>
          <Button type="text" size="small" icon={<EyeOutlined />} onClick={() => openBooking(record)} />
          <Button type="text" size="small" icon={<PhoneOutlined />} onClick={() => window.open(`tel:${record.phone}`)} />
          <Button type="text" size="small" danger icon={<DeleteOutlined />} onClick={(e) => handleDelete(record, e)} />
        </Space>
      ),
    },
  ];

  return (
    <AdminLayout>
      <TopBar title="Ads Bookings" subtitle={`${stats.pending} pending of ${stats.total} total bookings`} />

      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Stats */}
        <Row gutter={[16, 16]}>
          <Col xs={12} md={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic
                title={<Text type="secondary" style={{ fontSize: 13 }}>Total Bookings</Text>}
                value={stats.total}
                prefix={<FileTextOutlined style={{ color: '#1F7A63' }} />}
              />
            </Card>
          </Col>
          <Col xs={12} md={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic
                title={<Text type="secondary" style={{ fontSize: 13 }}>Pending</Text>}
                value={stats.pending}
                prefix={<ExclamationCircleFilled style={{ color: '#FFC857' }} />}
                valueStyle={{ color: stats.pending > 0 ? '#FFC857' : undefined }}
              />
            </Card>
          </Col>
          <Col xs={12} md={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic
                title={<Text type="secondary" style={{ fontSize: 13 }}>Confirmed</Text>}
                value={stats.confirmed}
                prefix={<ClockCircleFilled style={{ color: '#3B82F6' }} />}
                valueStyle={{ color: '#3B82F6' }}
              />
            </Card>
          </Col>
          <Col xs={12} md={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic
                title={<Text type="secondary" style={{ fontSize: 13 }}>Completed</Text>}
                value={stats.completed}
                prefix={<CheckCircleFilled style={{ color: '#1F7A63' }} />}
                valueStyle={{ color: '#1F7A63' }}
              />
            </Card>
          </Col>
        </Row>

        {/* Table */}
        <Card style={{ borderRadius: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap', gap: 12 }}>
            <Space wrap>
              <Input
                placeholder="Search bookings..."
                prefix={<SearchOutlined style={{ color: '#9CA3AF' }} />}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ width: 260 }}
                allowClear
              />
              <Select value={statusFilter} onChange={setStatusFilter} style={{ width: 150 }}>
                <Select.Option value="all">All Statuses</Select.Option>
                {Object.entries(statusConfig).map(([v, c]) => (
                  <Select.Option key={v} value={v}>{c.label}</Select.Option>
                ))}
              </Select>
            </Space>
            <Button icon={<ReloadOutlined />} onClick={load}>Refresh</Button>
          </div>

          <Table
            columns={columns}
            dataSource={filtered}
            rowKey="id"
            loading={isLoading}
            pagination={{ pageSize: 20, showSizeChanger: true, pageSizeOptions: ['10', '20', '50'], showTotal: (t) => `${t} bookings` }}
            size="middle"
            onRow={(record) => ({
              onClick: () => openBooking(record),
              style: { cursor: 'pointer', background: record.status === 'pending' ? '#FFFBEB' : undefined },
            })}
            locale={{ emptyText: 'No bookings yet' }}
          />
        </Card>
      </div>

      {/* Detail Modal */}
      <Modal
        title={null}
        open={showModal}
        onCancel={() => setShowModal(false)}
        width={660}
        footer={null}
        destroyOnClose
      >
        {selected && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <div>
                <Text strong style={{ fontSize: 18, display: 'block' }}>{selected.name}</Text>
                <Text type="secondary" style={{ fontSize: 13 }}>
                  {format(new Date(selected.created_at), 'EEEE, MMMM d, yyyy h:mm a')}
                </Text>
              </div>
              <Tag color={statusConfig[selected.status]?.color || 'default'} style={{ fontSize: 13, padding: '4px 12px' }}>
                {statusConfig[selected.status]?.label || selected.status}
              </Tag>
            </div>

            {/* Contact */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
              <Button size="small" icon={<PhoneOutlined />} onClick={() => window.open(`tel:${selected.phone}`)}>
                {selected.phone}
              </Button>
              <Button size="small" icon={<MailOutlined />} onClick={() => window.open(`mailto:${selected.email}`)}>
                {selected.email}
              </Button>
              <Button size="small" icon={<CopyOutlined />} onClick={() => { navigator.clipboard.writeText(selected.phone); message.success('Phone copied'); }} />
            </div>

            {/* Services */}
            <div style={{ marginBottom: 16 }}>
              <Text type="secondary" style={{ fontSize: 12, display: 'block', marginBottom: 6 }}>Services Requested</Text>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {(selected.services || []).map(s => (
                  <Tag key={s} color="blue" style={{ fontSize: 13, padding: '4px 10px' }}>{s}</Tag>
                ))}
              </div>
            </div>

            {/* Details */}
            <div style={{ background: '#F9FAFB', padding: 16, borderRadius: 10, marginBottom: 16, border: '1px solid #E5E7EB' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 20px' }}>
                <div>
                  <Text type="secondary" style={{ fontSize: 11, display: 'block' }}>Address</Text>
                  <Text strong style={{ fontSize: 13 }}>{selected.address}</Text>
                </div>
                <div>
                  <Text type="secondary" style={{ fontSize: 11, display: 'block' }}>Suburb / Postcode</Text>
                  <Text strong style={{ fontSize: 13 }}>{selected.suburb} {selected.postcode}</Text>
                </div>
                <div>
                  <Text type="secondary" style={{ fontSize: 11, display: 'block' }}>Preferred Date</Text>
                  <Text strong style={{ fontSize: 13 }}>{formatDate(selected.preferred_date)}</Text>
                </div>
                <div>
                  <Text type="secondary" style={{ fontSize: 11, display: 'block' }}>Terms Accepted</Text>
                  <Tag color={selected.terms_accepted ? 'green' : 'red'}>{selected.terms_accepted ? 'Yes' : 'No'}</Tag>
                </div>
              </div>
              {selected.notes && (
                <div style={{ marginTop: 12 }}>
                  <Text type="secondary" style={{ fontSize: 11, display: 'block' }}>Customer Notes</Text>
                  <Text style={{ fontSize: 13, whiteSpace: 'pre-wrap' }}>{selected.notes}</Text>
                </div>
              )}
            </div>

            <Divider style={{ margin: '16px 0' }} />

            {/* Status */}
            <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
              <div style={{ flex: 1 }}>
                <Text type="secondary" style={{ fontSize: 12, display: 'block', marginBottom: 4 }}>Status</Text>
                <Select
                  value={selected.status}
                  onChange={(val) => {
                    setSelected(prev => prev ? { ...prev, status: val } : null);
                    updateStatus(selected.id, val);
                  }}
                  style={{ width: '100%' }}
                >
                  {Object.entries(statusConfig).map(([v, c]) => (
                    <Select.Option key={v} value={v}>{c.label}</Select.Option>
                  ))}
                </Select>
              </div>
              <div style={{ flex: 1 }}>
                <Text type="secondary" style={{ fontSize: 12, display: 'block', marginBottom: 4 }}>Assigned To</Text>
                <Input
                  value={assignedTo}
                  onChange={(e) => setAssignedTo(e.target.value)}
                  placeholder="Cleaner name..."
                />
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <Text type="secondary" style={{ fontSize: 12, display: 'block', marginBottom: 4 }}>Admin Notes</Text>
              <Input.TextArea
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                placeholder="Add internal notes about this booking..."
                rows={3}
              />
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <Button
                type="primary"
                icon={<PhoneOutlined />}
                onClick={() => window.open(`tel:${selected.phone}`)}
                style={{ background: '#1F7A63', borderColor: '#1F7A63' }}
              >
                Call Customer
              </Button>
              <Button icon={<MailOutlined />} onClick={() => window.open(`mailto:${selected.email}`)}>
                Email Customer
              </Button>
              <Button onClick={handleSave} loading={isSaving}>Save</Button>
              <Button danger icon={<DeleteOutlined />} onClick={() => handleDelete(selected)}>Delete</Button>
            </div>
          </div>
        )}
      </Modal>
    </AdminLayout>
  );
}
