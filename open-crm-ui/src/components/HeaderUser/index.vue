<template>
  <a-dropdown :trigger="['click']">
    <div class="user-info">
      <a-avatar :size="32" :src="userStore.userInfo.avatar">
        <template #icon><UserOutlined /></template>
      </a-avatar>
      <span style="margin-left: 8px">{{ userStore.userInfo.nickname || userStore.userInfo.username }}</span>
      <DownOutlined style="margin-left: 4px; font-size: 12px" />
    </div>
    <template #overlay>
      <a-menu>
        <a-menu-item key="setting" @click="showSettingModal = true">
          <div class="user-dropdown-item">
            <SettingOutlined />
            <span>用户设置</span>
          </div>
        </a-menu-item>
        <a-menu-divider />
        <a-menu-item key="logout" @click="handleLogout">
          <div class="user-dropdown-item">
            <LogoutOutlined />
            <span>退出登录</span>
          </div>
        </a-menu-item>
      </a-menu>
    </template>
  </a-dropdown>

  <a-modal
    v-model:open="showSettingModal"
    title="用户设置"
    :footer="null"
    width="500px"
  >
    <a-descriptions :column="1" bordered>
      <a-descriptions-item label="用户名">
        {{ userStore.userInfo.username }}
      </a-descriptions-item>
      <a-descriptions-item label="昵称">
        {{ userStore.userInfo.nickname || '-' }}
      </a-descriptions-item>
      <a-descriptions-item label="邮箱">
        {{ userStore.userInfo.email || '-' }}
      </a-descriptions-item>
      <a-descriptions-item label="手机号">
        {{ userStore.userInfo.phone || '-' }}
      </a-descriptions-item>
      <a-descriptions-item label="角色">
        <a-tag v-for="role in userStore.userInfo.roles" :key="role" color="blue">
          {{ role }}
        </a-tag>
      </a-descriptions-item>
    </a-descriptions>
  </a-modal>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
import { 
  UserOutlined, 
  DownOutlined, 
  SettingOutlined, 
  LogoutOutlined 
} from '@ant-design/icons-vue'
import { useUserStore } from '@/store/modules/user'

const router = useRouter()
const userStore = useUserStore()

const showSettingModal = ref(false)

const handleLogout = async () => {
  await userStore.logout()
  message.success('已退出登录')
  router.push('/login')
}
</script>
