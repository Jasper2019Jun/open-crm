import { defineStore } from 'pinia'
import { login, logout, getUserInfo } from '@/api/user'
import { getToken, setToken, removeToken } from '@/utils/auth'

export const useUserStore = defineStore('user', {
  state: () => ({
    token: getToken(),
    userInfo: {
      id: null,
      username: '',
      nickname: '',
      avatar: '',
      email: '',
      phone: '',
      roles: [],
      permissions: [],
      menus: []
    }
  }),

  actions: {
    async login(loginForm) {
      const res = await login(loginForm)
      if (res.code === 200) {
        this.token = res.data.token
        setToken(res.data.token)
        return res
      }
      throw new Error(res.message)
    },

    async getUserInfo() {
      const res = await getUserInfo()
      if (res.code === 200) {
        this.userInfo = res.data
        return res
      }
      throw new Error(res.message)
    },

    async logout() {
      try {
        await logout()
      } catch (e) {
        console.error(e)
      }
      this.token = ''
      this.userInfo = {
        id: null,
        username: '',
        nickname: '',
        avatar: '',
        email: '',
        phone: '',
        roles: [],
        permissions: [],
        menus: []
      }
      removeToken()
    }
  }
})
