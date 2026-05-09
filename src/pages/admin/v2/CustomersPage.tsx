import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout, { TopBar } from '@/components/admin/AdminLayout';
import { supabase } from '@/lib/supabase';
import { Table, Card, Input, Button, Row, Col, Statistic, Avatar, Typography, Space, Skeleton } from 'antd';
import { SearchOutlined, ReloadOutlined, UserOutlined, DollarOutlined, TeamOutlined, RiseOutlined, EyeOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import { toast } from 'sonner';
import { format } from 'date-fns';

const { Text } = Typography;

interface Customer {
  email: string; first_name: string; last_name: string; phone: string; suburb: string;
  total_bookings: number; total_spent: number; last_booking: string;
}

export default function CustomersPage() {
  const navigate = useNavigate();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => { loadCustomers(); }, []);

  const loadCustomers = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase.from('instant_bookings').select('first_name,last_name,email,phone,suburb,final_price,created_at').order('created_at', { ascending: false });
      if (error) throw error;

      const customerMap = new Map<string, Customer>();
      (data || []).forEach(b => {
        const existing = customerMap.get(b.email);
        if (existing) {
          existing.total_bookings++;
          existing.total_spent += b.final_price || 0;
        } else {
          customerMap.set(b.email, { email: b.email, first_name: b.first_name, last_name: b.last_name, phone: b.phone, suburb: b.suburb, total_bookings: 1, total_spent: b.final_price || 0, last_booking: b.created_at });
        }
      });
      setCustomers(Array.from(customerMap.values()));
    } catch {
      toast.error('Failed to load customers');
    } finally {
      setIsLoading(false);
    }
  };

  const filtered = useMemo(() => {
    if (!searchQuery) return customers;
    const q = searchQuery.toLowerCase();
    return customers.filter(c => c.first_name.toLowerCase().includes(q) || c.last_name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.phone.includes(q));
  }, [customers, searchQuery]);

  const totalRevenue = customers.reduce((s, c) => s + c.total_spent, 0);
  const repeatCustomers = customers.filter(c => c.total_bookings > 1).length;

  const columns: ColumnsType<Customer> = [
    {
      title: 'Customer', key: 'customer',
      render: (_, r) => (
        <Space>
          <Avatar style={{ backgroundColor: '#D1FAE5', color: '#1F7A63', fontWeight: 600 }}>{r.first_name[0]}{r.last_name[0]}</Avatar>
          <div><Text strong>{r.first_name} {r.last_name}</Text><br /><Text type="secondary" style={{ fontSize: 12 }}>{r.email}</Text></div>
        </Space>
      ),
    },
    { title: 'Phone', dataIndex: 'phone', key: 'phone', render: (v: string) => <Text style={{ fontSize: 13 }}>{v}</Text> },
    { title: 'Location', dataIndex: 'suburb', key: 'suburb' },
    { title: 'Bookings', dataIndex: 'total_bookings', key: 'bookings', sorter: (a, b) => a.total_bookings - b.total_bookings },
    { title: 'Total Spent', key: 'spent', sorter: (a, b) => a.total_spent - b.total_spent, render: (_, r) => <Text strong style={{ color: '#1F7A63' }}>${r.total_spent}</Text> },
    { title: 'Last Booking', key: 'last', render: (_, r) => <Text type="secondary" style={{ fontSize: 13 }}>{format(new Date(r.last_booking), 'MMM d, yyyy')}</Text> },
    { title: '', key: 'actions', width: 60, render: (_, r) => <Button type="text" icon={<EyeOutlined />} onClick={() => navigate(`/admin/customer/${r.email}`)} /> },
  ];

  return (
    <AdminLayout>
      <TopBar title="Customers" subtitle={`${customers.length} customers`} />
      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
        <Row gutter={[16, 16]}>
          <Col xs={12} md={6}><Card style={{ borderRadius: 12 }}><Statistic title="Total Customers" value={customers.length} prefix={<TeamOutlined style={{ color: '#1F7A63' }} />} loading={isLoading} /></Card></Col>
          <Col xs={12} md={6}><Card style={{ borderRadius: 12 }}><Statistic title="Repeat Customers" value={repeatCustomers} prefix={<UserOutlined style={{ color: '#3B82F6' }} />} loading={isLoading} /></Card></Col>
          <Col xs={12} md={6}><Card style={{ borderRadius: 12 }}><Statistic title="Total Revenue" value={totalRevenue} prefix={<DollarOutlined style={{ color: '#FFC857' }} />} formatter={v => `$${Number(v).toLocaleString()}`} loading={isLoading} /></Card></Col>
          <Col xs={12} md={6}><Card style={{ borderRadius: 12 }}><Statistic title="Avg. Value" value={customers.length > 0 ? Math.round(totalRevenue / customers.length) : 0} prefix={<RiseOutlined style={{ color: '#8B5CF6' }} />} formatter={v => `$${v}`} loading={isLoading} /></Card></Col>
        </Row>

        <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 16 } }}>
          <Space>
            <Input prefix={<SearchOutlined />} placeholder="Search customers..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} style={{ width: 360 }} allowClear />
            <Button icon={<ReloadOutlined />} onClick={loadCustomers} />
          </Space>
        </Card>

        <Card style={{ borderRadius: 12 }} styles={{ body: { padding: 0 } }}>
          <Table columns={columns} dataSource={filtered} rowKey="email" loading={isLoading} pagination={{ pageSize: 15, showTotal: (t, r) => `${r[0]}-${r[1]} of ${t}` }} />
        </Card>
      </div>
    </AdminLayout>
  );
}
