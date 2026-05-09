import { useState, useEffect, useCallback } from 'react';
import AdminLayout, { TopBar } from '@/components/admin/AdminLayout';
import { supabase } from '@/lib/supabase';
import { useAdminAuth } from '@/lib/adminAuth';
import {
  Card, Table, Tag, Input, Select, Button, Space, Typography, Row, Col,
  Statistic, message, Modal, Descriptions, Divider,
} from 'antd';
import {
  MessageOutlined, SearchOutlined, MailOutlined, PhoneOutlined,
  EyeOutlined, DeleteOutlined, CheckCircleFilled, ClockCircleFilled,
  ReloadOutlined, SendOutlined, UserOutlined, CopyOutlined,
  ExclamationCircleFilled, InboxOutlined,
} from '@ant-design/icons';
import { format } from 'date-fns';
import type { ColumnsType } from 'antd/es/table';

const { Text } = Typography;

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  status: string;
  admin_notes: string | null;
  replied_by: string | null;
  reply_sent_at: string | null;
  created_at: string;
  updated_at: string;
}

const statusConfig: Record<string, { color: string; label: string }> = {
  unread: { color: 'red', label: 'Unread' },
  read: { color: 'blue', label: 'Read' },
  replied: { color: 'green', label: 'Replied' },
  archived: { color: 'default', label: 'Archived' },
};

