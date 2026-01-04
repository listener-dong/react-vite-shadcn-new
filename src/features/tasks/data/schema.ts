import { z } from 'zod'

// 这里保持简单的非关系型 schema
// 实际项目中，你会有针对数据模型的 schema
export const taskSchema = z.object({
  id: z.string(),
  title: z.string(),
  status: z.string(),
  label: z.string(),
  priority: z.string()
})

export type Task = z.infer<typeof taskSchema>
