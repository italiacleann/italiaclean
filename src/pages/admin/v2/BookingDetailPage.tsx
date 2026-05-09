import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AdminLayout, { TopBar } from '@/components/admin/AdminLayout';
import { supabase } from '@/lib/supabase';
import {
  Card, Button, Tag, Select, Input, InputNumber, Descriptions, Row, Col, Space,
  Typography, Divider, Skeleton, message, Modal, Form, DatePicker, Timeline,
} from 'antd';
import {
  ArrowLeftOutlined, PhoneOutlined, MailOutlined, EnvironmentOutlined,
  CalendarOutlined, ClockCircleOutlined, ThunderboltOutlined, UserOutlined,
  HomeOutlined, DollarOutlined, FileTextOutlined, SaveOutlined, MessageOutlined,
  GiftOutlined, CopyOutlined, ExportOutlined, StarOutlined, EditOutlined,
  SendOutlined, TeamOutlined, DeleteOutlined, HistoryOutlined,
} from '@ant-design/icons';
import { toast } from 'sonner';
import { format, parseISO } from 'date-fns';
import dayjs from 'dayjs';
import { BOOKING_STATUS_CONFIG, type BookingStatus } from '@/lib/adminTypes';
import { extraServices } from '@/lib/pricing-data';

const { Text, Title } = Typography;
const { TextArea } = Input;

const statusTagColor: Record<string, string> = {
  pending: 'orange', confirmed: 'blue', assigned: 'purple', on_the_way: 'geekblue',
  in_progress: 'cyan', quality_check: 'lime', completed: 'green', cancelled: 'red', rescheduled: 'volcano',
};

interface InstantBooking {
  id: string;
  created_at: string;
  status: BookingStatus;
  service_type: string;
  service_name: string;
  service_size: number;
  bathrooms: number;
  property_type: string;
  furnished: string | null;
  selected_extras: Record<string, number>;
  original_price: number;
  discount_amount: number;
  final_price: number;
  promo_code: string | null;
  promo_discount: number;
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
  comments: string | null;
  admin_notes: string | null;
  commercial_property_type: string | null;
  number_of_rooms: number | null;
  approximate_area: string | null;
  building_type: string | null;
}

interface EditHistoryEntry {
  id: string;
  field_name: string;
  old_value: string | null;
  new_value: string | null;
  edited_by: string;
  created_at: string;
}

// Human-readable field labels
const FIELD_LABELS: Record<string, string> = {
  first_name: 'First Name', last_name: 'Last Name', email: 'Email', phone: 'Phone',
  address: 'Address', suburb: 'Suburb', postcode: 'Postcode',
  service_type: 'Service Type', service_name: 'Service Name', service_size: 'Bedrooms',
  bathrooms: 'Bathrooms', property_type: 'Property Type', furnished: 'Furnished',
  original_price: 'Subtotal', discount_amount: 'Discount', final_price: 'Final Price',
  promo_code: 'Promo Code', promo_discount: 'Promo Discount',
  preferred_date: 'Preferred Date', preferred_time: 'Preferred Time',
  same_day_booking: 'Same Day Booking', comments: 'Customer Comments',
  status: 'Status', commercial_property_type: 'Commercial Property Type',
  number_of_rooms: 'Number of Rooms', approximate_area: 'Approximate Area',
  building_type: 'Building Type',
};

