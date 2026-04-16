<template>
  <div class="page-card">
    <a-card>
      <template #title>合同管理</template>
      <template #extra>
        <a-space>
          <a-input-search v-model:value="searchText" placeholder="搜索合同编号/名称" style="width: 200px" />
          <a-select v-model:value="statusFilter" placeholder="状态筛选" style="width: 120px" allow-clear>
            <a-select-option value="1">待签署</a-select-option>
            <a-select-option value="2">执行中</a-select-option>
            <a-select-option value="3">已完成</a-select-option>
            <a-select-option value="0">已作废</a-select-option>
          </a-select>
          <a-button type="primary" @click="handleAdd">
            <PlusOutlined />
            新增合同
          </a-button>
        </a-space>
      </template>
      <a-table :columns="columns" :data-source="data" :pagination="pagination" row-key="id">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'action'">
            <a-space>
              <a @click="handleView(record)">查看</a>
              <a-divider type="vertical" />
              <a @click="handleDownload(record)">下载</a>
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
  total: 30,
  showSizeChanger: true,
  showTotal: (total) => `共 ${total} 条`
})

const columns = [
  { title: 'ID', dataIndex: 'id', key: 'id', width: 80 },
  { title: '合同编号', dataIndex: 'contractNo', key: 'contractNo', width: 150 },
  { title: '合同名称', dataIndex: 'name', key: 'name' },
  { title: '客户名称', dataIndex: 'customerName', key: 'customerName' },
  { title: '合同金额', dataIndex: 'amount', key: 'amount', width: 120 },
  { title: '开始日期', dataIndex: 'startDate', key: 'startDate', width: 120 },
  { title: '结束日期', dataIndex: 'endDate', key: 'endDate', width: 120 },
  { title: '状态', dataIndex: 'status', key: 'status', width: 100 },
  { title: '操作', key: 'action', width: 120 }
]

const data = [
  { id: 1, contractNo: 'CRM-202401001', name: '企业管理系统采购合同', customerName: '阿里巴巴科技有限公司', amount: 500000, startDate: '2024-01-15', endDate: '2025-01-14', status: 2 },
  { id: 2, contractNo: 'CRM-202401002', name: 'CRM系统升级服务合同', customerName: '腾讯科技有限公司', amount: 300000, startDate: '2024-01-20', endDate: '2024-07-19', status: 1 },
  { id: 3, contractNo: 'CRM-202401003', name: '数据分析平台建设合同', customerName: '百度在线网络技术有限公司', amount: 800000, startDate: '2024-02-01', endDate: '2024-12-31', status: 1 },
  { id: 4, contractNo: 'CRM-202312001', name: '客户服务系统维护合同', customerName: '字节跳动科技有限公司', amount: 120000, startDate: '2023-12-01', endDate: '2024-05-31', status: 2 },
  { id: 5, contractNo: 'CRM-202311001', name: '销售自动化平台合同', customerName: '京东集团股份有限公司', amount: 600000, startDate: '2023-11-10', endDate: '2024-05-09', status: 3 }
]

const statusMap = {
  0: { text: '已作废', color: 'default' },
  1: { text: '待签署', color: 'orange' },
  2: { text: '执行中', color: 'processing' },
  3: { text: '已完成', color: 'success' }
}

const getStatusText = (status) => statusMap[status]?.text || '未知'
const getStatusColor = (status) => statusMap[status]?.color || 'default'

const handleAdd = () => {
  message.info('新增合同功能')
}

const handleView = (record) => {
  message.info(`查看合同: ${record.contractNo}`)
}

const handleDownload = (record) => {
  message.success(`开始下载合同: ${record.contractNo}`)
}
</script>
