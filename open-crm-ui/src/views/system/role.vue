<template>
  <div class="page-card">
    <a-card>
      <template #title>角色管理</template>
      <template #extra>
        <a-space>
          <a-input-search v-model:value="searchText" placeholder="搜索角色名称" style="width: 200px" />
          <a-button type="primary" @click="handleAdd">
            <PlusOutlined />
            新增角色
          </a-button>
        </a-space>
      </template>
      <a-table :columns="columns" :data-source="data" :pagination="pagination" row-key="id">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'action'">
            <a-space>
              <a @click="handleEdit(record)">编辑</a>
              <a-divider type="vertical" />
              <a @click="handlePermission(record)">权限配置</a>
              <a-divider type="vertical" />
              <a-popconfirm title="确定删除该角色吗?" @confirm="handleDelete(record)">
                <a style="color: #ff4d4f">删除</a>
              </a-popconfirm>
            </a-space>
          </template>
          <template v-if="column.key === 'status'">
            <a-tag :color="record.status === 1 ? 'success' : 'default'">
              {{ record.status === 1 ? '正常' : '禁用' }}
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
  total: 5,
  showSizeChanger: true,
  showTotal: (total) => `共 ${total} 条`
})

const columns = [
  { title: 'ID', dataIndex: 'id', key: 'id', width: 80 },
  { title: '角色名称', dataIndex: 'roleName', key: 'roleName' },
  { title: '角色编码', dataIndex: 'roleCode', key: 'roleCode' },
  { title: '描述', dataIndex: 'description', key: 'description' },
  { title: '状态', dataIndex: 'status', key: 'status', width: 80 },
  { title: '创建时间', dataIndex: 'createTime', key: 'createTime', width: 180 },
  { title: '操作', key: 'action', width: 250 }
]

const data = [
  { 
    id: 1, 
    roleName: '超级管理员', 
    roleCode: 'SUPER_ADMIN', 
    description: '拥有系统所有权限', 
    status: 1, 
    createTime: '2024-01-01 00:00:00' 
  },
  { 
    id: 2, 
    roleName: '普通用户', 
    roleCode: 'USER', 
    description: '普通用户权限', 
    status: 1, 
    createTime: '2024-01-01 00:00:00' 
  },
  { 
    id: 3, 
    roleName: '销售经理', 
    roleCode: 'SALES_MANAGER', 
    description: '销售部门经理权限', 
    status: 1, 
    createTime: '2024-01-05 10:00:00' 
  },
  { 
    id: 4, 
    roleName: '客服专员', 
    roleCode: 'CUSTOMER_SERVICE', 
    description: '客户服务人员权限', 
    status: 1, 
    createTime: '2024-01-08 14:00:00' 
  }
]

const handleAdd = () => {
  message.info('新增角色功能')
}

const handleEdit = (record) => {
  message.info(`编辑角色: ${record.roleName}`)
}

const handlePermission = (record) => {
  message.info(`配置权限: ${record.roleName}`)
}

const handleDelete = (record) => {
  message.success(`已删除角色: ${record.roleName}`)
}
</script>
