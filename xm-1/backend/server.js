const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');
const initDatabase = require('./config/initDatabase');

// 导入模型
const Personnel = require('./models/Personnel');
const Financial = require('./models/Financial');
const Warehouse = require('./models/Warehouse');

const app = express();
const PORT = 3001;

// 中间件
app.use(cors());
app.use(express.json());

// 初始化数据库
initDatabase();

// API 路由

// 人员管理
app.get('/api/personnel', async (req, res) => {
  try {
    const personnel = await Personnel.findAll();
    res.json(personnel);
  } catch (error) {
    res.status(500).json({ error: '获取人员数据失败' });
  }
});

app.post('/api/personnel', async (req, res) => {
  try {
    const newPersonnel = await Personnel.create(req.body);
    res.json(newPersonnel);
  } catch (error) {
    res.status(500).json({ error: '添加人员失败' });
  }
});

app.put('/api/personnel/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await Personnel.update(req.body, { where: { id } });
    const updatedPersonnel = await Personnel.findByPk(id);
    res.json(updatedPersonnel);
  } catch (error) {
    res.status(500).json({ error: '更新人员失败' });
  }
});

app.delete('/api/personnel/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await Personnel.destroy({ where: { id } });
    res.json({ message: '删除成功' });
  } catch (error) {
    res.status(500).json({ error: '删除人员失败' });
  }
});

// 财务管理
app.get('/api/financial', async (req, res) => {
  try {
    const financial = await Financial.findAll();
    res.json(financial);
  } catch (error) {
    res.status(500).json({ error: '获取财务数据失败' });
  }
});

app.post('/api/financial', async (req, res) => {
  try {
    const newFinancial = await Financial.create(req.body);
    res.json(newFinancial);
  } catch (error) {
    res.status(500).json({ error: '添加财务记录失败' });
  }
});

app.put('/api/financial/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await Financial.update(req.body, { where: { id } });
    const updatedFinancial = await Financial.findByPk(id);
    res.json(updatedFinancial);
  } catch (error) {
    res.status(500).json({ error: '更新财务记录失败' });
  }
});

app.delete('/api/financial/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await Financial.destroy({ where: { id } });
    res.json({ message: '删除成功' });
  } catch (error) {
    res.status(500).json({ error: '删除财务记录失败' });
  }
});

// 仓储管理
app.get('/api/warehouse', async (req, res) => {
  try {
    const warehouse = await Warehouse.findAll();
    res.json(warehouse);
  } catch (error) {
    res.status(500).json({ error: '获取仓储数据失败' });
  }
});

app.post('/api/warehouse', async (req, res) => {
  try {
    const newWarehouse = await Warehouse.create(req.body);
    res.json(newWarehouse);
  } catch (error) {
    res.status(500).json({ error: '添加仓储记录失败' });
  }
});

app.put('/api/warehouse/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await Warehouse.update(req.body, { where: { id } });
    const updatedWarehouse = await Warehouse.findByPk(id);
    res.json(updatedWarehouse);
  } catch (error) {
    res.status(500).json({ error: '更新仓储记录失败' });
  }
});

app.delete('/api/warehouse/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await Warehouse.destroy({ where: { id } });
    res.json({ message: '删除成功' });
  } catch (error) {
    res.status(500).json({ error: '删除仓储记录失败' });
  }
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`后端服务器运行在 http://localhost:${PORT}`);
});