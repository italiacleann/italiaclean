import { useState, useEffect, useCallback } from 'react';
import AdminLayout, { TopBar } from '@/components/admin/AdminLayout';
import { supabase } from '@/lib/supabase';
import {
  Card,
  Table,
  Tag,
  Input,
  Button,
  Space,
  Typography,
  Row,
  Col,
  Statistic,
  message,
  Modal,
} from 'antd';
import {
  MailOutlined,
  SearchOutlined,
  DownloadOutlined,
  CheckCircleFilled,
  ClockCircleFilled,
  TeamOutlined,
  PercentageOutlined,
  CopyOutlined,
  LinkOutlined,
  DeleteOutlined,
} from '@ant-design/icons';
import { format } from 'date-fns';
import type { ColumnsType } from 'antd/es/table';
import { useNavigate } from 'react-router-dom';

const { Text, Title } = Typography;

interface PromoSubscriber {
  id: string;
  email: string;
  promo_code: string;
  created_at: string;
  is_used: boolean;
  used_at: string | null;
  used_booking_id: string | null;
  source: string;
}

export default function SubscribersPage() {
  const navigate = useNavigate();
  const [subscribers, setSubscribers] = useState<PromoSubscriber[]>([]);
  const [filteredSubscribers, setFilteredSubscribers] = useState<PromoSubscriber[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [stats, setStats] = useState({ total: 0, used: 0, unused: 0, conversionRate: 0 });

  const loadSubscribers = useCallback(async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('promo_subscribers')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      const subs = data || [];
      setSubscribers(subs);
      setFilteredSubscribers(subs);

      const total = subs.length;
      const used = subs.filter((s) => s.is_used).length;
      setStats({
        total,
        used,
        unused: total - used,
        conversionRate: total > 0 ? Math.round((used / total) * 100) : 0,
      });
    } catch {
      message.error('Failed to load subscribers');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSubscribers();
  }, [loadSubscribers]);

  useEffect(() => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      setFilteredSubscribers(
        subscribers.filter(
          (s) =>
            s.email.toLowerCase().includes(q) ||
            s.promo_code.toLowerCase().includes(q)
        )
      );
    } else {
      setFilteredSubscribers(subscribers);
    }
  }, [searchQuery, subscribers]);

  const handleDeleteSubscriber = (id: string, email: string) => {
    Modal.confirm({
      title: 'Delete Subscriber',
      content: `Are you sure you want to delete the subscriber "${email}"? This action cannot be undone.`,
      okText: 'Delete',
      okType: 'danger',
      cancelText: 'Cancel',
      onOk: async () => {
        try {
          const { error } = await supabase.from('promo_subscribers').delete().eq('id', id);
          if (error) throw error;
          message.success('Subscriber deleted');
          loadSubscribers();
        } catch {
          message.error('Failed to delete subscriber');
        }
      },
    });
  };

  const handleExportCSV = () => {
    const csvRows = [
      ['Email', 'Promo Code', 'Date', 'Status', 'Used At', 'Booking ID'].join(','),
      ...subscribers.map((s) =>
        [
          s.email,
          s.promo_code,
          format(new Date(s.created_at), 'yyyy-MM-dd HH:mm'),
          s.is_used ? 'Used' : 'Active',
          s.used_at ? format(new Date(s.used_at), 'yyyy-MM-dd HH:mm') : '',
          s.used_booking_id || '',
        ].join(',')
      ),
    ].join('\n');

    const blob = new Blob([csvRows], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `promo-subscribers-${format(new Date(), 'yyyy-MM-dd')}.csv`;
    link.click();
    message.success('CSV exported successfully');
  };

  const columns: ColumnsType<PromoSubscriber> = [
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      render: (email: string) => (
        <Space>
          <MailOutlined style={{ color: '#6B7280' }} />
          <Text strong style={{ fontSize: 13 }}>{email}</Text>
        </Space>
      ),
    },
    {
      title: 'Promo Code',
      dataIndex: 'promo_code',
      key: 'promo_code',
      render: (code: string) => (
        <Space>
          <Tag
            color="green"
            style={{
              fontFamily: 'monospace',
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: 0.5,
            }}
          >
            {code}
          </Tag>
          <Button
            type="text"
            size="small"
            icon={<CopyOutlined style={{ fontSize: 12 }} />}
            onClick={() => {
              navigator.clipboard.writeText(code);
              message.success('Code copied');
            }}
          />
        </Space>
      ),
    },
    {
      title: 'Date',
      dataIndex: 'created_at',
      key: 'created_at',
      render: (date: string) => (
        <Text type="secondary" style={{ fontSize: 13 }}>
          {format(new Date(date), 'MMM d, yyyy HH:mm')}
        </Text>
      ),
      sorter: (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime(),
    },
    {
      title: 'Status',
      dataIndex: 'is_used',
      key: 'is_used',
      render: (isUsed: boolean) =>
        isUsed ? (
          <Tag icon={<CheckCircleFilled />} color="default" style={{ color: '#6B7280' }}>
            Used
          </Tag>
        ) : (
          <Tag icon={<ClockCircleFilled />} color="green">
            Active
          </Tag>
        ),
      filters: [
        { text: 'Active', value: false },
        { text: 'Used', value: true },
      ],
      onFilter: (value, record) => record.is_used === value,
    },
    {
      title: 'Used On',
      dataIndex: 'used_booking_id',
      key: 'used_booking_id',
      render: (bookingId: string | null, record) =>
        bookingId ? (
          <Button
            type="link"
            size="small"
            icon={<LinkOutlined />}
            onClick={() => navigate(`/admin/booking/${bookingId}`)}
            style={{ padding: 0, fontSize: 12 }}
          >
            {bookingId.slice(0, 8).toUpperCase()}
          </Button>
        ) : (
          <Text type="secondary" style={{ fontSize: 12 }}>-</Text>
        ),
    },
    {
      title: 'Source',
      dataIndex: 'source',
      key: 'source',
      render: (source: string) => (
        <Tag style={{ fontSize: 11, textTransform: 'capitalize' }}>
          {source?.replace('_', ' ') || 'exit popup'}
        </Tag>
      ),
    },
    {
      title: '',
      key: 'actions',
      width: 50,
      render: (_: unknown, record: PromoSubscriber) => (
        <Button
          type="text"
          danger
          size="small"
          icon={<DeleteOutlined />}
          onClick={() => handleDeleteSubscriber(record.id, record.email)}
        />
      ),
    },
  ];

  return (
    <AdminLayout>
      <TopBar title="Subscribers" subtitle="Promo code subscribers and marketing list" />

      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Stats */}
        <Row gutter={[16, 16]}>
          <Col xs={12} md={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic
                title={<Text type="secondary" style={{ fontSize: 13 }}>Total Subscribers</Text>}
                value={stats.total}
                prefix={<TeamOutlined style={{ color: '#3B82F6' }} />}
                valueStyle={{ color: '#111827' }}
              />
            </Card>
          </Col>
          <Col xs={12} md={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic
                title={<Text type="secondary" style={{ fontSize: 13 }}>Codes Used</Text>}
                value={stats.used}
                prefix={<CheckCircleFilled style={{ color: '#1F7A63' }} />}
                valueStyle={{ color: '#1F7A63' }}
              />
            </Card>
          </Col>
          <Col xs={12} md={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic
                title={<Text type="secondary" style={{ fontSize: 13 }}>Active Codes</Text>}
                value={stats.unused}
                prefix={<ClockCircleFilled style={{ color: '#FFC857' }} />}
                valueStyle={{ color: '#FFC857' }}
              />
            </Card>
          </Col>
          <Col xs={12} md={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic
                title={<Text type="secondary" style={{ fontSize: 13 }}>Conversion Rate</Text>}
                value={stats.conversionRate}
                suffix="%"
                prefix={<PercentageOutlined style={{ color: '#8B5CF6' }} />}
                valueStyle={{ color: '#8B5CF6' }}
              />
            </Card>
          </Col>
        </Row>

        {/* Table */}
        <Card style={{ borderRadius: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap', gap: 12 }}>
            <Input
              placeholder="Search by email or code..."
              prefix={<SearchOutlined style={{ color: '#9CA3AF' }} />}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ maxWidth: 320 }}
              allowClear
            />
            <Button
              icon={<DownloadOutlined />}
              onClick={handleExportCSV}
              disabled={subscribers.length === 0}
            >
              Export CSV
            </Button>
          </div>

          <Table
            columns={columns}
            dataSource={filteredSubscribers}
            rowKey="id"
            loading={isLoading}
            pagination={{
              pageSize: 20,
              showSizeChanger: true,
              pageSizeOptions: ['10', '20', '50', '100'],
              showTotal: (total) => `${total} subscribers`,
            }}
            size="middle"
            locale={{ emptyText: 'No promo subscribers yet' }}
          />
        </Card>
      </div>
    </AdminLayout>
  );
}