export default function MessagesPage() {
  const { user } = useAdminAuth();
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [filteredMessages, setFilteredMessages] = useState<ContactMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [adminNotes, setAdminNotes] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [stats, setStats] = useState({ total: 0, unread: 0, replied: 0, archived: 0 });

  const loadMessages = useCallback(async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('contact_messages')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      const msgs = data || [];
      setMessages(msgs);
      setFilteredMessages(msgs);

      setStats({
        total: msgs.length,
        unread: msgs.filter(m => m.status === 'unread').length,
        replied: msgs.filter(m => m.status === 'replied').length,
        archived: msgs.filter(m => m.status === 'archived').length,
      });
    } catch {
      message.error('Failed to load messages');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { loadMessages(); }, [loadMessages]);

  useEffect(() => {
    let result = messages;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(m =>
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        (m.phone && m.phone.includes(q)) ||
        (m.subject && m.subject.toLowerCase().includes(q)) ||
        m.message.toLowerCase().includes(q)
      );
    }
    if (statusFilter !== 'all') {
      result = result.filter(m => m.status === statusFilter);
    }
    setFilteredMessages(result);
  }, [searchQuery, statusFilter, messages]);

  const openMessage = (msg: ContactMessage) => {
    setSelectedMessage(msg);
    setAdminNotes(msg.admin_notes || '');
    setShowDetailModal(true);

    // Auto mark as read
    if (msg.status === 'unread') {
      updateStatus(msg.id, 'read', true);
    }
  };

  const updateStatus = async (id: string, status: string, silent = false) => {
    try {
      const { error } = await supabase
        .from('contact_messages')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', id);
      if (error) throw error;
      setMessages(prev => prev.map(m => m.id === id ? { ...m, status } : m));
      if (selectedMessage?.id === id) {
        setSelectedMessage(prev => prev ? { ...prev, status } : null);
      }
      if (!silent) message.success(`Status updated to ${statusConfig[status]?.label || status}`);
    } catch {
      message.error('Failed to update status');
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedMessage) return;
    try {
      setIsSaving(true);
      const { error } = await supabase
        .from('contact_messages')
        .update({
          admin_notes: adminNotes,
          status: selectedMessage.status,
          updated_at: new Date().toISOString(),
        })
        .eq('id', selectedMessage.id);
      if (error) throw error;
      setMessages(prev => prev.map(m => m.id === selectedMessage.id ? { ...m, admin_notes: adminNotes, status: selectedMessage.status } : m));
      message.success('Saved');
    } catch {
      message.error('Failed to save');
    } finally {
      setIsSaving(false);
    }
  };

  const handleReply = (msg: ContactMessage) => {
    const subject = `Re: ${msg.subject || 'Your inquiry to Italia Clean Cleaning'}`;
    const body = `Dear ${msg.name},\n\nThank you for contacting Italia Clean Cleaning.\n\nOriginal message:\n"${msg.message}"\n\n[Your reply here]\n\nBest regards,\n${user?.full_name || 'Italia Clean Team'}\nItalia Clean Cleaning\nitaliacleann@gmail.com`;
    window.open(`mailto:${msg.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);

    // Mark as replied
    supabase.from('contact_messages').update({
      status: 'replied',
      replied_by: user?.full_name || 'Admin',
      reply_sent_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }).eq('id', msg.id).then(() => {
      setMessages(prev => prev.map(m => m.id === msg.id ? { ...m, status: 'replied', replied_by: user?.full_name || 'Admin' } : m));
      if (selectedMessage?.id === msg.id) {
        setSelectedMessage(prev => prev ? { ...prev, status: 'replied', replied_by: user?.full_name || 'Admin' } : null);
      }
    });
  };

  const handleDelete = (msg: ContactMessage, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    Modal.confirm({
      title: 'Delete Message',
      content: `Are you sure you want to delete the message from "${msg.name}"? This cannot be undone.`,
      okText: 'Delete',
      okType: 'danger',
      cancelText: 'Cancel',
      onOk: async () => {
        try {
          const { error } = await supabase.from('contact_messages').delete().eq('id', msg.id);
          if (error) throw error;
          setMessages(prev => prev.filter(m => m.id !== msg.id));
          if (selectedMessage?.id === msg.id) {
            setShowDetailModal(false);
            setSelectedMessage(null);
          }
          message.success('Message deleted');
        } catch {
          message.error('Failed to delete message');
        }
      },
    });
  };

  const columns: ColumnsType<ContactMessage> = [
    {
      title: 'From',
      key: 'from',
      width: 200,
      render: (_, record) => (
        <div>
          <Text strong style={{ display: 'block', fontSize: 13 }}>
            {record.status === 'unread' && <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: '#EF4444', marginRight: 8 }} />}
            {record.name}
          </Text>
          <Text type="secondary" style={{ fontSize: 12 }}>{record.email}</Text>
        </div>
      ),
    },
    {
      title: 'Subject / Message',
      key: 'content',
      render: (_, record) => (
        <div style={{ maxWidth: 400 }}>
          {record.subject && <Text strong style={{ display: 'block', fontSize: 13 }}>{record.subject}</Text>}
          <Text type="secondary" style={{ fontSize: 12 }} ellipsis>{record.message}</Text>
        </div>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status: string, record) => (
        <div>
          <Tag color={statusConfig[status]?.color || 'default'}>
            {statusConfig[status]?.label || status}
          </Tag>
          {record.replied_by && (
            <Text type="secondary" style={{ fontSize: 11, display: 'block', marginTop: 2 }}>
              by {record.replied_by}
            </Text>
          )}
        </div>
      ),
      filters: [
        { text: 'Unread', value: 'unread' },
        { text: 'Read', value: 'read' },
        { text: 'Replied', value: 'replied' },
        { text: 'Archived', value: 'archived' },
      ],
      onFilter: (value, record) => record.status === value,
    },
    {
      title: 'Received',
      dataIndex: 'created_at',
      key: 'created_at',
      width: 140,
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
      width: 100,
      render: (_, record) => (
        <Space size={4} onClick={e => e.stopPropagation()}>
          <Button type="text" size="small" icon={<EyeOutlined />} onClick={() => openMessage(record)} />
          <Button type="text" size="small" icon={<SendOutlined />} onClick={() => handleReply(record)} />
          <Button type="text" size="small" danger icon={<DeleteOutlined />} onClick={(e) => handleDelete(record, e)} />
        </Space>
      ),
    },
  ];

  return (
    <AdminLayout>
      <TopBar title="Messages" subtitle={`${stats.unread} unread of ${stats.total} messages`} />

      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Stats */}
        <Row gutter={[16, 16]}>
          <Col xs={12} md={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic
                title={<Text type="secondary" style={{ fontSize: 13 }}>Total Messages</Text>}
                value={stats.total}
                prefix={<MessageOutlined style={{ color: '#3B82F6' }} />}
              />
            </Card>
          </Col>
          <Col xs={12} md={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic
                title={<Text type="secondary" style={{ fontSize: 13 }}>Unread</Text>}
                value={stats.unread}
                prefix={<ExclamationCircleFilled style={{ color: '#EF4444' }} />}
                valueStyle={{ color: stats.unread > 0 ? '#EF4444' : undefined }}
              />
            </Card>
          </Col>
          <Col xs={12} md={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic
                title={<Text type="secondary" style={{ fontSize: 13 }}>Replied</Text>}
                value={stats.replied}
                prefix={<CheckCircleFilled style={{ color: '#1F7A63' }} />}
                valueStyle={{ color: '#1F7A63' }}
              />
            </Card>
          </Col>
          <Col xs={12} md={6}>
            <Card style={{ borderRadius: 12 }}>
              <Statistic
                title={<Text type="secondary" style={{ fontSize: 13 }}>Archived</Text>}
                value={stats.archived}
                prefix={<InboxOutlined style={{ color: '#6B7280' }} />}
              />
            </Card>
          </Col>
        </Row>

        {/* Table */}
        <Card style={{ borderRadius: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap', gap: 12 }}>
            <Space wrap>
              <Input
                placeholder="Search messages..."
                prefix={<SearchOutlined style={{ color: '#9CA3AF' }} />}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ width: 280 }}
                allowClear
              />
              <Select value={statusFilter} onChange={setStatusFilter} style={{ width: 150 }}>
                <Select.Option value="all">All Statuses</Select.Option>
                <Select.Option value="unread">Unread</Select.Option>
                <Select.Option value="read">Read</Select.Option>
                <Select.Option value="replied">Replied</Select.Option>
                <Select.Option value="archived">Archived</Select.Option>
              </Select>
            </Space>
            <Button icon={<ReloadOutlined />} onClick={loadMessages}>Refresh</Button>
          </div>

          <Table
            columns={columns}
            dataSource={filteredMessages}
            rowKey="id"
            loading={isLoading}
            pagination={{
              pageSize: 20,
              showSizeChanger: true,
              pageSizeOptions: ['10', '20', '50'],
              showTotal: (total) => `${total} messages`,
            }}
            size="middle"
            onRow={(record) => ({
              onClick: () => openMessage(record),
              style: {
                cursor: 'pointer',
                background: record.status === 'unread' ? '#FEF2F2' : undefined,
              },
            })}
            locale={{ emptyText: 'No messages yet' }}
          />
        </Card>
      </div>

      {/* Message Detail Modal */}
      <Modal
        title={null}
        open={showDetailModal}
        onCancel={() => setShowDetailModal(false)}
        width={640}
        footer={null}
        destroyOnClose
      >
        {selectedMessage && (
          <div>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <div>
                <Text strong style={{ fontSize: 18, display: 'block' }}>{selectedMessage.name}</Text>
                <Text type="secondary" style={{ fontSize: 13 }}>
                  {format(new Date(selectedMessage.created_at), 'EEEE, MMMM d, yyyy h:mm a')}
                </Text>
              </div>
              <Tag color={statusConfig[selectedMessage.status]?.color || 'default'} style={{ fontSize: 13, padding: '4px 12px' }}>
                {statusConfig[selectedMessage.status]?.label || selectedMessage.status}
              </Tag>
            </div>

            {/* Contact Info */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
              <Button
                size="small"
                icon={<MailOutlined />}
                onClick={() => window.open(`mailto:${selectedMessage.email}`)}
              >
                {selectedMessage.email}
              </Button>
              {selectedMessage.phone && (
                <Button
                  size="small"
                  icon={<PhoneOutlined />}
                  onClick={() => window.open(`tel:${selectedMessage.phone}`)}
                >
                  {selectedMessage.phone}
                </Button>
              )}
              <Button
                size="small"
                icon={<CopyOutlined />}
                onClick={() => { navigator.clipboard.writeText(selectedMessage.email); message.success('Email copied'); }}
              />
            </div>

            {/* Subject */}
            {selectedMessage.subject && (
              <div style={{ marginBottom: 12 }}>
                <Text type="secondary" style={{ fontSize: 12, display: 'block' }}>Subject</Text>
                <Text strong style={{ fontSize: 15 }}>{selectedMessage.subject}</Text>
              </div>
            )}

            {/* Message */}
            <div style={{ background: '#F9FAFB', padding: 16, borderRadius: 10, marginBottom: 16, border: '1px solid #E5E7EB' }}>
              <Text style={{ whiteSpace: 'pre-wrap', fontSize: 14, lineHeight: '1.7' }}>{selectedMessage.message}</Text>
            </div>

            <Divider style={{ margin: '16px 0' }} />

            {/* Status + Notes */}
            <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
              <div style={{ flex: 1 }}>
                <Text type="secondary" style={{ fontSize: 12, display: 'block', marginBottom: 4 }}>Status</Text>
                <Select
                  value={selectedMessage.status}
                  onChange={(val) => {
                    setSelectedMessage(prev => prev ? { ...prev, status: val } : null);
                    updateStatus(selectedMessage.id, val);
                  }}
                  style={{ width: '100%' }}
                >
                  <Select.Option value="unread">Unread</Select.Option>
                  <Select.Option value="read">Read</Select.Option>
                  <Select.Option value="replied">Replied</Select.Option>
                  <Select.Option value="archived">Archived</Select.Option>
                </Select>
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <Text type="secondary" style={{ fontSize: 12, display: 'block', marginBottom: 4 }}>Admin Notes</Text>
              <Input.TextArea
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                placeholder="Add internal notes..."
                rows={3}
              />
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <Button
                type="primary"
                icon={<SendOutlined />}
                onClick={() => handleReply(selectedMessage)}
                style={{ background: '#1F7A63', borderColor: '#1F7A63' }}
              >
                Reply
              </Button>
              <Button onClick={handleSaveNotes} loading={isSaving}>Save Notes</Button>
              {selectedMessage.phone && (
                <Button icon={<PhoneOutlined />} onClick={() => window.open(`tel:${selectedMessage.phone}`)}>Call</Button>
              )}
              <Button danger icon={<DeleteOutlined />} onClick={() => handleDelete(selectedMessage)}>Delete</Button>
            </div>

            {selectedMessage.replied_by && (
              <div style={{ marginTop: 12, padding: '8px 12px', background: '#F0FDF4', borderRadius: 8 }}>
                <Text type="secondary" style={{ fontSize: 12 }}>
                  Replied by <Text strong style={{ fontSize: 12 }}>{selectedMessage.replied_by}</Text>
                  {selectedMessage.reply_sent_at && ` on ${format(new Date(selectedMessage.reply_sent_at), 'MMM d, yyyy h:mm a')}`}
                </Text>
              </div>
            )}
          </div>
        )}
      </Modal>
    </AdminLayout>
  );
}