export default function BookingDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [booking, setBooking] = useState<InstantBooking | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [internalNotes, setInternalNotes] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [cleanerName, setCleanerName] = useState('');
  const [cleanerEmail, setCleanerEmail] = useState('');
  const [cleanerPhone, setCleanerPhone] = useState('');
  const [isSendingAssignment, setIsSendingAssignment] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [isEditSaving, setIsEditSaving] = useState(false);
  const [editHistory, setEditHistory] = useState<EditHistoryEntry[]>([]);
  const [editForm] = Form.useForm();

  useEffect(() => { if (id) loadBooking(id); }, [id]);

  const loadBooking = async (bookingId: string) => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase.from('instant_bookings').select('*').eq('id', bookingId).single();
      if (error) throw error;
      setBooking(data);
      setInternalNotes(data.admin_notes || '');
      setCleanerName(data.cleaner_name || '');
      setCleanerEmail(data.cleaner_email || '');
      setCleanerPhone(data.cleaner_phone || '');
    } catch {
      toast.error('Failed to load booking details');
      navigate('/admin/instant-bookings');
    } finally {
      setIsLoading(false);
    }
  };

  const loadEditHistory = useCallback(async () => {
    if (!id) return;
    const { data } = await supabase
      .from('booking_edit_history')
      .select('*')
      .eq('booking_id', id)
      .order('created_at', { ascending: false });
    setEditHistory(data || []);
  }, [id]);

  useEffect(() => { loadEditHistory(); }, [loadEditHistory]);

  const handleStatusChange = async (newStatus: string) => {
    if (!booking) return;
    const oldStatus = booking.status;
    try {
      const { error } = await supabase.from('instant_bookings').update({ status: newStatus }).eq('id', booking.id);
      if (error) throw error;

      // Log history
      await supabase.from('booking_edit_history').insert({
        booking_id: booking.id,
        field_name: 'status',
        old_value: oldStatus,
        new_value: newStatus,
        edited_by: 'admin',
      });

      setBooking(prev => prev ? { ...prev, status: newStatus as BookingStatus } : null);
      toast.success(`Status updated to ${BOOKING_STATUS_CONFIG[newStatus as BookingStatus]?.label}`);
      loadEditHistory();
    } catch {
      toast.error('Failed to update status');
    }
  };

  const handleSaveNotes = async () => {
    if (!booking) return;
    try {
      setIsSaving(true);
      const { error } = await supabase.from('instant_bookings').update({ admin_notes: internalNotes }).eq('id', booking.id);
      if (error) throw error;
      toast.success('Notes saved successfully');
    } catch {
      toast.error('Failed to save notes');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveAndSendCleanerAssignment = async () => {
    if (!booking || !cleanerName || !cleanerEmail) {
      toast.error('Please enter cleaner name and email.');
      return;
    }
    try {
      setIsSendingAssignment(true);
      const { error: updateError } = await supabase
        .from('instant_bookings')
        .update({
          cleaner_name: cleanerName,
          cleaner_email: cleanerEmail,
          cleaner_phone: cleanerPhone,
          assigned_to: cleanerName,
        })
        .eq('id', booking.id);
      if (updateError) throw updateError;

      const { error: fnError } = await supabase.functions.invoke('email-dispatch', {
        body: {
          type: 'cleaner_assignment',
          booking: { ...booking, cleaner_name: cleanerName, cleaner_email: cleanerEmail, cleaner_phone: cleanerPhone },
          cleanerName,
          cleanerEmail,
        },
      });
      if (fnError) throw fnError;

      toast.success(`Assignment saved & emails sent to ${cleanerName} and customer!`);
      loadBooking(booking.id);
    } catch (err) {
      console.error('Error assigning cleaner:', err);
      toast.error('Failed to assign cleaner. Please try again.');
    } finally {
      setIsSendingAssignment(false);
    }
  };

  const handleDeleteBooking = () => {
    if (!booking) return;
    Modal.confirm({
      title: 'Delete Booking',
      content: `Are you sure you want to permanently delete this booking for ${booking.first_name} ${booking.last_name}? This action cannot be undone.`,
      okText: 'Delete',
      okType: 'danger',
      cancelText: 'Cancel',
      onOk: async () => {
        try {
          const { error } = await supabase.from('instant_bookings').delete().eq('id', booking.id);
          if (error) throw error;
          toast.success('Booking deleted successfully');
          navigate('/admin/instant-bookings');
        } catch {
          toast.error('Failed to delete booking');
        }
      },
    });
  };

  const openEditModal = () => {
    if (!booking) return;
    editForm.setFieldsValue({
      first_name: booking.first_name,
      last_name: booking.last_name,
      email: booking.email,
      phone: booking.phone,
      address: booking.address,
      suburb: booking.suburb,
      postcode: booking.postcode,
      service_type: booking.service_type,
      service_name: booking.service_name,
      service_size: booking.service_size,
      bathrooms: booking.bathrooms,
      property_type: booking.property_type,
      furnished: booking.furnished,
      original_price: booking.original_price,
      discount_amount: booking.discount_amount,
      final_price: booking.final_price,
      promo_code: booking.promo_code,
      promo_discount: booking.promo_discount,
      preferred_date: booking.preferred_date ? dayjs(booking.preferred_date) : null,
      preferred_time: booking.preferred_time,
      comments: booking.comments,
      commercial_property_type: booking.commercial_property_type,
      number_of_rooms: booking.number_of_rooms,
      approximate_area: booking.approximate_area,
      building_type: booking.building_type,
    });
    setShowEditModal(true);
  };

  const handleEditSave = async (values: any) => {
    if (!booking) return;
    try {
      setIsEditSaving(true);

      // Prepare the update payload and track changes
      const updatePayload: Record<string, any> = {};
      const historyEntries: { field_name: string; old_value: string | null; new_value: string | null }[] = [];

      const fieldsToCompare: { key: string; transform?: (v: any) => any }[] = [
        { key: 'first_name' }, { key: 'last_name' }, { key: 'email' }, { key: 'phone' },
        { key: 'address' }, { key: 'suburb' }, { key: 'postcode' },
        { key: 'service_type' }, { key: 'service_name' },
        { key: 'service_size', transform: Number }, { key: 'bathrooms', transform: Number },
        { key: 'property_type' }, { key: 'furnished' },
        { key: 'original_price', transform: Number }, { key: 'discount_amount', transform: Number },
        { key: 'final_price', transform: Number },
        { key: 'promo_code' }, { key: 'promo_discount', transform: Number },
        { key: 'preferred_time' }, { key: 'comments' },
        { key: 'commercial_property_type' }, { key: 'number_of_rooms', transform: Number },
        { key: 'approximate_area' }, { key: 'building_type' },
      ];

      for (const field of fieldsToCompare) {
        let newVal = values[field.key];
        if (field.transform && newVal != null) newVal = field.transform(newVal);
        const oldVal = (booking as any)[field.key];

        // Normalize for comparison
        const oldStr = oldVal == null ? '' : String(oldVal);
        const newStr = newVal == null ? '' : String(newVal);

        if (oldStr !== newStr) {
          updatePayload[field.key] = newVal == null || newVal === '' ? null : newVal;
          historyEntries.push({
            field_name: field.key,
            old_value: oldVal == null ? null : String(oldVal),
            new_value: newVal == null || newVal === '' ? null : String(newVal),
          });
        }
      }

      // Handle date separately (dayjs object)
      const newDate = values.preferred_date ? values.preferred_date.format('YYYY-MM-DD') : null;
      const oldDate = booking.preferred_date || null;
      if (newDate !== oldDate) {
        updatePayload.preferred_date = newDate;
        historyEntries.push({
          field_name: 'preferred_date',
          old_value: oldDate,
          new_value: newDate,
        });
      }

      if (Object.keys(updatePayload).length === 0) {
        message.info('No changes detected');
        setShowEditModal(false);
        return;
      }

      // Update booking
      const { error } = await supabase
        .from('instant_bookings')
        .update(updatePayload)
        .eq('id', booking.id);
      if (error) throw error;

      // Insert all history entries
      if (historyEntries.length > 0) {
        const rows = historyEntries.map(e => ({
          booking_id: booking.id,
          edited_by: 'admin',
          ...e,
        }));
        await supabase.from('booking_edit_history').insert(rows);
      }

      toast.success(`Booking updated — ${historyEntries.length} field${historyEntries.length > 1 ? 's' : ''} changed`);
      setShowEditModal(false);
      loadBooking(booking.id);
      loadEditHistory();
    } catch {
      toast.error('Failed to update booking');
    } finally {
      setIsEditSaving(false);
    }
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    message.success(`${label} copied`);
  };

  const getExtraServiceName = (extraId: string): string => extraServices.find(e => e.id === extraId)?.name || extraId;

  const isCommercial = booking?.service_type === 'commercial';
  const selectedExtrasCount = Object.values(booking?.selected_extras || {}).reduce((sum, qty) => sum + qty, 0);

  if (isLoading) {
    return (
      <AdminLayout>
        <TopBar title="Booking Details" />
        <div style={{ padding: 24 }}><Skeleton active paragraph={{ rows: 12 }} /></div>
      </AdminLayout>
    );
  }

  if (!booking) return null;

  return (
    <AdminLayout>
      <TopBar title="Booking Details" subtitle={`#${booking.id.slice(0, 8).toUpperCase()}`} />

      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <Space size={16}>
            <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/admin/instant-bookings')} />
            <div>
              <Title level={4} style={{ margin: 0 }}>{booking.first_name} {booking.last_name}</Title>
              <Text type="secondary">{booking.service_name}</Text>
            </div>
          </Space>
          <Space wrap>
            <Select value={booking.status} onChange={handleStatusChange} style={{ width: 180 }}>
              {Object.entries(BOOKING_STATUS_CONFIG).map(([key, config]) => (
                <Select.Option key={key} value={key}>{config.label}</Select.Option>
              ))}
            </Select>
            <Tag color={statusTagColor[booking.status] || 'default'} style={{ fontSize: 13, padding: '4px 12px' }}>
              {BOOKING_STATUS_CONFIG[booking.status]?.label || booking.status}
            </Tag>
            <Button icon={<EditOutlined />} type="primary" onClick={openEditModal} style={{ background: '#3B82F6', borderColor: '#3B82F6' }}>
              Edit Booking
            </Button>
            <Button danger icon={<DeleteOutlined />} onClick={handleDeleteBooking}>Delete</Button>
          </Space>
        </div>

        <Row gutter={[20, 20]}>
          {/* Main Content */}
          <Col xs={24} lg={16}>
            <Space direction="vertical" size={20} style={{ width: '100%' }}>
              {/* Service Details */}
              <Card title={<Space><StarOutlined style={{ color: '#1F7A63' }} /> Service Details</Space>} style={{ borderRadius: 12 }}>
                <Row gutter={[12, 12]}>
                  <Col xs={12} md={6}>
                    <div style={{ padding: 14, background: '#F0FDF4', borderRadius: 10, textAlign: 'center' }}>
                      <Text type="secondary" style={{ fontSize: 12, display: 'block' }}>Service Type</Text>
                      <Text strong style={{ color: '#1F7A63' }}>{booking.service_name}</Text>
                    </div>
                  </Col>
                  {isCommercial ? (
                    <>
                      <Col xs={12} md={6}>
                        <div style={{ padding: 14, background: '#F0FAF6', borderRadius: 10, textAlign: 'center' }}>
                          <Text type="secondary" style={{ fontSize: 12, display: 'block' }}>Property Type</Text>
                          <Text strong style={{ color: '#2563EB', textTransform: 'capitalize' }}>{booking.commercial_property_type || '-'}</Text>
                        </div>
                      </Col>
                      <Col xs={12} md={6}>
                        <div style={{ padding: 14, background: '#F5F3FF', borderRadius: 10, textAlign: 'center' }}>
                          <Text type="secondary" style={{ fontSize: 12, display: 'block' }}>Rooms</Text>
                          <Text strong style={{ color: '#7C3AED' }}>{booking.number_of_rooms || '-'}</Text>
                        </div>
                      </Col>
                      <Col xs={12} md={6}>
                        <div style={{ padding: 14, background: '#FFFBEB', borderRadius: 10, textAlign: 'center' }}>
                          <Text type="secondary" style={{ fontSize: 12, display: 'block' }}>Area / Building</Text>
                          <Text strong style={{ color: '#E6A820' }}>{booking.approximate_area || '-'} sqm / {booking.building_type || '-'}</Text>
                        </div>
                      </Col>
                    </>
                  ) : (
                    <>
                      <Col xs={12} md={6}>
                        <div style={{ padding: 14, background: '#F0FAF6', borderRadius: 10, textAlign: 'center' }}>
                          <Text type="secondary" style={{ fontSize: 12, display: 'block' }}>Bedrooms</Text>
                          <Text strong style={{ color: '#2563EB' }}>{booking.service_size}</Text>
                        </div>
                      </Col>
                      <Col xs={12} md={6}>
                        <div style={{ padding: 14, background: '#F5F3FF', borderRadius: 10, textAlign: 'center' }}>
                          <Text type="secondary" style={{ fontSize: 12, display: 'block' }}>Bathrooms</Text>
                          <Text strong style={{ color: '#7C3AED' }}>{booking.bathrooms}</Text>
                        </div>
                      </Col>
                      <Col xs={12} md={6}>
                        <div style={{ padding: 14, background: '#FFFBEB', borderRadius: 10, textAlign: 'center' }}>
                          <Text type="secondary" style={{ fontSize: 12, display: 'block' }}>Property Type</Text>
                          <Text strong style={{ color: '#E6A820', textTransform: 'capitalize' }}>{booking.property_type}</Text>
                        </div>
                      </Col>
                    </>
                  )}
                </Row>
                {booking.furnished && (
                  <div style={{ marginTop: 12 }}>
                    <Space><HomeOutlined /> <Text style={{ textTransform: 'capitalize' }}>{booking.furnished}</Text></Space>
                  </div>
                )}
              </Card>

              {/* Extras */}
              {selectedExtrasCount > 0 && (
                <Card title={<Space><GiftOutlined style={{ color: '#3B82F6' }} /> Selected Extras ({selectedExtrasCount})</Space>} style={{ borderRadius: 12 }}>
                  <Row gutter={[10, 10]}>
                    {Object.entries(booking.selected_extras || {}).map(([extraId, qty]) => qty > 0 && (
                      <Col xs={24} md={12} key={extraId}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', background: '#F9FAFB', borderRadius: 8 }}>
                          <Text strong style={{ fontSize: 13 }}>{getExtraServiceName(extraId)}</Text>
                          <Tag>x{qty}</Tag>
                        </div>
                      </Col>
                    ))}
                  </Row>
                </Card>
              )}

              {/* Pricing */}
              <Card title={<Space><DollarOutlined style={{ color: '#1F7A63' }} /> Pricing Breakdown</Space>} style={{ borderRadius: 12 }}>
                <Descriptions column={1} size="middle">
                  <Descriptions.Item label="Subtotal">${booking.original_price?.toFixed(2)}</Descriptions.Item>
                  {booking.promo_code && (
                    <Descriptions.Item label={<Text style={{ color: '#1F7A63' }}>Promo Code</Text>}>
                      <Space>
                        <Tag color="green" style={{ fontFamily: 'monospace' }}>{booking.promo_code}</Tag>
                        <Text style={{ color: '#1F7A63' }}>-${booking.promo_discount?.toFixed(2)}</Text>
                      </Space>
                    </Descriptions.Item>
                  )}
                  {!booking.promo_code && booking.discount_amount > 0 && (
                    <Descriptions.Item label={<Text style={{ color: '#1F7A63' }}>Discount</Text>}>
                      <Text style={{ color: '#1F7A63' }}>-${booking.discount_amount?.toFixed(2)}</Text>
                    </Descriptions.Item>
                  )}
                </Descriptions>
                <Divider style={{ margin: '12px 0' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <Text strong style={{ fontSize: 16 }}>Total</Text>
                  <Text strong style={{ fontSize: 28, color: '#1F7A63' }}>${booking.final_price?.toFixed(2)}</Text>
                </div>
                {!booking.promo_code && (
                  <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid #F3F4F6' }}>
                    <Button
                      icon={<GiftOutlined />}
                      onClick={async () => {
                        try {
                          const newPrice = booking.final_price - 40;
                          const { error } = await supabase
                            .from('instant_bookings')
                            .update({
                              promo_code: 'ADMIN-APPLIED',
                              promo_discount: 40,
                              discount_amount: (booking.discount_amount || 0) + 40,
                              final_price: Math.max(0, newPrice),
                            })
                            .eq('id', booking.id);
                          if (error) throw error;

                          // Log history
                          await supabase.from('booking_edit_history').insert([
                            { booking_id: booking.id, field_name: 'promo_code', old_value: null, new_value: 'ADMIN-APPLIED', edited_by: 'admin' },
                            { booking_id: booking.id, field_name: 'final_price', old_value: String(booking.final_price), new_value: String(Math.max(0, newPrice)), edited_by: 'admin' },
                          ]);

                          setBooking(prev => prev ? {
                            ...prev,
                            promo_code: 'ADMIN-APPLIED',
                            promo_discount: 40,
                            discount_amount: (prev.discount_amount || 0) + 40,
                            final_price: Math.max(0, newPrice),
                          } : null);
                          toast.success('$40 promo discount applied to booking');
                          loadEditHistory();
                        } catch {
                          toast.error('Failed to apply promo discount');
                        }
                      }}
                      style={{ color: '#166B54', borderColor: '#A7F3D0' }}
                    >
                      Apply $40 Promo Discount
                    </Button>
                  </div>
                )}
              </Card>

              {/* Comments */}
              {booking.comments && (
                <Card title={<Space><MessageOutlined style={{ color: '#8B5CF6' }} /> Customer Comments</Space>} style={{ borderRadius: 12 }}>
                  <Text type="secondary" style={{ whiteSpace: 'pre-wrap' }}>{booking.comments}</Text>
                </Card>
              )}

              {/* Internal Notes */}
              <Card title={<Space><EditOutlined style={{ color: '#FFC857' }} /> Internal Notes</Space>} extra={<Text type="secondary" style={{ fontSize: 12 }}>Private</Text>} style={{ borderRadius: 12 }}>
                <TextArea
                  placeholder="Add notes about this booking..."
                  value={internalNotes}
                  onChange={(e) => setInternalNotes(e.target.value)}
                  rows={4}
                  style={{ marginBottom: 12 }}
                />
                <Button type="primary" icon={<SaveOutlined />} onClick={handleSaveNotes} loading={isSaving}
                  style={{ background: '#1F7A63', borderColor: '#1F7A63' }}>
                  Save Notes
                </Button>
              </Card>

              {/* Edit History */}
              <Card
                title={<Space><HistoryOutlined style={{ color: '#6366F1' }} /> Edit History</Space>}
                extra={<Text type="secondary" style={{ fontSize: 12 }}>{editHistory.length} change{editHistory.length !== 1 ? 's' : ''}</Text>}
                style={{ borderRadius: 12 }}
              >
                {editHistory.length === 0 ? (
                  <Text type="secondary">No edits have been made to this booking yet.</Text>
                ) : (
                  <Timeline
                    items={editHistory.map(entry => ({
                      color: entry.field_name === 'status' ? 'blue' : entry.field_name === 'final_price' ? 'green' : 'gray',
                      children: (
                        <div key={entry.id}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                            <Tag color="purple" style={{ fontSize: 11, margin: 0 }}>
                              {FIELD_LABELS[entry.field_name] || entry.field_name}
                            </Tag>
                            <Text type="secondary" style={{ fontSize: 12 }}>
                              {format(new Date(entry.created_at), 'MMM d, yyyy h:mm a')}
                            </Text>
                          </div>
                          <div style={{ marginTop: 4, fontSize: 13 }}>
                            {entry.old_value ? (
                              <Text delete type="secondary" style={{ marginRight: 8 }}>
                                {formatHistoryValue(entry.field_name, entry.old_value)}
                              </Text>
                            ) : (
                              <Text type="secondary" style={{ marginRight: 8 }}>(empty)</Text>
                            )}
                            <Text strong>
                              {entry.new_value
                                ? formatHistoryValue(entry.field_name, entry.new_value)
                                : '(cleared)'}
                            </Text>
                          </div>
                        </div>
                      ),
                    }))}
                  />
                )}
              </Card>
            </Space>
          </Col>

          {/* Sidebar */}
          <Col xs={24} lg={8}>
            <Space direction="vertical" size={20} style={{ width: '100%' }}>
              {/* Contact */}
              <Card title={<Space><UserOutlined style={{ color: '#3B82F6' }} /> Contact</Space>} style={{ borderRadius: 12 }}>
                <Space direction="vertical" size={10} style={{ width: '100%' }}>
                  <InfoRow icon={<UserOutlined />} label="Name" value={`${booking.first_name} ${booking.last_name}`} />
                  <InfoRow icon={<PhoneOutlined />} label="Phone" value={booking.phone}
                    action={<Button type="text" size="small" icon={<PhoneOutlined />} onClick={() => window.open(`tel:${booking.phone}`)} />} />
                  <InfoRow icon={<MailOutlined />} label="Email" value={booking.email}
                    action={<Button type="text" size="small" icon={<MailOutlined />} onClick={() => window.open(`mailto:${booking.email}`)} />} />
                  <InfoRow icon={<EnvironmentOutlined />} label="Address" value={`${booking.address}, ${booking.suburb} ${booking.postcode}`}
                    action={<Button type="text" size="small" icon={<ExportOutlined />} onClick={() => window.open(`https://maps.google.com/?q=${encodeURIComponent(`${booking.address}, ${booking.suburb} ${booking.postcode}`)}`)} />} />
                </Space>
              </Card>

              {/* Schedule */}
              <Card title={<Space><CalendarOutlined style={{ color: '#8B5CF6' }} /> Schedule</Space>} style={{ borderRadius: 12 }}>
                <Space direction="vertical" size={10} style={{ width: '100%' }}>
                  <InfoRow icon={<CalendarOutlined />} label="Date" value={booking.preferred_date ? format(parseISO(booking.preferred_date), 'EEEE, MMMM d, yyyy') : '-'} />
                  <InfoRow icon={<ClockCircleOutlined />} label="Time" value={booking.preferred_time} />
                  {booking.same_day_booking && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', background: '#FFFBEB', borderRadius: 8, color: '#B45309' }}>
                      <ThunderboltOutlined /> <Text strong style={{ color: 'inherit', fontSize: 13 }}>Same Day Booking</Text>
                    </div>
                  )}
                </Space>
              </Card>

              {/* Quick Actions */}
              <Card title="Quick Actions" style={{ borderRadius: 12 }}>
                <Space direction="vertical" size={8} style={{ width: '100%' }}>
                  <Button block icon={<EditOutlined />} type="primary" onClick={openEditModal} style={{ background: '#3B82F6', borderColor: '#3B82F6' }}>Edit Booking</Button>
                  <Button block icon={<PhoneOutlined />} onClick={() => window.open(`tel:${booking.phone}`)}>Call Customer</Button>
                  <Button block icon={<MailOutlined />} onClick={() => window.open(`mailto:${booking.email}`)}>Send Email</Button>
                  <Button block icon={<CopyOutlined />} onClick={() => copyToClipboard(booking.phone, 'Phone')}>Copy Phone</Button>
                  <Button block icon={<CopyOutlined />} onClick={() => copyToClipboard(`${booking.address}, ${booking.suburb} ${booking.postcode}`, 'Address')}>Copy Address</Button>
                </Space>
              </Card>

              {/* Cleaner Assignment */}
              <Card
                title={<Space><TeamOutlined style={{ color: '#7C3AED' }} /> Assign Cleaner</Space>}
                style={{ borderRadius: 12, borderColor: '#DDD6FE' }}
                styles={{ header: { background: '#F5F3FF', borderBottom: '1px solid #DDD6FE' } }}
              >
                <Space direction="vertical" size={10} style={{ width: '100%' }}>
                  <div>
                    <Text type="secondary" style={{ fontSize: 12 }}>Cleaner Name *</Text>
                    <Input
                      value={cleanerName}
                      onChange={(e) => setCleanerName(e.target.value)}
                      placeholder="Full name"
                      prefix={<UserOutlined style={{ color: '#9CA3AF' }} />}
                    />
                  </div>
                  <div>
                    <Text type="secondary" style={{ fontSize: 12 }}>Cleaner Email *</Text>
                    <Input
                      type="email"
                      value={cleanerEmail}
                      onChange={(e) => setCleanerEmail(e.target.value)}
                      placeholder="cleaner@email.com"
                      prefix={<MailOutlined style={{ color: '#9CA3AF' }} />}
                    />
                  </div>
                  <div>
                    <Text type="secondary" style={{ fontSize: 12 }}>Cleaner Phone</Text>
                    <Input
                      value={cleanerPhone}
                      onChange={(e) => setCleanerPhone(e.target.value)}
                      placeholder="04XX XXX XXX"
                      prefix={<PhoneOutlined style={{ color: '#9CA3AF' }} />}
                    />
                  </div>
                  <Button
                    type="primary"
                    block
                    icon={<SendOutlined />}
                    onClick={handleSaveAndSendCleanerAssignment}
                    loading={isSendingAssignment}
                    disabled={!cleanerName || !cleanerEmail}
                    style={{ background: '#7C3AED', borderColor: '#7C3AED', marginTop: 4 }}
                  >
                    Save & Send Assignment Email
                  </Button>
                  {cleanerName && cleanerEmail && (
                    <Text type="secondary" style={{ fontSize: 11 }}>
                      Sends job details to the cleaner and notifies the customer.
                    </Text>
                  )}
                </Space>
              </Card>

              {/* Booking Meta */}
              <Card style={{ borderRadius: 12, background: '#F9FAFB' }} styles={{ body: { padding: 16 } }}>
                <Space direction="vertical" size={4} style={{ width: '100%' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Text type="secondary" style={{ fontSize: 13 }}>Booking ID</Text>
                    <Text code style={{ fontSize: 12 }}>{booking.id.slice(0, 8).toUpperCase()}</Text>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Text type="secondary" style={{ fontSize: 13 }}>Created</Text>
                    <Text style={{ fontSize: 13 }}>{format(new Date(booking.created_at), 'MMM d, yyyy HH:mm')}</Text>
                  </div>
                </Space>
              </Card>
            </Space>
          </Col>
        </Row>
      </div>

      {/* Edit Booking Modal */}
      <Modal
        title="Edit Booking"
        open={showEditModal}
        onCancel={() => setShowEditModal(false)}
        footer={null}
        width={720}
        destroyOnClose
      >
        <Form form={editForm} layout="vertical" onFinish={handleEditSave}>
          {/* Customer Details */}
          <Divider orientation="left" style={{ fontSize: 13, color: '#6B7280' }}>Customer Details</Divider>
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item label="First Name" name="first_name" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Last Name" name="last_name" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item label="Email" name="email" rules={[{ required: true, type: 'email' }]}>
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Phone" name="phone" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item label="Address" name="address" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item label="Suburb" name="suburb" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Postcode" name="postcode" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
            </Col>
          </Row>

          {/* Service Details */}
          <Divider orientation="left" style={{ fontSize: 13, color: '#6B7280' }}>Service Details</Divider>
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item label="Service Type" name="service_type">
                <Select>
                  <Select.Option value="residential">Residential</Select.Option>
                  <Select.Option value="end-of-lease">End of Lease</Select.Option>
                  <Select.Option value="deep-cleaning">Deep Cleaning</Select.Option>
                  <Select.Option value="commercial">Commercial</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Service Name" name="service_name">
                <Input />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={12}>
            <Col span={8}>
              <Form.Item label="Bedrooms" name="service_size">
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="Bathrooms" name="bathrooms">
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="Property Type" name="property_type">
                <Select>
                  <Select.Option value="house">House</Select.Option>
                  <Select.Option value="apartment">Apartment</Select.Option>
                  <Select.Option value="townhouse">Townhouse</Select.Option>
                  <Select.Option value="unit">Unit</Select.Option>
                  <Select.Option value="studio">Studio</Select.Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item label="Furnished" name="furnished">
                <Select allowClear>
                  <Select.Option value="furnished">Furnished</Select.Option>
                  <Select.Option value="unfurnished">Unfurnished</Select.Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          {/* Commercial Fields */}
          <Form.Item noStyle shouldUpdate={(prev, cur) => prev.service_type !== cur.service_type}>
            {({ getFieldValue }) =>
              getFieldValue('service_type') === 'commercial' && (
                <Row gutter={12}>
                  <Col span={8}>
                    <Form.Item label="Commercial Type" name="commercial_property_type">
                      <Select allowClear>
                        <Select.Option value="office">Office</Select.Option>
                        <Select.Option value="retail">Retail</Select.Option>
                        <Select.Option value="warehouse">Warehouse</Select.Option>
                        <Select.Option value="restaurant">Restaurant</Select.Option>
                        <Select.Option value="medical">Medical</Select.Option>
                        <Select.Option value="gym">Gym</Select.Option>
                        <Select.Option value="other">Other</Select.Option>
                      </Select>
                    </Form.Item>
                  </Col>
                  <Col span={8}>
                    <Form.Item label="Number of Rooms" name="number_of_rooms">
                      <InputNumber min={0} style={{ width: '100%' }} />
                    </Form.Item>
                  </Col>
                  <Col span={8}>
                    <Form.Item label="Approximate Area" name="approximate_area">
                      <Input placeholder="e.g. 200 sqm" />
                    </Form.Item>
                  </Col>
                </Row>
              )
            }
          </Form.Item>

          {/* Scheduling */}
          <Divider orientation="left" style={{ fontSize: 13, color: '#6B7280' }}>Scheduling</Divider>
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item label="Preferred Date" name="preferred_date">
                <DatePicker style={{ width: '100%' }} format="YYYY-MM-DD" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Preferred Time" name="preferred_time">
                <Select>
                  <Select.Option value="8:00 AM - 10:00 AM">8:00 AM - 10:00 AM</Select.Option>
                  <Select.Option value="10:00 AM - 12:00 PM">10:00 AM - 12:00 PM</Select.Option>
                  <Select.Option value="12:00 PM - 2:00 PM">12:00 PM - 2:00 PM</Select.Option>
                  <Select.Option value="2:00 PM - 4:00 PM">2:00 PM - 4:00 PM</Select.Option>
                  <Select.Option value="4:00 PM - 6:00 PM">4:00 PM - 6:00 PM</Select.Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          {/* Pricing */}
          <Divider orientation="left" style={{ fontSize: 13, color: '#6B7280' }}>Pricing</Divider>
          <Row gutter={12}>
            <Col span={8}>
              <Form.Item label="Subtotal ($)" name="original_price">
                <InputNumber min={0} precision={2} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="Discount ($)" name="discount_amount">
                <InputNumber min={0} precision={2} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="Final Price ($)" name="final_price" rules={[{ required: true }]}>
                <InputNumber min={0} precision={2} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item label="Promo Code" name="promo_code">
                <Input allowClear />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Promo Discount ($)" name="promo_discount">
                <InputNumber min={0} precision={2} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>

          {/* Comments */}
          <Divider orientation="left" style={{ fontSize: 13, color: '#6B7280' }}>Other</Divider>
          <Form.Item label="Customer Comments" name="comments">
            <TextArea rows={3} />
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, marginTop: 16 }}>
            <Space style={{ width: '100%', justifyContent: 'flex-end' }}>
              <Button onClick={() => setShowEditModal(false)}>Cancel</Button>
              <Button type="primary" htmlType="submit" loading={isEditSaving} icon={<SaveOutlined />} style={{ background: '#1F7A63', borderColor: '#1F7A63' }}>
                Save Changes
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </AdminLayout>
  );
}

function InfoRow({ icon, label, value, action }: { icon: React.ReactNode; label: string; value: string; action?: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '8px 10px', background: '#F9FAFB', borderRadius: 8 }}>
      <div style={{ width: 32, height: 32, borderRadius: 8, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: '#9CA3AF' }}>
        {icon}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <Text type="secondary" style={{ fontSize: 11, display: 'block' }}>{label}</Text>
        <Text strong style={{ fontSize: 13, wordBreak: 'break-word' }}>{value}</Text>
      </div>
      {action}
    </div>
  );
}

function formatHistoryValue(field: string, value: string): string {
  // Format values for display in history
  if (['original_price', 'final_price', 'discount_amount', 'promo_discount'].includes(field)) {
    return `$${parseFloat(value).toFixed(2)}`;
  }
  if (field === 'status') {
    return BOOKING_STATUS_CONFIG[value as BookingStatus]?.label || value;
  }
  return value;
}
