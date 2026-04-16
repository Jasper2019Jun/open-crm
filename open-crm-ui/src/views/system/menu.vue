<template>
  <div class="page-card">
    <a-card>
      <template #title>菜单管理</template>
      <template #extra>
        <a-space>
          <a-button type="primary" @click="handleAdd">
            <PlusOutlined />
            新增菜单
          </a-button>
        </a-space>
      </template>
      <a-table
        :columns="columns"
        :data-source="menuData"
        :pagination="false"
        row-key="id"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'action'">
            <a-space>
              <a @click="handleAddChild(record)">新增子级</a>
              <a-divider type="vertical" />
              <a @click="handleEdit(record)">编辑</a>
              <a-divider type="vertical" />
              <a-popconfirm title="确定删除该菜单吗?" @confirm="handleDelete(record)">
                <a style="color: #ff4d4f">删除</a>
              </a-popconfirm>
            </a-space>
          </template>
          <template v-if="column.key === 'status'">
            <a-tag :color="record.status === 1 ? 'success' : 'default'">
              {{ record.status === 1 ? '启用' : '禁用' }}
            </a-tag>
          </template>
          <template v-if="column.key === 'menuType'">
            <a-tag :color="record.menuType === 'menu' ? 'blue' : 'orange'">
              {{ record.menuType === 'menu' ? '菜单' : '按钮' }}
            </a-tag>
          </template>
          <template v-if="column.key === 'icon'">
            <component :is="getIcon(record.icon)" v-if="record.icon" />
          </template>
        </template>
      </a-table>
    </a-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { PlusOutlined, HomeOutlined } from '@ant-design/icons-vue'
import { message } from 'ant-design-vue'

const iconMap = {
  HomeOutlined,
  PlusOutlined
}

const getIcon = (iconName) => {
  return iconMap[iconName] || HomeOutlined
}

const menuData = ref([
  {
    id: 1,
    parentId: 0,
    menuName: '首页',
    menuType: 'menu',
    path: '/dashboard',
    component: 'dashboard/index',
    icon: 'HomeOutlined',
    sort: 1,
    status: 1,
    perms: '',
    children: []
  },
  {
    id: 2,
    parentId: 0,
    menuName: '客户管理',
    menuType: 'menu',
    path: '/customer',
    component: 'Layout',
    icon: 'TeamOutlined',
    sort: 2,
    status: 1,
    perms: '',
    children: [
      {
        id: 5,
        parentId: 2,
        menuName: '客户列表',
        menuType: 'menu',
        path: '/customer/list',
        component: 'customer/list',
        icon: 'UnorderedListOutlined',
        sort: 1,
        status: 1,
        perms: 'customer:list'
      },
      {
        id: 6,
        parentId: 2,
        menuName: '客户跟进',
        menuType: 'menu',
        path: '/customer/follow',
        component: 'customer/follow',
        icon: 'CommentOutlined',
        sort: 2,
        status: 1,
        perms: 'customer:follow'
      }
    ]
  },
  {
    id: 3,
    parentId: 0,
    menuName: '销售管理',
    menuType: 'menu',
    path: '/sales',
    component: 'Layout',
    icon: 'ShoppingOutlined',
    sort: 3,
    status: 1,
    perms: '',
    children: [
      {
        id: 7,
        parentId: 3,
        menuName: '商机管理',
        menuType: 'menu',
        path: '/sales/opportunity',
        component: 'sales/opportunity',
        icon: 'BulbOutlined',
        sort: 1,
        status: 1,
        perms: 'sales:opportunity'
      },
      {
        id: 8,
        parentId: 3,
        menuName: '合同管理',
        menuType: 'menu',
        path: '/sales/contract',
        component: 'sales/contract',
        icon: 'FileTextOutlined',
        sort: 2,
        status: 1,
        perms: 'sales:contract'
      }
    ]
  },
  {
    id: 4,
    parentId: 0,
    menuName: '系统管理',
    menuType: 'menu',
    path: '/system',
    component: 'Layout',
    icon: 'SettingOutlined',
    sort: 4,
    status: 1,
    perms: '',
    children: [
      {
        id: 9,
        parentId: 4,
        menuName: '用户管理',
        menuType: 'menu',
        path: '/system/user',
        component: 'system/user',
        icon: 'UserOutlined',
        sort: 1,
        status: 1,
        perms: 'system:user'
      },
      {
        id: 10,
        parentId: 4,
        menuName: '角色管理',
        menuType: 'menu',
        path: '/system/role',
        component: 'system/role',
        icon: 'SafetyCertificateOutlined',
        sort: 2,
        status: 1,
        perms: 'system:role'
      },
      {
        id: 11,
        parentId: 4,
        menuName: '菜单管理',
        menuType: 'menu',
        path: '/system/menu',
        component: 'system/menu',
        icon: 'MenuOutlined',
        sort: 3,
        status: 1,
        perms: 'system:menu'
      }
    ]
  }
])

const columns = [
  { title: '菜单名称', dataIndex: 'menuName', key: 'menuName', width: 200 },
  { title: '图标', dataIndex: 'icon', key: 'icon', width: 80 },
  { title: '类型', dataIndex: 'menuType', key: 'menuType', width: 80 },
  { title: '路由路径', dataIndex: 'path', key: 'path' },
  { title: '组件路径', dataIndex: 'component', key: 'component' },
  { title: '权限标识', dataIndex: 'perms', key: 'perms' },
  { title: '排序', dataIndex: 'sort', key: 'sort', width: 80 },
  { title: '状态', dataIndex: 'status', key: 'status', width: 80 },
  { title: '操作', key: 'action', width: 220 }
]

const handleAdd = () => {
  message.info('新增根菜单功能')
}

const handleAddChild = (record) => {
  message.info(`新增子菜单: ${record.menuName}`)
}

const handleEdit = (record) => {
  message.info(`编辑菜单: ${record.menuName}`)
}

const handleDelete = (record) => {
  message.success(`已删除菜单: ${record.menuName}`)
}
</script>
