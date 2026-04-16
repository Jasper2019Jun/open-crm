<template>
  <a-layout class="layout-container">
    <a-layout-sider
      v-model:collapsed="collapsed"
      :collapsible="true"
      :trigger="null"
      :width="240"
      theme="dark"
      class="layout-sidebar"
    >
      <div :class="['logo', collapsed ? 'logo-collapsed' : '']">
        <template v-if="!collapsed">Open CRM</template>
        <template v-else>CRM</template>
      </div>
      <SidebarMenu :menus="userStore.userInfo.menus" :collapsed="collapsed" />
    </a-layout-sider>
    <a-layout>
      <a-layout-header class="layout-header">
        <div class="header-left">
          <div class="layout-sider-trigger" @click="collapsed = !collapsed">
            <MenuUnfoldOutlined v-if="collapsed" />
            <MenuFoldOutlined v-else />
          </div>
        </div>
        <div class="header-right">
          <HeaderUser />
        </div>
      </a-layout-header>
      <a-layout-content class="page-container">
        <router-view />
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<script setup>
import { ref } from 'vue'
import { MenuUnfoldOutlined, MenuFoldOutlined } from '@ant-design/icons-vue'
import { useUserStore } from '@/store/modules/user'
import SidebarMenu from '@/components/SidebarMenu/index.vue'
import HeaderUser from '@/components/HeaderUser/index.vue'

const userStore = useUserStore()
const collapsed = ref(false)
</script>
