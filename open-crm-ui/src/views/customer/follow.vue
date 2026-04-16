<template>
  <div class="page-card">
    <a-card>
      <template #title>客户跟进</template>
      <template #extra>
        <a-space>
          <a-select v-model:value="customerFilter" placeholder="选择客户" style="width: 180px" allow-clear>
            <a-select-option value="1">阿里巴巴科技有限公司</a-select-option>
            <a-select-option value="2">腾讯科技有限公司</a-select-option>
            <a-select-option value="3">百度在线网络技术有限公司</a-select-option>
          </a-select>
          <a-button type="primary" @click="handleAddFollow">
            <PlusOutlined />
            新增跟进
          </a-button>
        </a-space>
      </template>
      <a-timeline>
        <a-timeline-item color="green">
          <a-card size="small" style="margin-bottom: 8px">
            <template #title>
              <a-space>
                <span>阿里巴巴科技有限公司</span>
                <a-tag color="green">已成交</a-tag>
              </a-space>
            </template>
            <template #extra>2024-01-15 14:30</template>
            <p><strong>跟进方式：</strong>电话沟通</p>
            <p><strong>跟进内容：</strong>客户对产品方案非常满意，已确认合同细节，预计本周内签约。</p>
            <p><strong>跟进人：</strong>管理员</p>
            <template #actions>
              <a-space>
                <a>编辑</a>
                <a-divider type="vertical" />
                <a>删除</a>
              </a-space>
            </template>
          </a-card>
        </a-timeline-item>
        <a-timeline-item color="blue">
          <a-card size="small" style="margin-bottom: 8px">
            <template #title>
              <a-space>
                <span>腾讯科技有限公司</span>
                <a-tag color="blue">跟进中</a-tag>
              </a-space>
            </template>
            <template #extra>2024-01-15 10:00</template>
            <p><strong>跟进方式：</strong>上门拜访</p>
            <p><strong>跟进内容：</strong>与客户技术团队对接，演示系统功能。客户提出一些定制化需求，需要技术评估。</p>
            <p><strong>跟进人：</strong>管理员</p>
            <p><strong>下次跟进时间：</strong>2024-01-18 09:00</p>
            <template #actions>
              <a-space>
                <a>编辑</a>
                <a-divider type="vertical" />
                <a>删除</a>
              </a-space>
            </template>
          </a-card>
        </a-timeline-item>
        <a-timeline-item color="orange">
          <a-card size="small" style="margin-bottom: 8px">
            <template #title>
              <a-space>
                <span>百度在线网络技术有限公司</span>
                <a-tag color="orange">待跟进</a-tag>
              </a-space>
            </template>
            <template #extra>2024-01-14 16:20</template>
            <p><strong>跟进方式：</strong>邮件</p>
            <p><strong>跟进内容：</strong>发送产品资料和报价单，客户表示需要内部讨论后回复。</p>
            <p><strong>跟进人：</strong>管理员</p>
            <p><strong>下次跟进时间：</strong>2024-01-16 10:00</p>
            <template #actions>
              <a-space>
                <a>编辑</a>
                <a-divider type="vertical" />
                <a>删除</a>
              </a-space>
            </template>
          </a-card>
        </a-timeline-item>
      </a-timeline>
    </a-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { PlusOutlined } from '@ant-design/icons-vue'
import { message } from 'ant-design-vue'

const customerFilter = ref(undefined)

const handleAddFollow = () => {
  message.info('新增跟进记录')
}
</script>
