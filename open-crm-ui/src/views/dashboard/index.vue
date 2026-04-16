<template>
  <div class="page-card">
    <a-row :gutter="16">
      <a-col :span="6">
        <a-card>
          <a-statistic title="客户总数" :value="1256" :value-style="{ color: '#3f8600' }">
            <template #prefix><ArrowUpOutlined /></template>
            <template #suffix>
              <span style="color: #3f8600">12%</span>
            </template>
          </a-statistic>
        </a-card>
      </a-col>
      <a-col :span="6">
        <a-card>
          <a-statistic title="跟进中" :value="432" :value-style="{ color: '#1890ff' }">
            <template #prefix><ClockCircleOutlined /></template>
          </a-statistic>
        </a-card>
      </a-col>
      <a-col :span="6">
        <a-card>
          <a-statistic title="本月成交" :value="89" :value-style="{ color: '#ff4d4f' }">
            <template #prefix><CheckCircleOutlined /></template>
            <template #suffix>单</template>
          </a-statistic>
        </a-card>
      </a-col>
      <a-col :span="6">
        <a-card>
          <a-statistic title="本月业绩" :value="2568000" :precision="2" :value-style="{ color: '#722ed1' }">
            <template #prefix>¥</template>
          </a-statistic>
        </a-card>
      </a-col>
    </a-row>

    <a-row :gutter="16" style="margin-top: 24px">
      <a-col :span="16">
        <a-card title="最近跟进">
          <a-table :columns="columns" :data-source="data" :pagination="false" size="small">
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'action'">
                <a-space>
                  <a>查看</a>
                  <a>跟进</a>
                </a-space>
              </template>
              <template v-if="column.key === 'status'">
                <a-tag :color="record.status === '跟进中' ? 'blue' : 'green'">
                  {{ record.status }}
                </a-tag>
              </template>
            </template>
          </a-table>
        </a-card>
      </a-col>
      <a-col :span="8">
        <a-card title="待办事项">
          <a-list :data-source="todos" :split="false">
            <template #renderItem="{ item }">
              <a-list-item>
                <a-list-item-meta>
                  <template #title>
                    <a-checkbox v-model:checked="item.done">{{ item.title }}</a-checkbox>
                  </template>
                  <template #description>
                    <span style="color: #999">{{ item.deadline }}</span>
                  </template>
                </a-list-item-meta>
              </a-list-item>
            </template>
          </a-list>
        </a-card>
      </a-col>
    </a-row>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { 
  ArrowUpOutlined, 
  ClockCircleOutlined, 
  CheckCircleOutlined 
} from '@ant-design/icons-vue'

const columns = [
  { title: '客户名称', dataIndex: 'name', key: 'name' },
  { title: '联系人', dataIndex: 'contact', key: 'contact' },
  { title: '跟进时间', dataIndex: 'followTime', key: 'followTime' },
  { title: '状态', dataIndex: 'status', key: 'status' },
  { title: '操作', key: 'action' }
]

const data = [
  { key: '1', name: '阿里巴巴科技有限公司', contact: '马云', followTime: '2024-01-15 10:30', status: '跟进中' },
  { key: '2', name: '腾讯科技有限公司', contact: '马化腾', followTime: '2024-01-15 09:00', status: '已成交' },
  { key: '3', name: '百度在线网络技术有限公司', contact: '李彦宏', followTime: '2024-01-14 16:20', status: '跟进中' },
  { key: '4', name: '字节跳动科技有限公司', contact: '张一鸣', followTime: '2024-01-14 14:00', status: '跟进中' },
  { key: '5', name: '京东集团股份有限公司', contact: '刘强东', followTime: '2024-01-13 11:15', status: '已成交' }
]

const todos = ref([
  { title: '跟进阿里巴巴客户', deadline: '今天 14:00', done: false },
  { title: '准备腾讯合同', deadline: '明天 10:00', done: false },
  { title: '提交月度报告', deadline: '本周五', done: true },
  { title: '客户回访', deadline: '下周一', done: false }
])
</script>
