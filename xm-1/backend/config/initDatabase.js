const sequelize = require('./database');
const Personnel = require('../models/Personnel');
const Financial = require('../models/Financial');
const Warehouse = require('../models/Warehouse');

// 初始化数据库
const initDatabase = async () => {
  try {
    // 同步所有模型到数据库
    await sequelize.sync({
      force: true, // 开发环境使用，生产环境应设置为 false
      logging: console.log
    });
    
    console.log('数据库表结构创建成功');
    
    // 插入初始数据
    await insertInitialData();
    
  } catch (error) {
    console.error('数据库初始化失败:', error);
  }
};

// 插入初始数据
const insertInitialData = async () => {
  try {
    // 插入人员数据
    await Personnel.bulkCreate([
      { name: '张三', age: 28, position: '经理', department: '销售部', salary: 8000 },
      { name: '李四', age: 32, position: '主管', department: '技术部', salary: 6000 },
      { name: '王五', age: 25, position: '员工', department: '财务部', salary: 4000 }
    ]);
    
    // 插入财务数据
    await Financial.bulkCreate([
      { type: '收入', amount: 10000, category: '销售', date: new Date('2024-01-01'), description: '产品销售' },
      { type: '支出', amount: 5000, category: '采购', date: new Date('2024-01-02'), description: '原材料采购' },
      { type: '收入', amount: 8000, category: '服务', date: new Date('2024-01-03'), description: '技术服务' }
    ]);
    
    // 插入仓储数据
    await Warehouse.bulkCreate([
      { name: '产品A', category: '电子产品', quantity: 100, price: 500, location: 'A区' },
      { name: '产品B', category: '办公用品', quantity: 200, price: 50, location: 'B区' },
      { name: '产品C', category: '原材料', quantity: 50, price: 200, location: 'C区' }
    ]);
    
    console.log('初始数据插入成功');
    
  } catch (error) {
    console.error('初始数据插入失败:', error);
  }
};

// 导出初始化函数
module.exports = initDatabase;