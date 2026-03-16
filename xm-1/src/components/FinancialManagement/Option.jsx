import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { Button, Modal, Form, Select, DatePicker, message } from 'antd';
import { useState } from 'react';

const { Option } = Select;
const { RangePicker } = DatePicker;
const FinancialManagement = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [form] = Form.useForm();

  // 模拟数据
  const [data, setData] = useState([
    { id: 1, type: '收入', amount: 10000, category: '销售', date: '2024-01-01', description: '产品销售' },
    { id: 2, type: '支出', amount: 5000, category: '采购', date: '2024-01-02', description: '原材料采购' },
    { id: 3, type: '收入', amount: 8000, category: '服务', date: '2024-01-03', description: '技术服务' },
  ]);

  const handleAdd = () => {
    setEditingRecord(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  const handleEdit = (record) => {
    setEditingRecord(record);
    form.setFieldsValue(record);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除该财务记录吗？',
      onOk: () => {
        setData(data.filter(item => item.id !== id));
        message.success('删除成功');
      },
    });
  };

  const handleSubmit = (values) => {
    if (editingRecord) {
      // 编辑操作
      setData(data.map(item => item.id === editingRecord.id ? { ...values, id: editingRecord.id } : item));
      message.success('编辑成功');
    } else {
      // 添加操作
      const newRecord = {
        ...values,
        id: Math.max(...data.map(item => item.id)) + 1
      };
      setData([...data, newRecord]);
      message.success('添加成功');
    }
    setIsModalOpen(false);
  };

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
  ];

  // 计算总收入和总支出
  const totalIncome = data.filter(item => item.type === "收入");
};
