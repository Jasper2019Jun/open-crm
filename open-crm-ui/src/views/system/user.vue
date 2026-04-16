<template>
  <div class="page-card">
    <a-card>
      <template #title>用户管理</template>
      <template #extra>
        <a-space>
          <a-input-search v-model:value="searchText" placeholder="搜索用户名/昵称" style="width: 200px" />
          <a-button type="primary" @click="handleAdd">
            <PlusOutlined />
            新增用户
          </a-button>
        </a-space>
      </template>
      <a-table :columns="columns" :data-source="data" :pagination="pagination" row-key="id">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'action'">
            <a-space>
              <a @click="handleEdit(record)">编辑</a>
              <a-divider type="vertical" />
              <a @click="handleAssignRole(record)">分配角色</a>
              <a-divider type="vertical" />
              <a-popconfirm title="确定禁用该用户吗?" @confirm="handleDisable(record)" v-if="record.status === 1">
                <a style="color: #faad14">禁用</a>
              </a-popconfirm>
              <a-popconfirm title="确定启用该用户吗?" @confirm="handleEnable(record)" v-else>
                <a style="color: #52c41a">启用</a>
              </a-popconfirm>
            </a-space>
          </template>
          <template v-if="column.key === 'status'">
            <a-tag :color="record.status === 1 ? 'success' : 'default'">
              {{ record.status === 1 ? '正常' : '禁用' }}
            </a-tag>
          </template>
          <template v-if="column.key === 'avatar'">
            <a-avatar :size="32" :src="record.avatar">
              <UserOutlined />
            </a-avatar>
          </template>
        </template>
      </a-table>
    </a-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { PlusOutlined, UserOutlined } from '@ant-design/icons-vue'
import { message } from 'ant-design-vue'

const searchText = ref('')

const pagination = ref({
  current: 1,
  pageSize: 10,
  total: 10,
  showSizeChanger: true,
  showTotal: (total) => `共 ${total} 条`
})

const columns = [
  { title: 'ID', dataIndex: 'id', key: 'id', width: 80 },
  { title: '头像', dataIndex: 'avatar', key: 'avatar', width: 80 },
  { title: '用户名', dataIndex: 'username', key: 'username' },
  { title: '昵称', dataIndex: 'nickname', key: 'nickname' },
  { title: '邮箱', dataIndex: 'email', key: 'email' },
  { title: '手机号', dataIndex: 'phone', key: 'phone' },
  { title: '状态', dataIndex: 'status', key: 'status', width: 80 },
  { title: '创建时间', dataIndex: 'createTime', key: 'createTime', width: 180 },
  { title: '操作', key: 'action', width: 280 }
]

const data = [
  { 
    id: 1, 
    username: 'admin', 
    nickname: '系统管理员', 
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20user%20avatar%20icon%20simple%20minimal%20design&image_size=square',
    email: 'admin@crm.com', 
    phone: '13800138000', 
    status: 1, 
    createTime: '2024-01-01 00:00:00' 
  },
  { 
    id: 2, 
    username: 'zhangsan', 
    nickname: '张三', 
    avatar: '',
    email: 'zhangsan@crm.com', 
    phone: '13800138001', 
    status: 1, 
    createTime: '2024-01-10 10:00:00' 
  },
  { 
    id: 3, 
    username: 'lisi', 
    nickname: '李四', 
    avatar: '',
    email: 'lisi@crm.com', 
    phone: '13800138002', 
    status: 0, 
    createTime: '2024-01-12 14:30:00' 
  }
]

const handleAdd = () => {
  message.info('新增用户功能')
}

const handleEdit = (record) => {
  message.info(`编辑用户: ${record.username}`)
}

const handleAssignRole = (record) => {
  message.info(`分配角色: ${record.username}`)
}

const handleDisable = (record) => {
  record.status = 0
  message.success(`已禁用用户: ${record.username}`)
}

const handleEnable = (record) => {
  record.status = 1
  message.success(`已启用用户: ${record.username}`)
}
</script>
