import { useState, useEffect } from 'react'
import { Card, Button, Table, Modal, Form, Input, Select, message, Spin, Tabs } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined, InboxOutlined, OutboxOutlined, TeamOutlined } from '@ant-design/icons'
import axios from 'axios'

const { Option } = Select
const { TabPane } = Tabs

const WarehouseManagement = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isAreaModalOpen, setIsAreaModalOpen] = useState(false)
  const [isInOutModalOpen, setIsInOutModalOpen] = useState(false)
  const [editingRecord, setEditingRecord] = useState(null)
  const [editingArea, setEditingArea] = useState(null)
  const [currentTab, setCurrentTab] = useState('products')
  const [form] = Form.useForm()
  const [areaForm] = Form.useForm()
  const [inOutForm] = Form.useForm()
  
  // 模拟数据
  const [data, setData] = useState([
    { id: 1, code: 'PROD001', name: '产品A', category: '电子产品', quantity: 100, price: 500, location: 'A区' },
    { id: 2, code: 'PROD002', name: '产品B', category: '办公用品', quantity: 200, price: 50, location: 'B区' },
    { id: 3, code: 'PROD003', name: '产品C', category: '原材料', quantity: 50, price: 200, location: 'C区' },
  ])
  
  // 仓库区域数据
  const [areas, setAreas] = useState([
    { id: 1, name: 'A区', description: '主要存放电子产品' },
    { id: 2, name: 'B区', description: '主要存放办公用品' },
    { id: 3, name: 'C区', description: '主要存放原材料' },
    { id: 4, name: 'D区', description: '主要存放成品' },
  ])
  
  // 出入库记录
  const [inOutRecords, setInOutRecords] = useState([])
  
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
      content: '确定要删除该仓储记录吗？',
      onOk: () => {
        setData(data.filter(item => item.id !== id))
        message.success('删除成功')
      },
    })
  }

  // 生成产品条码
  const generateProductCode = () => {
    const prefix = 'PROD'
    const lastCode = data.length > 0 ? Math.max(...data.map(item => parseInt(item.code.replace(prefix, '')) || 0)) : 0
    return prefix + String(lastCode + 1).padStart(3, '0')
  }

  const handleSubmit = (values) => {
    if (editingRecord) {
      // 编辑操作
      setData(data.map(item => item.id === editingRecord.id ? { ...values, id: editingRecord.id, code: editingRecord.code } : item))
      message.success('编辑成功')
    } else {
      // 添加操作
      const newRecord = {
        ...values,
        id: Math.max(...data.map(item => item.id)) + 1,
        code: generateProductCode() // 自动生成条码
      }
      setData([...data, newRecord])
      message.success('添加成功，条码已自动生成')
    }
    setIsModalOpen(false)
  }

  // 仓库区域管理
  const handleAddArea = () => {
    setEditingArea(null)
    areaForm.resetFields()
    setIsAreaModalOpen(true)
  }

  const handleEditArea = (area) => {
    setEditingArea(area)
    areaForm.setFieldsValue(area)
    setIsAreaModalOpen(true)
  }

  const handleDeleteArea = (id) => {
    // 检查是否有产品使用该区域
    const hasProductsInArea = data.some(item => item.location === areas.find(a => a.id === id)?.name)
    if (hasProductsInArea) {
      message.error('该区域还有产品，无法删除')
      return
    }
    
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除该仓库区域吗？',
      onOk: () => {
        setAreas(areas.filter(item => item.id !== id))
        message.success('删除成功')
      },
    })
  }

  const handleAreaSubmit = (values) => {
    if (editingArea) {
      // 编辑操作
      setAreas(areas.map(item => item.id === editingArea.id ? { ...values, id: editingArea.id } : item))
      message.success('编辑成功')
    } else {
      // 添加操作
      const newArea = {
        ...values,
        id: Math.max(...areas.map(item => item.id)) + 1
      }
      setAreas([...areas, newArea])
      message.success('添加成功')
    }
    setIsAreaModalOpen(false)
  }

  // 出入库管理
  const handleInOut = (type) => {
    setEditingRecord(null)
    inOutForm.resetFields()
    inOutForm.setFieldsValue({ type })
    setIsInOutModalOpen(true)
  }

  const handleInOutSubmit = (values) => {
    const { type, productCode, quantity, location } = values
    
    // 查找产品
    const product = data.find(item => item.code === productCode)
    if (!product) {
      message.error('未找到该条码的产品')
      return
    }

    // 处理出入库
    if (type === '入库') {
      // 入库操作
      setData(data.map(item => {
        if (item.code === productCode) {
          return { ...item, quantity: item.quantity + quantity, location }
        }
        return item
      }))
      message.success('入库成功')
    } else {
      // 出库操作
      if (product.quantity < quantity) {
        message.error('库存不足')
        return
      }
      setData(data.map(item => {
        if (item.code === productCode) {
          return { ...item, quantity: item.quantity - quantity }
        }
        return item
      }))
      message.success('出库成功')
    }

    // 添加出入库记录
    const newRecord = {
      id: inOutRecords.length + 1,
      productCode,
      productName: product.name,
      type,
      quantity,
      location,
      date: new Date().toISOString().split('T')[0],
      time: new Date().toTimeString().split(' ')[0]
    }
    setInOutRecords([...inOutRecords, newRecord])
    
    setIsInOutModalOpen(false)
  }

  // 产品表格列
  const productColumns = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    { title: '条码', dataIndex: 'code', key: 'code' },
    { title: '产品名称', dataIndex: 'name', key: 'name' },
    { title: '分类', dataIndex: 'category', key: 'category' },
    { title: '数量', dataIndex: 'quantity', key: 'quantity' },
    { title: '单价', dataIndex: 'price', key: 'price' },
    { title: '库存价值', key: 'value', render: (_, record) => record.quantity * record.price },
    { title: '位置', dataIndex: 'location', key: 'location' },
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

  // 仓库区域表格列
  const areaColumns = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    { title: '区域名称', dataIndex: 'name', key: 'name' },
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
            onClick={() => handleEditArea(record)}
          >
            编辑
          </Button>
          <Button
            danger
            icon={<DeleteOutlined />}
            size="small"
            onClick={() => handleDeleteArea(record.id)}
          >
            删除
          </Button>
        </div>
      ),
    },
  ]

  // 出入库记录表格列
  const inOutColumns = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    { title: '产品条码', dataIndex: 'productCode', key: 'productCode' },
    { title: '产品名称', dataIndex: 'productName', key: 'productName' },
    { title: '类型', dataIndex: 'type', key: 'type' },
    { title: '数量', dataIndex: 'quantity', key: 'quantity' },
    { title: '位置', dataIndex: 'location', key: 'location' },
    { title: '日期', dataIndex: 'date', key: 'date' },
    { title: '时间', dataIndex: 'time', key: 'time' },
  ]

  // 计算总库存价值
  const totalValue = data.reduce((sum, item) => sum + item.quantity * item.price, 0)
  const totalItems = data.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div>
      <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
        <Card style={{ flex: 1 }}>
          <h3>总库存价值</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#1890ff' }}>¥{totalValue}</p>
        </Card>
        <Card style={{ flex: 1 }}>
          <h3>总库存数量</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#1890ff' }}>{totalItems} 件</p>
        </Card>
        <Card style={{ flex: 1 }}>
          <h3>产品种类</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#1890ff' }}>{data.length} 种</p>
        </Card>
        <Card style={{ flex: 1 }}>
          <h3>仓库区域</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#1890ff' }}>{areas.length} 个</p>
        </Card>
      </div>

      <Tabs activeKey={currentTab} onChange={setCurrentTab}>
        {/* 产品管理 */}
        <TabPane tab="产品管理" key="products">
          <Card
            title="产品管理"
            extra={
              <div style={{ display: 'flex', gap: '8px' }}>
                <Button type="primary" icon={<InboxOutlined />} onClick={() => handleInOut('入库')}>
                  入库
                </Button>
                <Button type="primary" icon={<OutboxOutlined />} onClick={() => handleInOut('出库')}>
                  出库
                </Button>
                <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
                  添加产品
                </Button>
              </div>
            }
          >
            <Spin spinning={loading}>
              <Table columns={productColumns} dataSource={data} rowKey="id" />
            </Spin>
          </Card>
        </TabPane>

        {/* 仓库区域管理 */}
        <TabPane tab="仓库区域" key="areas">
          <Card
            title="仓库区域管理"
            extra={
              <Button type="primary" icon={<PlusOutlined />} onClick={handleAddArea}>
                添加区域
              </Button>
            }
          >
            <Spin spinning={loading}>
              <Table columns={areaColumns} dataSource={areas} rowKey="id" />
            </Spin>
          </Card>
        </TabPane>

        {/* 出入库记录 */}
        <TabPane tab="出入库记录" key="inOutRecords">
          <Card title="出入库记录">
            <Spin spinning={loading}>
              <Table columns={inOutColumns} dataSource={inOutRecords} rowKey="id" />
            </Spin>
          </Card>
        </TabPane>
      </Tabs>

      {/* 产品管理模态框 */}
      <Modal
        title={editingRecord ? '编辑产品' : '添加产品'}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
        >
          {editingRecord && (
            <Form.Item
              name="code"
              label="条码"
              rules={[{ required: true, message: '请输入条码' }]}
            >
              <Input placeholder="请输入条码" disabled />
            </Form.Item>
          )}
          <Form.Item
            name="name"
            label="产品名称"
            rules={[{ required: true, message: '请输入产品名称' }]}
          >
            <Input placeholder="请输入产品名称" />
          </Form.Item>
          <Form.Item
            name="category"
            label="分类"
            rules={[{ required: true, message: '请选择分类' }]}
          >
            <Select placeholder="请选择分类">
              <Option value="电子产品">电子产品</Option>
              <Option value="办公用品">办公用品</Option>
              <Option value="原材料">原材料</Option>
              <Option value="成品">成品</Option>
              <Option value="其他">其他</Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="quantity"
            label="数量"
            rules={[{ required: true, message: '请输入数量' }]}
          >
            <Input type="number" placeholder="请输入数量" />
          </Form.Item>
          <Form.Item
            name="price"
            label="单价"
            rules={[{ required: true, message: '请输入单价' }]}
          >
            <Input type="number" placeholder="请输入单价" />
          </Form.Item>
          <Form.Item
            name="location"
            label="位置"
            rules={[{ required: true, message: '请选择位置' }]}
          >
            <Select placeholder="请选择位置">
              {areas.map(area => (
                <Option key={area.id} value={area.name}>{area.name}</Option>
              ))}
            </Select>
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

      {/* 仓库区域管理模态框 */}
      <Modal
        title={editingArea ? '编辑仓库区域' : '添加仓库区域'}
        open={isAreaModalOpen}
        onCancel={() => setIsAreaModalOpen(false)}
        footer={null}
      >
        <Form
          form={areaForm}
          layout="vertical"
          onFinish={handleAreaSubmit}
        >
          <Form.Item
            name="name"
            label="区域名称"
            rules={[{ required: true, message: '请输入区域名称' }]}
          >
            <Input placeholder="请输入区域名称" />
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
              {editingArea ? '保存修改' : '添加'}
            </Button>
            <Button onClick={() => setIsAreaModalOpen(false)}>
              取消
            </Button>
          </Form.Item>
        </Form>
      </Modal>

      {/* 出入库管理模态框 */}
      <Modal
        title={inOutForm.getFieldValue('type') === '入库' ? '产品入库' : '产品出库'}
        open={isInOutModalOpen}
        onCancel={() => setIsInOutModalOpen(false)}
        footer={null}
      >
        <Form
          form={inOutForm}
          layout="vertical"
          onFinish={handleInOutSubmit}
        >
          <Form.Item
            name="type"
            label="类型"
            rules={[{ required: true, message: '请选择类型' }]}
          >
            <Select disabled>
              <Option value="入库">入库</Option>
              <Option value="出库">出库</Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="productCode"
            label="产品条码"
            rules={[{ required: true, message: '请输入产品条码' }]}
          >
            <Input placeholder="请扫描或输入产品条码" />
          </Form.Item>
          <Form.Item
            name="quantity"
            label="数量"
            rules={[{ required: true, message: '请输入数量' }]}
          >
            <Input type="number" placeholder="请输入数量" min={1} />
          </Form.Item>
          <Form.Item
            name="location"
            label="位置"
            rules={[{ required: true, message: '请选择位置' }]}
          >
            <Select placeholder="请选择位置">
              {areas.map(area => (
                <Option key={area.id} value={area.name}>{area.name}</Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit">
              {inOutForm.getFieldValue('type') === '入库' ? '确认入库' : '确认出库'}
            </Button>
            <Button onClick={() => setIsInOutModalOpen(false)}>
              取消
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

export default WarehouseManagement