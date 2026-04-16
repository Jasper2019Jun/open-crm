<template>
  <div class="page-card">
    <a-card>
      <template #title>商机管理</template>
      <template #extra>
        <a-space>
          <a-input-search v-model:value="searchText" placeholder="搜索商机名称" style="width: 200px" />
          <a-select v-model:value="statusFilter" placeholder="状态筛选" style="width: 120px" allow-clear>
            <a-select-option value="1">初步接触</a-select-option>
            <a-select-option value="2">需求确认</a-select-option>
            <a-select-option value="3">方案报价</a-select-option>
            <a-select-option value="4">商务谈判</a-select-option>
            <a-select-option value="5">已成交</a-select-option>
            <a-select-option value="0">已流失</a-select-option>
          </a-select>
          <a-button type="primary" @click="handleAdd">
            <PlusOutlined />
            新增商机
          </a-button>
        </a-space>
      </template>
      <a-table :columns="columns" :data-source="data" :pagination="pagination" row-key="id">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'action'">
            <a-space>
              <a @click="handleView(record)">查看</a>
              <a-divider type="vertical" />
              <a @click="handleEdit(record)">编辑</a>
            </a-space>
          </template>
          <template v-if="column.key === 'status'">
            <a-tag :color="getStatusColor(record.status)">
              {{ getStatusText(record.status) }}
            </a-tag>
          </template>
          <template v-if="column.key === 'amount'">
            ¥{{ record.amount?.toLocaleString() }}
          </template>
          <template v-if="column.key === 'probability'">
            <a-progress :percent="record.probability" :stroke-color="getProgressColor(record.probability)" size="small" />
          </template>
        </template>
      </a-table>
    </a-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { PlusOutlined } from '@ant-design/icons-vue'
import { message } from 'ant-design-vue'

const searchText = ref('')
const statusFilter = ref(undefined)

const pagination = ref({
  current: 1,
  pageSize: 10,
  total: 50,
  showSizeChanger: true,
  showTotal: (total) => `共 ${total} 条`
})

const columns = [
  { title: 'ID', dataIndex: 'id', key: 'id', width: 80 },
  { title: '商机名称', dataIndex: 'name', key: 'name' },
  { title: '关联客户', dataIndex: 'customerName', key: 'customerName' },
  { title: '预计金额', dataIndex: 'amount', key: 'amount', width: 120 },
  { title: '成交概率', dataIndex: 'probability', key: 'probability', width: 150 },
  { title: '阶段', dataIndex: 'status', key: 'status', width: 100 },
  { title: '负责人', dataIndex: 'ownerName', key: 'ownerName', width: 100 },
  { title: '预计成交日期', dataIndex: 'expectedDate', key: 'expectedDate', width: 120 },
  { title: '操作', key: 'action', width: 120 }
]

const data = [
  { id: 1, name: '企业管理系统采购', customerName: '阿里巴巴科技有限公司', amount: 500000, probability: 80, status: 4, ownerName: '管理员', expectedDate: '2024-01-20' },
  { id: 2, name: 'CRM系统升级', customerName: '腾讯科技有限公司', amount: 300000, probability: 60, status: 3, ownerName: '管理员', expectedDate: '2024-01-25' },
  { id: 3, name: '数据分析平台', customerName: '百度在线网络技术有限公司', amount: 800000, probability: 40, status: 2, ownerName: '管理员', expectedDate: '2024-02-15' },
  { id: 4, name: '客户服务系统', customerName: '字节跳动科技有限公司', amount: 450000, probability: 20, status: 1, ownerName: '管理员', expectedDate: '2024-02-28' },
  { id: 5, name: '销售自动化平台', customerName: '京东集团股份有限公司', amount: 600000, probability: 100, status: 5, ownerName: '管理员', expectedDate: '2024-01-10' }
]

const statusMap = {
  0: { text: '已流失', color: 'red' },
  1: { text: '初步接触', color: 'default' },
  2: { text: '需求确认', color: 'processing' },
  3: { text: '方案报价', color: 'orange' },
  4: { text: '商务谈判', color: 'blue' },
  5: { text: '已成交', color: 'success' }
}

const getStatusText = (status) => statusMap[status]?.text || '未知'
const getStatusColor = (status) => statusMap[status]?.color || 'default'

const getProgressColor = (percent) => {
  if (percent >= 80) return '#52c41a'
  if (percent >= 50) return '#1890ff'
  if (percent >= 30) return '#faad14'
  return '#ff4d4f'
}

const handleAdd = () => {
  message.info('新增商机功能')
}

const handleView = (record) => {
  message.info(`查看商机: ${record.name}`)
}

const handleEdit = (record) => {
  message.info(`编辑商机: ${record.name}`)
}
</script>
