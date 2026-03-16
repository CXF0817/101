import { useState, useEffect } from 'react'
import { Card, Button, Table, Modal, Form, Input, Select, message, Spin } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'
import axios from 'axios'

const { Option } = Select

const PersonnelManagement = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingRecord, setEditingRecord] = useState(null)
  const [form] = Form.useForm()
  
  // 模拟数据
  const [data, setData] = useState([
    { id: 1, name: '张三', age: 28, position: '经理', department: '销售部', salary: 8000 },
    { id: 2, name: '李四', age: 32, position: '主管', department: '技术部', salary: 6000 },
    { id: 3, name: '王五', age: 25, position: '员工', department: '财务部', salary: 4000 },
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
      content: '确定要删除该员工吗？',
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
    { title: '姓名', dataIndex: 'name', key: 'name' },
    { title: '年龄', dataIndex: 'age', key: 'age' },
    { title: '职位', dataIndex: 'position', key: 'position' },
    { title: '部门', dataIndex: 'department', key: 'department' },
    { title: '薪资', dataIndex: 'salary', key: 'salary' },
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

  return (
    <div>
      <Card
        title="人员管理"
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
            添加员工
          </Button>
        }
      >
        <Spin spinning={loading}>
          <Table columns={columns} dataSource={data} rowKey="id" />
        </Spin>
      </Card>

      <Modal
        title={editingRecord ? '编辑员工' : '添加员工'}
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
            name="name"
            label="姓名"
            rules={[{ required: true, message: '请输入姓名' }]}
          >
            <Input placeholder="请输入姓名" />
          </Form.Item>
          <Form.Item
            name="age"
            label="年龄"
            rules={[{ required: true, message: '请输入年龄' }]}
          >
            <Input type="number" placeholder="请输入年龄" />
          </Form.Item>
          <Form.Item
            name="position"
            label="职位"
            rules={[{ required: true, message: '请选择职位' }]}
          >
            <Select placeholder="请选择职位">
              <Option value="经理">经理</Option>
              <Option value="主管">主管</Option>
              <Option value="员工">员工</Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="department"
            label="部门"
            rules={[{ required: true, message: '请选择部门' }]}
          >
            <Select placeholder="请选择部门">
              <Option value="销售部">销售部</Option>
              <Option value="技术部">技术部</Option>
              <Option value="财务部">财务部</Option>
              <Option value="仓储部">仓储部</Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="salary"
            label="薪资"
            rules={[{ required: true, message: '请输入薪资' }]}
          >
            <Input type="number" placeholder="请输入薪资" />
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

export default PersonnelManagement