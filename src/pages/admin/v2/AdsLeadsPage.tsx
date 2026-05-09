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
  ReloadOutlined, UserOutlined, CopyOutlined,
  ExclamationCircleFilled, FundProjectionScreenOutlined,
} from '@ant-design/icons';
import { format } from 'date-fns';
import type { ColumnsType } from 'antd/es/table';

const { Text } = Typography;

interface AdsLead {
  id: string;
  name: string;
  phone: string;
  email: string;
  service: string | null;
  message: string | null;
  status: string;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

const statusConfig: Record<string, { color: string; label: string }> = {
  new: { color: 'red', label: 'New' },
  contacted: { color: 'blue', label: 'Contacted' },
  qualified: { color: 'orange', label: 'Qualified' },
  converted: { color: 'green', label: 'Converted' },
  archived: { color: 'default', label: 'Archived' },
};

export default function AdsLeadsPage() {
  const [leads, setLeads] = useState<AdsLead[]>([]);
  const [filtered, setFiltered] = useState<AdsLead[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selected, setSelected] = useState<AdsLead | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [adminNotes, setAdminNotes] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [stats, setStats] = useState({ total: 0, new: 0, contacted: 0, converted: 0 });

  const load = useCallback(async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('ads_leads')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      const items = data || [];
      setLeads(items);
      setFiltered(items);
      setStats({
        total: items.length,
        new: items.filter(l => l.status === 'new').length,
        contacted: items.filter(l => l.status === 'contacted').length,
        converted: items.filter(l => l.status === 'converted').length,
      });
    } catch {
      message.error('Failed to load ads leads');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    let result = leads;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(l =>
        l.name.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.phone.includes(q) ||
        (l.service && l.service.toLowerCase().includes(q)) ||
        (l.message && l.message.toLowerCase().includes(q))
      );
    }
    if (statusFilter !== 'all') result = result.filter(l => l.status === statusFilter);
    setFiltered(result);
  }, [searchQuery, statusFilter, leads]);

  const openLead = (lead: AdsLead) => {
    setSelected(lead);
    setAdminNotes(lead.admin_notes || '');
    setShowModal(true);
    if (lead.status === 'new') updateStatus(lead.id, 'contacted', true);
  };

  const updateStatus = async (id: string, status: string, silent = false) => {
    try {
      const { error } = await supabase
        .from('ads_leads')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', id);
      if (error) throw error;
      setLeads(prev => prev.map(l => l.id === id ? { ...l, status } : l));
      if (selected?.id === id) setSelected(prev => prev ? { ...prev, status } : null);
      if (!silent) message.success(`Status updated to ${statusConfig[status]?.label || status}`);
    } catch {
      message.error('Failed to update status');
    }
  };

  const handleSaveNotes = async () => {
    if (!selected) return;
    try {
      setIsSaving(true);
      const { error } = await supabase
        .from('ads_leads')
        .update({ admin_notes: adminNotes, updated_at: new Date().toISOString() })
        .eq('id', selected.id);
      if (error) throw error;
      setLeads(prev => prev.map(l => l.id === selected.id ? { ...l, admin_notes: adminNotes } : l));
      message.success('Notes saved');
    } catch {
      message.error('Failed to save notes');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = (lead: AdsLead, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    Modal.confirm({
      title: 'Delete Lead',
      content: `Delete the lead from "${lead.name}"? This cannot be undone.`,
      okText: 'Delete',
      okType: 'danger',
      cancelText: 'Cancel',
      onOk: async () => {
        try {
          const { error } = await supabase.from('ads_leads').delete().eq('id', lead.id);
          if (error) throw error;
          setLeads(prev => prev.filter(l => l.id !== lead.id));
          if (selected?.id === lead.id) { setShowModal(false); setSelected(null); }
          message.success('Lead deleted');
        } catch {
          message.error('Failed to delete lead');
        }
      },
    });
  };

  const columns: ColumnsType<AdsLead> = [
    {
      title: 'Name',
      key: 'name',
      width: 180,
      render: (_, r) => (
        <div>
          <Text strong style={{ display: 'block', fontSize: 13 }}>
            {r.status === 'new' && <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: '#EF4444', marginRight: 8 }} />}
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
      title: 'Service Interest',
      key: 'service',
      width: 180,
      render: (_, r) => (
        <div>
          {r.service && <Tag color="blue" style={{ marginBottom: 4 }}>{r.service}</Tag>}
          {r.message && <Text type="secondary" style={{ fontSize: 11, display: 'block' }} ellipsis>{r.message}</Text>}
        </div>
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
          <Button type="text" size="small" icon={<EyeOutlined />} onClick={() => openLead(record)} />
          <Button type="text" size="small" icon={<PhoneOutlined />} onClick={() => window.open(`tel:${record.phone}`)} />
          <Button type="text" size="small" danger icon={<DeleteOutlined />} onClick={(e) => handleDelete(record, e)} />
        </Space>
      ),
    },
  ];

  return (
    <AdminLayout>
      <TopBar title="Ads Leads" subtitle={`${stats.new} new of ${stats.total} total leads`} />

      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Stats */}
        <Row gutter={[16, 16]}>
          <Col xs={12} md={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic
                title={<Text type="secondary" style={{ fontSize: 13 }}>Total Leads</Text>}
                value={stats.total}
                prefix={<FundProjectionScreenOutlined style={{ color: '#1F7A63' }} />}
              />
            </Card>
          </Col>
          <Col xs={12} md={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic
                title={<Text type="secondary" style={{ fontSize: 13 }}>New</Text>}
                value={stats.new}
                prefix={<ExclamationCircleFilled style={{ color: '#EF4444' }} />}
                valueStyle={{ color: stats.new > 0 ? '#EF4444' : undefined }}
              />
            </Card>
          </Col>
          <Col xs={12} md={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic
                title={<Text type="secondary" style={{ fontSize: 13 }}>Contacted</Text>}
                value={stats.contacted}
                prefix={<ClockCircleFilled style={{ color: '#3B82F6' }} />}
                valueStyle={{ color: '#3B82F6' }}
              />
            </Card>
          </Col>
          <Col xs={12} md={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic
                title={<Text type="secondary" style={{ fontSize: 13 }}>Converted</Text>}
                value={stats.converted}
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
                placeholder="Search leads..."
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
            pagination={{ pageSize: 20, showSizeChanger: true, pageSizeOptions: ['10', '20', '50'], showTotal: (t) => `${t} leads` }}
            size="middle"
            onRow={(record) => ({
              onClick: () => openLead(record),
              style: { cursor: 'pointer', background: record.status === 'new' ? '#FEF2F2' : undefined },
            })}
            locale={{ emptyText: 'No leads yet' }}
          />
        </Card>
      </div>

      {/* Detail Modal */}
      <Modal
        title={null}
        open={showModal}
        onCancel={() => setShowModal(false)}
        width={600}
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

            {/* Service */}
            {selected.service && (
              <div style={{ marginBottom: 12 }}>
                <Text type="secondary" style={{ fontSize: 12, display: 'block' }}>Service Interest</Text>
                <Tag color="blue" style={{ fontSize: 14, padding: '4px 12px' }}>{selected.service}</Tag>
              </div>
            )}

            {/* Message */}
            {selected.message && (
              <div style={{ background: '#F9FAFB', padding: 16, borderRadius: 10, marginBottom: 16, border: '1px solid #E5E7EB' }}>
                <Text type="secondary" style={{ fontSize: 12, display: 'block', marginBottom: 4 }}>Message</Text>
                <Text style={{ whiteSpace: 'pre-wrap', fontSize: 14, lineHeight: '1.7' }}>{selected.message}</Text>
              </div>
            )}

            <Divider style={{ margin: '16px 0' }} />

            {/* Status */}
            <div style={{ marginBottom: 16 }}>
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

            <div style={{ marginBottom: 16 }}>
              <Text type="secondary" style={{ fontSize: 12, display: 'block', marginBottom: 4 }}>Admin Notes</Text>
              <Input.TextArea
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                placeholder="Add internal notes about this lead..."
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
                Call Lead
              </Button>
              <Button
                icon={<MailOutlined />}
                onClick={() => window.open(`mailto:${selected.email}`)}
              >
                Email Lead
              </Button>
              <Button onClick={handleSaveNotes} loading={isSaving}>Save Notes</Button>
              <Button danger icon={<DeleteOutlined />} onClick={() => handleDelete(selected)}>Delete</Button>
            </div>
          </div>
        )}
      </Modal>
    </AdminLayout>
  );
}
