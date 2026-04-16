<template>
  <a-menu
    v-model:selectedKeys="selectedKeys"
    v-model:openKeys="openKeys"
    mode="inline"
    theme="dark"
    :inline-collapsed="collapsed"
  >
    <template v-for="menu in menus" :key="menu.id">
      <template v-if="menu.children && menu.children.length > 0">
        <a-sub-menu :key="menu.id">
          <template #icon>
            <component :is="getIcon(menu.icon)" />
          </template>
          <template #title>{{ menu.menuName }}</template>
          <a-menu-item
            v-for="child in menu.children"
            :key="child.id"
            @click="handleMenuClick(child)"
          >
            <template #icon v-if="child.icon">
              <component :is="getIcon(child.icon)" />
            </template>
            {{ child.menuName }}
          </a-menu-item>
        </a-sub-menu>
      </template>
      <template v-else>
        <a-menu-item :key="menu.id" @click="handleMenuClick(menu)">
          <template #icon>
            <component :is="getIcon(menu.icon)" />
          </template>
          {{ menu.menuName }}
        </a-menu-item>
      </template>
    </template>
  </a-menu>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import {
  HomeOutlined,
  TeamOutlined,
  ShoppingOutlined,
  SettingOutlined,
  UnorderedListOutlined,
  CommentOutlined,
  BulbOutlined,
  FileTextOutlined,
  UserOutlined,
  SafetyCertificateOutlined,
  MenuOutlined
} from '@ant-design/icons-vue'

const props = defineProps({
  menus: {
    type: Array,
    default: () => []
  },
  collapsed: {
    type: Boolean,
    default: false
  }
})

const router = useRouter()
const route = useRoute()

const selectedKeys = ref([])
const openKeys = ref([])

const iconMap = {
  HomeOutlined,
  TeamOutlined,
  ShoppingOutlined,
  SettingOutlined,
  UnorderedListOutlined,
  CommentOutlined,
  BulbOutlined,
  FileTextOutlined,
  UserOutlined,
  SafetyCertificateOutlined,
  MenuOutlined
}

const getIcon = (iconName) => {
  return iconMap[iconName] || HomeOutlined
}

const findParentMenuId = (menus, path) => {
  for (const menu of menus) {
    if (menu.path === path) {
      return menu.parentId || null
    }
    if (menu.children && menu.children.length > 0) {
      const parentId = findParentMenuId(menu.children, path)
      if (parentId !== null) {
        return parentId
      }
    }
  }
  return null
}

const findMenuIdByPath = (menus, path) => {
  for (const menu of menus) {
    if (menu.path === path) {
      return menu.id
    }
    if (menu.children && menu.children.length > 0) {
      const menuId = findMenuIdByPath(menu.children, path)
      if (menuId !== null) {
        return menuId
      }
    }
  }
  return null
}

const handleMenuClick = (menu) => {
  if (menu.path) {
    router.push(menu.path)
  }
}

watch(
  () => route.path,
  (newPath) => {
    const menuId = findMenuIdByPath(props.menus, newPath)
    if (menuId) {
      selectedKeys.value = [String(menuId)]
      const parentId = findParentMenuId(props.menus, newPath)
      if (parentId) {
        openKeys.value = [String(parentId)]
      }
    }
  },
  { immediate: true }
)
</script>
