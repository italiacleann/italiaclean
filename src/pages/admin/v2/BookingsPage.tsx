import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout, { TopBar } from '@/components/admin/AdminLayout';
import { supabase } from '@/lib/supabase';
import { Table, Card, Input, Select, Button, Tag, Space, Avatar, Typography, Dropdown, Empty, Modal } from 'antd';
import {
  SearchOutlined,
  ReloadOutlined,
  EyeOutlined,
  PhoneOutlined,
  MailOutlined,
  MoreOutlined,
  ClearOutlined,
  ThunderboltOutlined,
  DeleteOutlined,
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { MenuProps } from 'antd';
import { toast } from 'sonner';
import { format, isToday, isTomorrow, parseISO } from 'date-fns';
import { BOOKING_STATUS_CONFIG, type BookingStatus } from '@/lib/adminTypes';

const { Text } = Typography;

interface InstantBooking {
  id: string;
  created_at: string;
  status: BookingStatus;
  service_type: string;
  service_name: string;
  service_size: number;
  bathrooms: number;
  property_type: string;
  original_price: number;
  discount_amount: number;
  final_price: number;
  preferred_date: string;
  preferred_time: string;
  same_day_booking: boolean;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  address: string;
  suburb: string;
  postcode: string;
  commercial_property_type: string | null;
  number_of_rooms: number | null;
}

const statusTagColor: Record<string, string> = {
  pending: 'orange',
  confirmed: 'blue',
  assigned: 'purple',
  on_the_way: 'geekblue',
  in_progress: 'cyan',
  quality_check: 'lime',
  completed: 'green',
  cancelled: 'red',
  rescheduled: 'volcano',
};

export default function BookingsPage() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<InstantBooking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [serviceFilter, setServiceFilter] = useState<string>('all');

  useEffect(() => { loadBookings(); }, []);

  const loadBookings = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase.from('instant_bookings').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      setBookings(data || []);
    } catch (error) {
      console.error('Error loading bookings:', error);
      toast.error('Failed to load bookings');
    } finally {
      setIsLoading(false);
    }
  };

  const filteredBookings = useMemo(() => {
    let result = bookings;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(b =>
        b.first_name.toLowerCase().includes(q) || b.last_name.toLowerCase().includes(q) ||
        b.email.toLowerCase().includes(q) || b.phone.includes(q) ||
        b.suburb.toLowerCase().includes(q) || b.address.toLowerCase().includes(q)
      );
    }
    if (statusFilter !== 'all') result = result.filter(b => b.status === statusFilter);
    if (serviceFilter !== 'all') result = result.filter(b => b.service_type === serviceFilter);
    return result;
  }, [bookings, searchQuery, statusFilter, serviceFilter]);

  const handleStatusChange = async (bookingId: string, newStatus: BookingStatus) => {
    try {
      const { error } = await supabase.from('instant_bookings').update({ status: newStatus }).eq('id', bookingId);
      if (error) throw error;
      setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status: newStatus } : b));
      toast.success(`Status updated to ${BOOKING_STATUS_CONFIG[newStatus].label}`);
    } catch {
      toast.error('Failed to update status');
    }
  };

  const handleDeleteBooking = (bookingId: string, customerName: string) => {
    Modal.confirm({
      title: 'Delete Booking',
      content: `Are you sure you want to permanently delete the booking for ${customerName}? This action cannot be undone.`,
      okText: 'Delete',
      okType: 'danger',
      cancelText: 'Cancel',
      onOk: async () => {
        try {
          const { error } = await supabase.from('instant_bookings').delete().eq('id', bookingId);
          if (error) throw error;
          setBookings(prev => prev.filter(b => b.id !== bookingId));
          toast.success('Booking deleted successfully');
        } catch {
          toast.error('Failed to delete booking');
        }
      },
    });
  };

  const clearFilters = () => { setSearchQuery(''); setStatusFilter('all'); setServiceFilter('all'); };
  const hasActiveFilters = searchQuery || statusFilter !== 'all' || serviceFilter !== 'all';

  const getActionsMenu = (booking: InstantBooking): MenuProps['items'] => [
    { key: 'view', icon: <EyeOutlined />, label: 'View Details', onClick: () => navigate(`/admin/booking/${booking.id}`) },
    { key: 'email', icon: <MailOutlined />, label: 'Email Customer', onClick: () => window.open(`mailto:${booking.email}`) },
    { type: 'divider' },
    ...Object.entries(BOOKING_STATUS_CONFIG).map(([key, config]) => ({
      key: `status-${key}`,
      label: config.label,
      disabled: booking.status === key,
      onClick: () => handleStatusChange(booking.id, key as BookingStatus),
    })),
    { type: 'divider' },
    { key: 'delete', icon: <DeleteOutlined />, label: 'Delete Booking', danger: true, onClick: () => handleDeleteBooking(booking.id, `${booking.first_name} ${booking.last_name}`) },
  ];

  const columns: ColumnsType<InstantBooking> = [
    {
      title: 'Customer',
      key: 'customer',
      render: (_, record) => (
        <Space>
          <Avatar style={{ backgroundColor: '#D1FAE5', color: '#1F7A63', fontWeight: 600 }}>
            {record.first_name.charAt(0)}{record.last_name.charAt(0)}
          </Avatar>
          <div>
            <Text strong style={{ display: 'block' }}>{record.first_name} {record.last_name}</Text>
            <Text type="secondary" style={{ fontSize: 12 }}>{record.suburb}, {record.postcode}</Text>
          </div>
        </Space>
      ),
    },
    {
      title: 'Service',
      key: 'service',
      render: (_, record) => (
        <div>
          <Text strong style={{ display: 'block' }}>{record.service_name}</Text>
          <Text type="secondary" style={{ fontSize: 12 }}>{record.service_type.replace(/-/g, ' ')}</Text>
        </div>
      ),
    },
    {
      title: 'Property',
      key: 'property',
      render: (_, record) => {
        if (record.service_type === 'commercial') {
          return <Text type="secondary" style={{ fontSize: 13 }}>{record.commercial_property_type || 'Commercial'}{record.number_of_rooms ? ` - ${record.number_of_rooms} rooms` : ''}</Text>;
        }
        return <Text type="secondary" style={{ fontSize: 13 }}>{record.service_size} bed / {record.bathrooms} bath</Text>;
      },
    },
    {
      title: 'Date',
      key: 'date',
      render: (_, record) => {
        if (!record.preferred_date) return <Text type="secondary">-</Text>;
        const dateObj = parseISO(record.preferred_date);
        const label = isToday(dateObj) ? 'Today' : isTomorrow(dateObj) ? 'Tomorrow' : format(dateObj, 'EEE, MMM d');
        const color = isToday(dateObj) ? '#1F7A63' : isTomorrow(dateObj) ? '#3B82F6' : undefined;
        return (
          <div>
            <Text strong style={{ color }}>{label}</Text>
            <br />
            <Text type="secondary" style={{ fontSize: 12 }}>{record.preferred_time}</Text>
          </div>
        );
      },
    },
    {
      title: 'Price',
      key: 'price',
      render: (_, record) => (
        <div>
          <Text strong style={{ color: '#1F7A63' }}>${record.final_price}</Text>
          {record.discount_amount > 0 && <Text delete type="secondary" style={{ display: 'block', fontSize: 12 }}>${record.original_price}</Text>}
        </div>
      ),
    },
    {
      title: 'Status',
      key: 'status',
      render: (_, record) => (
        <Tag color={statusTagColor[record.status] || 'default'}>
          {BOOKING_STATUS_CONFIG[record.status]?.label || record.status}
        </Tag>
      ),
    },
    {
      title: '',
      key: 'actions',
      width: 60,
      render: (_, record) => (
        <Dropdown menu={{ items: getActionsMenu(record) }} trigger={['click']}>
          <Button type="text" icon={<MoreOutlined />} onClick={(e) => e.stopPropagation()} />
        </Dropdown>
      ),
    },
  ];

  return (
    <AdminLayout>
      <TopBar title="Instant Bookings" subtitle={`${filteredBookings.length} bookings found`} />

      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Filters */}
        <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 16 } }}>
          <Space wrap style={{ width: '100%' }}>
            <Input
              placeholder="Search by name, email, phone, or location..."
              prefix={<SearchOutlined />}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ width: 360 }}
              allowClear
            />
            <Select value={statusFilter} onChange={setStatusFilter} style={{ width: 180 }}>
              <Select.Option value="all">All Statuses</Select.Option>
              {Object.entries(BOOKING_STATUS_CONFIG).map(([key, config]) => (
                <Select.Option key={key} value={key}>{config.label}</Select.Option>
              ))}
            </Select>
            <Select value={serviceFilter} onChange={setServiceFilter} style={{ width: 180 }}>
              <Select.Option value="all">All Services</Select.Option>
              <Select.Option value="residential">Residential</Select.Option>
              <Select.Option value="end-of-lease">End of Lease</Select.Option>
              <Select.Option value="deep-cleaning">Deep Cleaning</Select.Option>
              <Select.Option value="commercial">Commercial</Select.Option>
            </Select>
            <Button icon={<ReloadOutlined />} onClick={loadBookings} />
            {hasActiveFilters && <Button icon={<ClearOutlined />} onClick={clearFilters}>Clear</Button>}
          </Space>
        </Card>

        {/* Table */}
        <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 0 } }}>
          <Table
            columns={columns}
            dataSource={filteredBookings}
            rowKey="id"
            loading={isLoading}
            pagination={{ pageSize: 15, showSizeChanger: false, showTotal: (total, range) => `${range[0]}-${range[1]} of ${total}` }}
            onRow={(record) => ({ onClick: () => navigate(`/admin/booking/${record.id}`), style: { cursor: 'pointer' } })}
            locale={{ emptyText: <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="No bookings found" /> }}
          />
        </Card>
      </div>
    </AdminLayout>
  );
}
