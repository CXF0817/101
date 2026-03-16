import { useState, useEffect } from 'react'
import { Card, Button, Table, Modal, Form, Input, Select, DatePicker, message, Spin } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'
import axios from 'axios'

const { Option } = Select
const { RangePicker } = DatePicker

const FinancialManagement = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingRecord, setEditingRecord] = useState(null)
  const [form] = Form.useForm()
  
  // 模拟数据
  const [data, setData] = useState([
    { id: 1, type: '收入', amount: 10000, category: '销售', date: '2024-01-01', description: '产品销售' },
    { id: 2, type: '支出', amount: 5000, category: '采购', date: '2024-01-02', description: '原材料采购' },
    { id: 3, type: '收入', amount: 8000, category: '服务', date: '2024-01-03', description: '技术服务' },
  ])
  const [loading, setLoading] = useState(false)

  const handleAdd = () => {
    setEditingRecord(null)
    form.resetFields()
    setIsModalOpen(true)
  }

  const handleEdit = (record) => {
    setEditingRecord(record)
    form.setFieldsValue(record)
    setIsModalOpen(true)
  }

  const handleDelete = (id) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除该财务记录吗？',
      onOk: () => {
        setData(data.filter(item => item.id !== id))
        message.success('删除成功')
      },
    })
  }

  const handleSubmit = (values) => {
    if (editingRecord) {
      // 编辑操作
      setData(data.map(item => item.id === editingRecord.id ? { ...values, id: editingRecord.id } : item))
      message.success('编辑成功')
    } else {
      // 添加操作
      const newRecord = {
        ...values,
        id: Math.max(...data.map(item => item.id)) + 1
      }
      setData([...data, newRecord])
      message.success('添加成功')
    }
    setIsModalOpen(false)
  }

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    { title: '类型', dataIndex: 'type', key: 'type' },
    { title: '金额', dataIndex: 'amount', key: 'amount' },
    { title: '分类', dataIndex: 'category', key: 'category' },
    { title: '日期', dataIndex: 'date', key: 'date' },
    { title: '描述', dataIndex: 'description', key: 'description' },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <div>
          <Button
            type="primary"
            icon={<EditOutlined />}
            size="small"
            onClick={() => handleEdit(record)}
          >
            编辑
          </Button>
          <Button
            danger
            icon={<DeleteOutlined />}
            size="small"
            onClick={() => handleDelete(record.id)}
          >
            删除
          </Button>
        </div>
      ),
    },
  ]

  // 计算总收入和总支出
  const totalIncome = data.filter(item => item.type === '收入').reduce((sum, item) => sum + item.amount, 0)
  const totalExpense = data.filter(item => item.type === '支出').reduce((sum, item) => sum + item.amount, 0)
  const netProfit = totalIncome - totalExpense

  return (
    <div>
      <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
        <Card style={{ flex: 1 }}>
          <h3>总收入</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#52c41a' }}>¥{totalIncome}</p>
        </Card>
        <Card style={{ flex: 1 }}>
          <h3>总支出</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#ff4d4f' }}>¥{totalExpense}</p>
        </Card>
        <Card style={{ flex: 1 }}>
          <h3>净利润</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: netProfit >= 0 ? '#52c41a' : '#ff4d4f' }}>¥{netProfit}</p>
        </Card>
      </div>

      <Card
        title="财务记录"
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
            添加记录
          </Button>
        }
      >
        <Spin spinning={loading}>
          <Table columns={columns} dataSource={data} rowKey="id" />
        </Spin>
      </Card>

      <Modal
        title={editingRecord ? '编辑财务记录' : '添加财务记录'}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
        >
          <Form.Item
            name="type"
            label="类型"
            rules={[{ required: true, message: '请选择类型' }]}
          >
            <Select placeholder="请选择类型">
              <Option value="收入">收入</Option>
              <Option value="支出">支出</Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="amount"
            label="金额"
            rules={[{ required: true, message: '请输入金额' }]}
          >
            <Input type="number" placeholder="请输入金额" />
          </Form.Item>
          <Form.Item
            name="category"
            label="分类"
            rules={[{ required: true, message: '请选择分类' }]}
          >
            <Select placeholder="请选择分类">
              <Option value="销售">销售</Option>
              <Option value="采购">采购</Option>
              <Option value="服务">服务</Option>
              <Option value="薪资">薪资</Option>
              <Option value="其他">其他</Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="date"
            label="日期"
            rules={[{ required: true, message: '请选择日期' }]}
          >
            <Input type="date" />
          </Form.Item>
          <Form.Item
            name="description"
            label="描述"
            rules={[{ required: true, message: '请输入描述' }]}
          >
            <Input.TextArea placeholder="请输入描述" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit">
              {editingRecord ? '保存修改' : '添加'}
            </Button>
            <Button onClick={() => setIsModalOpen(false)}>
              取消
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

export default FinancialManagement