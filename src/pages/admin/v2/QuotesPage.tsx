import { useState, useEffect, useCallback, useMemo } from 'react';
import AdminLayout, { TopBar } from '@/components/admin/AdminLayout';
import { supabase } from '@/lib/supabase';
import { useAdminAuth } from '@/lib/adminAuth';
import {
  Card, Table, Tag, Input, Select, Button, Space, Typography, Row, Col,
  Statistic, message, Modal, Descriptions, Divider, Avatar,
} from 'antd';
import {
  FileTextOutlined, SearchOutlined, MailOutlined, EyeOutlined,
  DeleteOutlined, ReloadOutlined, SendOutlined, CheckCircleFilled,
  ClockCircleFilled, ClearOutlined, EnvironmentOutlined,
  ExclamationCircleFilled, DollarOutlined,
} from '@ant-design/icons';
import { format } from 'date-fns';
import type { ColumnsType } from 'antd/es/table';
import { getServiceDisplayName } from '@/lib/serviceMapping';

const { Text, Paragraph } = Typography;

interface QuoteRow {
  id: string;
  name: string;
  email: string;
  phone1: string;
  phone2: string | null;
  address: string;
  city: string;
  postcode: string;
  property_type: string | null;
  services: string[] | null;
  preferred_date: string | null;
  job_description: string | null;
  status: string | null;
  admin_notes: string | null;
  quote_amount: number | null;
  created_at: string;
  updated_at: string | null;
}

const STATUS_CONFIG: Record<string, { color: string; label: string }> = {
  new:       { color: 'red',     label: 'New' },
  contacted: { color: 'blue',    label: 'Contacted' },
  quoted:    { color: 'gold',    label: 'Quoted' },
  won:       { color: 'green',   label: 'Won' },
  lost:      { color: 'default', label: 'Lost' },
};

const STATUS_ORDER: (keyof typeof STATUS_CONFIG)[] = ['new', 'contacted', 'quoted', 'won', 'lost'];

