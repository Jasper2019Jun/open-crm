<template>
  <div class="page-card">
    <a-card>
      <template #title>客户列表</template>
      <template #extra>
        <a-space>
          <a-input-search v-model:value="searchText" placeholder="搜索客户名称" style="width: 200px" />
          <a-button type="primary" @click="handleAdd">
            <PlusOutlined />
            新增客户
          </a-button>
        </a-space>
      </template>
      <a-table :columns="columns" :data-source="data" :pagination="pagination" row-key="id">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'action'">
            <a-space>
              <a @click="handleEdit(record)">编辑</a>
              <a-divider type="vertical" />
              <a-popconfirm title="确定删除该客户吗?" @confirm="handleDelete(record)">
                <a style="color: #ff4d4f">删除</a>
              </a-popconfirm>
            </a-space>
          </template>
          <template v-if="column.key === 'status'">
            <a-tag :color="record.status === 1 ? 'green' : 'orange'">
              {{ record.status === 1 ? '正常' : '跟进中' }}
            </a-tag>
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

const pagination = ref({
  current: 1,
  pageSize: 10,
  total: 100,
  showSizeChanger: true,
  showTotal: (total) => `共 ${total} 条`
})

const columns = [
  { title: 'ID', dataIndex: 'id', key: 'id', width: 80 },
  { title: '客户名称', dataIndex: 'name', key: 'name' },
  { title: '联系人', dataIndex: 'contact', key: 'contact' },
  { title: '联系电话', dataIndex: 'phone', key: 'phone' },
  { title: '邮箱', dataIndex: 'email', key: 'email' },
  { title: '客户来源', dataIndex: 'source', key: 'source' },
  { title: '状态', dataIndex: 'status', key: 'status' },
  { title: '创建时间', dataIndex: 'createTime', key: 'createTime' },
  { title: '操作', key: 'action', width: 150 }
]

const data = [
  { id: 1, name: '阿里巴巴科技有限公司', contact: '马云', phone: '13800138001', email: 'mayun@alibaba.com', source: '网络推广', status: 1, createTime: '2024-01-15 10:30:00' },
  { id: 2, name: '腾讯科技有限公司', contact: '马化腾', phone: '13800138002', email: 'mht@tencent.com', source: '客户推荐', status: 1, createTime: '2024-01-14 09:20:00' },
  { id: 3, name: '百度在线网络技术有限公司', contact: '李彦宏', phone: '13800138003', email: 'lyh@baidu.com', source: '展会', status: 2, createTime: '2024-01-13 14:15:00' },
  { id: 4, name: '字节跳动科技有限公司', contact: '张一鸣', phone: '13800138004', email: 'zym@bytedance.com', source: '电话营销', status: 1, createTime: '2024-01-12 16:45:00' },
  { id: 5, name: '京东集团股份有限公司', contact: '刘强东', phone: '13800138005', email: 'lqd@jd.com', source: '网络推广', status: 1, createTime: '2024-01-11 11:30:00' }
]

const handleAdd = () => {
  message.info('新增客户功能')
}

const handleEdit = (record) => {
  message.info(`编辑客户: ${record.name}`)
}

const handleDelete = (record) => {
  message.success(`已删除客户: ${record.name}`)
}
</script>