export default function QuotesPage() {
  const { user } = useAdminAuth();
  const [rows, setRows] = useState<QuoteRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selected, setSelected] = useState<QuoteRow | null>(null);
  const [showDetail, setShowDetail] = useState(false);
  const [adminNotes, setAdminNotes] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const loadQuotes = useCallback(async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('quotes')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      setRows((data || []) as QuoteRow[]);
    } catch (e) {
      console.error(e);
      message.error('Failed to load quotes');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { loadQuotes(); }, [loadQuotes]);

  const filtered = useMemo(() => {
    let result = rows;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(r =>
        r.name.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        (r.phone1 && r.phone1.includes(q)) ||
        (r.city && r.city.toLowerCase().includes(q)) ||
        (r.address && r.address.toLowerCase().includes(q)) ||
        (r.services || []).some(s => s.toLowerCase().includes(q))
      );
    }
    if (statusFilter !== 'all') {
      result = result.filter(r => (r.status || 'new') === statusFilter);
    }
    return result;
  }, [rows, searchQuery, statusFilter]);

  const stats = useMemo(() => {
    const total = rows.length;
    const newCount = rows.filter(r => (r.status || 'new') === 'new').length;
    const won = rows.filter(r => r.status === 'won').length;
    const quoted = rows.filter(r => r.status === 'quoted').length;
    return { total, newCount, won, quoted };
  }, [rows]);

  const open = (q: QuoteRow) => {
    setSelected(q);
    setAdminNotes(q.admin_notes || '');
    setShowDetail(true);
    if ((q.status || 'new') === 'new') updateStatus(q.id, 'contacted', true);
  };

  const updateStatus = async (id: string, status: string, silent = false) => {
    try {
      const { error } = await supabase
        .from('quotes')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', id);
      if (error) throw error;
      setRows(prev => prev.map(r => r.id === id ? { ...r, status } : r));
      if (selected?.id === id) setSelected(prev => prev ? { ...prev, status } : null);
      if (!silent) message.success(`Status: ${STATUS_CONFIG[status]?.label || status}`);
    } catch {
      message.error('Failed to update status');
    }
  };

  const handleSaveNotes = async () => {
    if (!selected) return;
    try {
      setIsSaving(true);
      const { error } = await supabase
        .from('quotes')
        .update({ admin_notes: adminNotes, updated_at: new Date().toISOString() })
        .eq('id', selected.id);
      if (error) throw error;
      setRows(prev => prev.map(r => r.id === selected.id ? { ...r, admin_notes: adminNotes } : r));
      message.success('Notes saved');
    } catch {
      message.error('Failed to save notes');
    } finally {
      setIsSaving(false);
    }
  };

  const handleEmail = (q: QuoteRow) => {
    const services = (q.services || []).map(getServiceDisplayName).join(', ') || 'professional cleaning';
    const subject = `Your quote — Italia Clean Cleaning`;
    const lines = [
      `Hi ${q.name},`,
      ``,
      `Thanks for getting in touch with Italia Clean Cleaning. We received your request for ${services}` +
        (q.address ? ` at ${q.address}, ${q.city || ''} ${q.postcode || ''}` : '') + `.`,
      ``,
      q.preferred_date ? `Your preferred date: ${format(new Date(q.preferred_date), 'EEEE, MMMM d, yyyy')}` : '',
      ``,
      `Here's our quote:`,
      `[ amount: $${q.quote_amount ?? '—'} ]`,
      ``,
      `Reply to this email to confirm and we'll get you scheduled.`,
      ``,
      `Best regards,`,
      `${user?.full_name || 'Italia Clean Team'}`,
      `Italia Clean Cleaning`,
      `italiacleann@gmail.com`,
    ];
    window.open(`mailto:${q.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`);
    if ((q.status || 'new') !== 'won') updateStatus(q.id, 'quoted', true);
  };

  const handleDelete = (q: QuoteRow, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    Modal.confirm({
      title: 'Delete Quote',
      content: `Permanently delete the quote request from "${q.name}"? This cannot be undone.`,
      okText: 'Delete',
      okType: 'danger',
      cancelText: 'Cancel',
      onOk: async () => {
        try {
          const { error } = await supabase.from('quotes').delete().eq('id', q.id);
          if (error) throw error;
          setRows(prev => prev.filter(r => r.id !== q.id));
          if (selected?.id === q.id) {
            setShowDetail(false);
            setSelected(null);
          }
          message.success('Quote deleted');
        } catch {
          message.error('Failed to delete quote');
        }
      },
    });
  };

  const clearFilters = () => { setSearchQuery(''); setStatusFilter('all'); };
  const hasActiveFilters = searchQuery || statusFilter !== 'all';

  const columns: ColumnsType<QuoteRow> = [
    {
      title: 'Customer',
      key: 'customer',
      width: 230,
      render: (_, r) => (
        <Space>
          <Avatar style={{ backgroundColor: '#D1FAE5', color: '#1F7A63', fontWeight: 600 }}>
            {(r.name || '?').split(' ').map(s => s[0]).slice(0, 2).join('').toUpperCase()}
          </Avatar>
          <div>
            <Text strong style={{ display: 'block', fontSize: 13 }}>
              {(r.status || 'new') === 'new' && (
                <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: '#EF4444', marginRight: 8 }} />
              )}
              {r.name}
            </Text>
            <Text type="secondary" style={{ fontSize: 12 }}>{r.email}</Text>
          </div>
        </Space>
      ),
    },
    {
      title: 'Services',
      key: 'services',
      render: (_, r) => (
        <Space size={4} wrap>
          {(r.services || []).slice(0, 3).map(s => (
            <Tag key={s} color="green" style={{ marginInlineEnd: 0 }}>
              {getServiceDisplayName(s)}
            </Tag>
          ))}
          {(r.services || []).length > 3 && (
            <Tag>+{(r.services || []).length - 3}</Tag>
          )}
        </Space>
      ),
    },
    {
      title: 'Location',
      key: 'location',
      width: 180,
      render: (_, r) => (
        <div>
          <Text style={{ fontSize: 13, display: 'block' }}>{r.city || '—'}</Text>
          <Text type="secondary" style={{ fontSize: 11 }}>{r.postcode}</Text>
        </div>
      ),
    },
    {
      title: 'Preferred',
      key: 'preferred',
      width: 130,
      render: (_, r) => r.preferred_date
        ? <Text style={{ fontSize: 13 }}>{format(new Date(r.preferred_date), 'MMM d, yyyy')}</Text>
        : <Text type="secondary">—</Text>,
    },
    {
      title: 'Status',
      key: 'status',
      width: 130,
      render: (_, r) => {
        const status = r.status || 'new';
        return (
          <Tag color={STATUS_CONFIG[status]?.color || 'default'}>
            {STATUS_CONFIG[status]?.label || status}
          </Tag>
        );
      },
      filters: STATUS_ORDER.map(k => ({ text: STATUS_CONFIG[k].label, value: k })),
      onFilter: (value, record) => (record.status || 'new') === value,
    },
    {
      title: 'Received',
      dataIndex: 'created_at',
      key: 'created_at',
      width: 150,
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
      width: 130,
      render: (_, r) => (
        <Space size={4} onClick={e => e.stopPropagation()}>
          <Button type="text" size="small" icon={<EyeOutlined />} onClick={() => open(r)} title="View" />
          <Button type="text" size="small" icon={<SendOutlined />} onClick={() => handleEmail(r)} title="Email customer" />
          <Button type="text" size="small" danger icon={<DeleteOutlined />} onClick={(e) => handleDelete(r, e)} title="Delete" />
        </Space>
      ),
    },
  ];

  return (
    <AdminLayout>
      <TopBar title="Quote Requests" subtitle={`${stats.newCount} new of ${stats.total} quotes`} />

      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Stats */}
        <Row gutter={[16, 16]}>
          <Col xs={12} md={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic
                title={<Text type="secondary" style={{ fontSize: 13 }}>Total Quotes</Text>}
                value={stats.total}
                prefix={<FileTextOutlined style={{ color: '#3B82F6' }} />}
              />
            </Card>
          </Col>
          <Col xs={12} md={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic
                title={<Text type="secondary" style={{ fontSize: 13 }}>New (untouched)</Text>}
                value={stats.newCount}
                prefix={<ExclamationCircleFilled style={{ color: '#EF4444' }} />}
                valueStyle={{ color: stats.newCount > 0 ? '#EF4444' : undefined }}
              />
            </Card>
          </Col>
          <Col xs={12} md={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic
                title={<Text type="secondary" style={{ fontSize: 13 }}>Quoted</Text>}
                value={stats.quoted}
                prefix={<DollarOutlined style={{ color: '#E6A820' }} />}
                valueStyle={{ color: '#E6A820' }}
              />
            </Card>
          </Col>
          <Col xs={12} md={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic
                title={<Text type="secondary" style={{ fontSize: 13 }}>Won</Text>}
                value={stats.won}
                prefix={<CheckCircleFilled style={{ color: '#1F7A63' }} />}
                valueStyle={{ color: '#1F7A63' }}
              />
            </Card>
          </Col>
        </Row>

        {/* Filters */}
        <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 16 } }}>
          <Space wrap style={{ width: '100%' }}>
            <Input
              placeholder="Search by name, email, city, address, service..."
              prefix={<SearchOutlined />}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ width: 360 }}
              allowClear
            />
            <Select value={statusFilter} onChange={setStatusFilter} style={{ width: 180 }}>
              <Select.Option value="all">All statuses</Select.Option>
              {STATUS_ORDER.map(k => (
                <Select.Option key={k} value={k}>{STATUS_CONFIG[k].label}</Select.Option>
              ))}
            </Select>
            <Button icon={<ReloadOutlined />} onClick={loadQuotes} />
            {hasActiveFilters && <Button icon={<ClearOutlined />} onClick={clearFilters}>Clear</Button>}
          </Space>
        </Card>

        {/* Table */}
        <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 0 } }}>
          <Table
            columns={columns}
            dataSource={filtered}
            rowKey="id"
            loading={isLoading}
            pagination={{ pageSize: 15, showSizeChanger: false, showTotal: (total, range) => `${range[0]}-${range[1]} of ${total}` }}
            onRow={(record) => ({ onClick: () => open(record), style: { cursor: 'pointer' } })}
          />
        </Card>
      </div>

      {/* Detail modal */}
      <Modal
        open={showDetail}
        onCancel={() => setShowDetail(false)}
        footer={null}
        width={720}
        title={
          <Space>
            <FileTextOutlined style={{ color: '#1F7A63' }} />
            <span>Quote Request Details</span>
            {selected && (
              <Tag color={STATUS_CONFIG[selected.status || 'new']?.color || 'default'}>
                {STATUS_CONFIG[selected.status || 'new']?.label || selected.status}
              </Tag>
            )}
          </Space>
        }
      >
        {selected && (
          <div>
            <Descriptions column={1} bordered size="small" style={{ marginBottom: 16 }}>
              <Descriptions.Item label="Name">{selected.name}</Descriptions.Item>
              <Descriptions.Item label="Email">
                <a href={`mailto:${selected.email}`}>{selected.email}</a>
              </Descriptions.Item>
              <Descriptions.Item label="Address">
                <Space size={6}>
                  <EnvironmentOutlined style={{ color: '#9CA3AF' }} />
                  {selected.address}, {selected.city} {selected.postcode}
                </Space>
              </Descriptions.Item>
              {selected.property_type && (
                <Descriptions.Item label="Property type">{selected.property_type}</Descriptions.Item>
              )}
              <Descriptions.Item label="Services">
                <Space wrap size={4}>
                  {(selected.services || []).map(s => (
                    <Tag key={s} color="green" style={{ marginInlineEnd: 0 }}>{getServiceDisplayName(s)}</Tag>
                  ))}
                </Space>
              </Descriptions.Item>
              {selected.preferred_date && (
                <Descriptions.Item label="Preferred date">
                  <Space size={6}>
                    <ClockCircleFilled style={{ color: '#9CA3AF' }} />
                    {format(new Date(selected.preferred_date), 'EEEE, MMMM d, yyyy')}
                  </Space>
                </Descriptions.Item>
              )}
              {selected.job_description && (
                <Descriptions.Item label="Notes from customer">
                  <Paragraph style={{ marginBottom: 0 }}>{selected.job_description}</Paragraph>
                </Descriptions.Item>
              )}
              {selected.quote_amount != null && (
                <Descriptions.Item label="Quote amount">
                  <Text strong style={{ color: '#1F7A63' }}>${selected.quote_amount}</Text>
                </Descriptions.Item>
              )}
              <Descriptions.Item label="Received">
                {format(new Date(selected.created_at), 'EEE, MMM d yyyy h:mm a')}
              </Descriptions.Item>
            </Descriptions>

            <Divider style={{ margin: '12px 0' }} orientation="left" plain>Internal notes</Divider>
            <Input.TextArea
              rows={3}
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              placeholder="Add internal notes (not visible to customer)…"
            />

            <div style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap' }}>
              <Button icon={<MailOutlined />} type="primary" onClick={() => handleEmail(selected)}>
                Email customer
              </Button>
              <Button icon={<CheckCircleFilled />} onClick={handleSaveNotes} loading={isSaving}>
                Save notes
              </Button>
              <Select
                value={selected.status || 'new'}
                onChange={(s) => updateStatus(selected.id, s)}
                style={{ minWidth: 140 }}
              >
                {STATUS_ORDER.map(k => (
                  <Select.Option key={k} value={k}>{STATUS_CONFIG[k].label}</Select.Option>
                ))}
              </Select>
              <div style={{ flex: 1 }} />
              <Button danger icon={<DeleteOutlined />} onClick={() => handleDelete(selected)}>Delete</Button>
            </div>
          </div>
        )}
      </Modal>
    </AdminLayout>
  );
}
