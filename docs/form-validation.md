# 表单与验证规范

本文档定义了表单开发规范，包括 React Hook Form 和 Zod 的使用规范。

## 目录

- [技术栈](#技术栈)
- [Schema 定义规范](#schema-定义规范)
- [表单组件结构](#表单组件结构)
- [表单字段组件](#表单字段组件)
- [验证规则](#验证规则)
- [错误处理](#错误处理)
- [最佳实践](#最佳实践)

---

## 技术栈

| 库 | 用途 |
|----|----|
| React Hook Form | 表单状态管理 |
| Zod | Schema 验证 |
| @hookform/resolvers | Zod 与 RHF 集成 |
| Shadcn UI Form | 表单 UI 组件 |

---

## Schema 定义规范

### 基础 Schema

```typescript
// src/features/users/data/schema.ts
import { z } from 'zod'

export const userSchema = z.object({
  id: z.string(),
  name: z.string().min(2, '名称至少需要 2 个字符'),
  email: z.string().email('请输入有效的邮箱地址'),
  role: z.enum(['admin', 'user', 'guest']),
  status: z.enum(['active', 'inactive'])
})

export type User = z.infer<typeof userSchema>
```

### 表单 Schema（创建/更新）

```typescript
// 创建表单 Schema（排除 id）
export const createUserSchema = userSchema.omit({ id: true })
export type CreateUserInput = z.infer<typeof createUserSchema>

// 更新表单 Schema（所有字段可选）
export const updateUserSchema = userSchema.partial()
export type UpdateUserInput = z.infer<typeof updateUserSchema>
```

### 复杂 Schema 示例

```typescript
const profileFormSchema = z.object({
  // 字符串验证
  username: z
    .string('请输入用户名')
    .min(2, '用户名至少需要 2 个字符')
    .max(30, '用户名不能超过 30 个字符'),

  // 邮箱验证（带自定义错误）
  email: z.email({
    error: (iss) =>
      iss.input === undefined ? '请选择要显示的邮箱' : undefined
  }),

  // 文本区域
  bio: z.string().max(160, '简介不能超过 160 个字符').min(4, '简介至少需要 4 个字符'),

  // 数组字段
  urls: z
    .array(
      z.object({
        value: z.url('请输入有效的 URL')
      })
    )
    .optional(),

  // 可选字段
  phone: z.string().optional(),

  // 布尔值
  notifications: z.boolean().default(true),

  // 枚举
  theme: z.enum(['light', 'dark', 'system']).default('system')
})

type ProfileFormValues = z.infer<typeof profileFormSchema>
```

### Schema 组合

```typescript
// 基础 Schema
const addressSchema = z.object({
  street: z.string(),
  city: z.string(),
  country: z.string()
})

// 扩展 Schema
const userWithAddressSchema = userSchema.extend({
  address: addressSchema
})

// 合并 Schema
const fullUserSchema = userSchema.merge(addressSchema)

// 嵌套 Schema
const orderSchema = z.object({
  id: z.string(),
  user: userSchema,
  items: z.array(itemSchema)
})
```

---

## 表单组件结构

### 基础表单结构

```tsx
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'

const formSchema = z.object({
  username: z.string().min(2).max(30),
  email: z.string().email()
})

type FormValues = z.infer<typeof formSchema>

export function UserForm() {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: '',
      email: ''
    }
  })

  const onSubmit = (data: FormValues) => {
    console.log(data)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-8'>
        <FormField
          control={form.control}
          name='username'
          render={({ field }) => (
            <FormItem>
              <FormLabel>用户名</FormLabel>
              <FormControl>
                <Input placeholder='请输入用户名' {...field} />
              </FormControl>
              <FormDescription>
                这是您的公开显示名称。
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name='email'
          render={({ field }) => (
            <FormItem>
              <FormLabel>邮箱</FormLabel>
              <FormControl>
                <Input type='email' placeholder='example@email.com' {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type='submit'>提交</Button>
      </form>
    </Form>
  )
}
```

### 完整表单示例（来自项目）

```tsx
// src/features/settings/profile/profile-form.tsx
import { z } from 'zod'
import { useFieldArray, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from '@tanstack/react-router'
import { showSubmittedData } from '@/lib/show-submitted-data'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'

const profileFormSchema = z.object({
  username: z
    .string('请输入用户名')
    .min(2, '用户名至少需要 2 个字符')
    .max(30, '用户名不能超过 30 个字符'),
  email: z.email({
    error: (iss) =>
      iss.input === undefined ? '请选择要显示的邮箱' : undefined
  }),
  bio: z.string().max(160).min(4),
  urls: z
    .array(
      z.object({
        value: z.url('请输入有效的 URL')
      })
    )
    .optional()
})

type ProfileFormValues = z.infer<typeof profileFormSchema>

const defaultValues: Partial<ProfileFormValues> = {
  bio: 'I own a computer.',
  urls: [
    { value: 'https://shadcn.com' },
    { value: 'http://twitter.com/shadcn' }
  ]
}

export function ProfileForm() {
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues,
    mode: 'onChange'
  })

  const { fields, append } = useFieldArray({
    name: 'urls',
    control: form.control
  })

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit((data) => showSubmittedData(data))}
        className='space-y-8'
      >
        {/* 文本输入 */}
        <FormField
          control={form.control}
          name='username'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder='shadcn' {...field} />
              </FormControl>
              <FormDescription>
                This is your public display name. It can be your real name or a
                pseudonym. You can only change this once every 30 days.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* 选择器 */}
        <FormField
          control={form.control}
          name='email'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder='Select a verified email to display' />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value='m@example.com'>m@example.com</SelectItem>
                  <SelectItem value='m@google.com'>m@google.com</SelectItem>
                  <SelectItem value='m@support.com'>m@support.com</SelectItem>
                </SelectContent>
              </Select>
              <FormDescription>
                You can manage verified email addresses in your{' '}
                <Link to='/'>email settings</Link>.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* 文本区域 */}
        <FormField
          control={form.control}
          name='bio'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Bio</FormLabel>
              <FormControl>
                <Textarea
                  placeholder='Tell us a little bit about yourself'
                  className='resize-none'
                  {...field}
                />
              </FormControl>
              <FormDescription>
                You can <span>@mention</span> other users and organizations.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* 动态字段数组 */}
        <div>
          {fields.map((field, index) => (
            <FormField
              control={form.control}
              key={field.id}
              name={`urls.${index}.value`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className={cn(index !== 0 && 'sr-only')}>
                    URLs
                  </FormLabel>
                  <FormDescription className={cn(index !== 0 && 'sr-only')}>
                    Add links to your website, blog, or social media profiles.
                  </FormDescription>
                  <FormControl className={cn(index !== 0 && 'mt-1.5')}>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          ))}
          <Button
            type='button'
            variant='outline'
            size='sm'
            className='mt-2'
            onClick={() => append({ value: '' })}
          >
            Add URL
          </Button>
        </div>

        <Button type='submit'>Update profile</Button>
      </form>
    </Form>
  )
}
```

---

## 表单字段组件

### 文本输入

```tsx
<FormField
  control={form.control}
  name='name'
  render={({ field }) => (
    <FormItem>
      <FormLabel>名称</FormLabel>
      <FormControl>
        <Input placeholder='请输入名称' {...field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>
```

### 密码输入

```tsx
import { PasswordInput } from '@/components/password-input'

<FormField
  control={form.control}
  name='password'
  render={({ field }) => (
    <FormItem>
      <FormLabel>密码</FormLabel>
      <FormControl>
        <PasswordInput placeholder='请输入密码' {...field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>
```

### 选择器

```tsx
<FormField
  control={form.control}
  name='role'
  render={({ field }) => (
    <FormItem>
      <FormLabel>角色</FormLabel>
      <Select onValueChange={field.onChange} defaultValue={field.value}>
        <FormControl>
          <SelectTrigger>
            <SelectValue placeholder='选择角色' />
          </SelectTrigger>
        </FormControl>
        <SelectContent>
          <SelectItem value='admin'>管理员</SelectItem>
          <SelectItem value='user'>用户</SelectItem>
          <SelectItem value='guest'>访客</SelectItem>
        </SelectContent>
      </Select>
      <FormMessage />
    </FormItem>
  )}
/>
```

### 复选框

```tsx
<FormField
  control={form.control}
  name='terms'
  render={({ field }) => (
    <FormItem className='flex flex-row items-start space-x-3 space-y-0'>
      <FormControl>
        <Checkbox
          checked={field.value}
          onCheckedChange={field.onChange}
        />
      </FormControl>
      <div className='space-y-1 leading-none'>
        <FormLabel>接受服务条款</FormLabel>
        <FormDescription>
          您同意我们的服务条款和隐私政策。
        </FormDescription>
      </div>
    </FormItem>
  )}
/>
```

### 开关

```tsx
<FormField
  control={form.control}
  name='notifications'
  render={({ field }) => (
    <FormItem className='flex flex-row items-center justify-between rounded-lg border p-4'>
      <div className='space-y-0.5'>
        <FormLabel className='text-base'>邮件通知</FormLabel>
        <FormDescription>
          接收关于账户活动的邮件通知。
        </FormDescription>
      </div>
      <FormControl>
        <Switch
          checked={field.value}
          onCheckedChange={field.onChange}
        />
      </FormControl>
    </FormItem>
  )}
/>
```

### 日期选择器

```tsx
import { DatePicker } from '@/components/date-picker'

<FormField
  control={form.control}
  name='birthday'
  render={({ field }) => (
    <FormItem className='flex flex-col'>
      <FormLabel>出生日期</FormLabel>
      <DatePicker
        date={field.value}
        onDateChange={field.onChange}
      />
      <FormMessage />
    </FormItem>
  )}
/>
```

### 单选组

```tsx
<FormField
  control={form.control}
  name='type'
  render={({ field }) => (
    <FormItem className='space-y-3'>
      <FormLabel>通知类型</FormLabel>
      <FormControl>
        <RadioGroup
          onValueChange={field.onChange}
          defaultValue={field.value}
          className='flex flex-col space-y-1'
        >
          <FormItem className='flex items-center space-x-3 space-y-0'>
            <FormControl>
              <RadioGroupItem value='all' />
            </FormControl>
            <FormLabel className='font-normal'>全部通知</FormLabel>
          </FormItem>
          <FormItem className='flex items-center space-x-3 space-y-0'>
            <FormControl>
              <RadioGroupItem value='mentions' />
            </FormControl>
            <FormLabel className='font-normal'>仅@提及</FormLabel>
          </FormItem>
          <FormItem className='flex items-center space-x-3 space-y-0'>
            <FormControl>
              <RadioGroupItem value='none' />
            </FormControl>
            <FormLabel className='font-normal'>关闭通知</FormLabel>
          </FormItem>
        </RadioGroup>
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>
```

---

## 验证规则

### 常用验证方法

```typescript
const schema = z.object({
  // 字符串
  name: z.string().min(1, '必填'),
  username: z.string().min(2).max(30),
  email: z.string().email('无效的邮箱格式'),
  url: z.url('无效的 URL'),

  // 数字
  age: z.number().min(18, '必须年满 18 岁'),
  price: z.number().positive('价格必须为正数'),

  // 布尔
  terms: z.boolean().refine((val) => val === true, {
    message: '必须接受服务条款'
  }),

  // 枚举
  role: z.enum(['admin', 'user', 'guest']),

  // 可选
  phone: z.string().optional(),

  // 带默认值
  notifications: z.boolean().default(true),

  // 可空
  description: z.string().nullable(),

  // 数组
  tags: z.array(z.string()).min(1, '至少选择一个标签'),

  // 条件验证
  password: z.string().min(8),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: '密码不匹配',
  path: ['confirmPassword']
})
```

### 自定义验证

```typescript
// 自定义验证规则
const phoneSchema = z.string().refine(
  (val) => /^1[3-9]\d{9}$/.test(val),
  { message: '请输入有效的手机号码' }
)

// 异步验证
const usernameSchema = z.string().refine(
  async (val) => {
    const exists = await checkUsernameExists(val)
    return !exists
  },
  { message: '用户名已存在' }
)
```

### 条件字段

```typescript
const schema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('email'),
    email: z.string().email()
  }),
  z.object({
    type: z.literal('phone'),
    phone: z.string().min(10)
  })
])
```

---

## 错误处理

### 表单级错误

```tsx
function MyForm() {
  const form = useForm({
    resolver: zodResolver(schema)
  })

  const onSubmit = async (data: FormValues) => {
    try {
      await submitForm(data)
    } catch (error) {
      // 设置根级错误
      form.setError('root', {
        message: '提交失败，请稍后重试'
      })

      // 或设置特定字段错误
      form.setError('email', {
        message: '该邮箱已被注册'
      })
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        {/* 显示根级错误 */}
        {form.formState.errors.root && (
          <Alert variant='destructive'>
            {form.formState.errors.root.message}
          </Alert>
        )}
        {/* 表单字段 */}
      </form>
    </Form>
  )
}
```

### 服务端错误处理

```typescript
import { handleServerError } from '@/lib/handle-server-error'

const onSubmit = async (data: FormValues) => {
  try {
    await api.createUser(data)
    toast.success('创建成功')
  } catch (error) {
    handleServerError(error)
  }
}
```

```typescript
// src/lib/handle-server-error.ts
import { AxiosError } from 'axios'
import { toast } from 'sonner'

export function handleServerError(error: unknown) {
  let errMsg = 'Something went wrong!'

  if (
    error &&
    typeof error === 'object' &&
    'status' in error &&
    Number(error.status) === 204
  ) {
    errMsg = 'Content not found.'
  }

  if (error instanceof AxiosError) {
    errMsg = error.response?.data.title
  }

  toast.error(errMsg)
}
```

---

## 最佳实践

### 1. Schema 和类型放在一起

```typescript
// ✅ 推荐：在同一文件定义 Schema 和类型
// src/features/users/data/schema.ts
export const userSchema = z.object({
  id: z.string(),
  name: z.string()
})

export type User = z.infer<typeof userSchema>
```

### 2. 使用 mode 配置验证时机

```typescript
const form = useForm({
  resolver: zodResolver(schema),
  mode: 'onChange',     // 输入时验证
  // mode: 'onBlur',    // 失焦时验证
  // mode: 'onSubmit',  // 提交时验证（默认）
  // mode: 'all',       // 全部时机
})
```

### 3. 默认值必须完整

```typescript
// ✅ 推荐：提供完整的默认值
const form = useForm<FormValues>({
  resolver: zodResolver(schema),
  defaultValues: {
    username: '',
    email: '',
    role: 'user'
  }
})

// ❌ 避免：部分默认值可能导致受控/非受控警告
const form = useForm<FormValues>({
  resolver: zodResolver(schema),
  defaultValues: {
    username: ''
    // 缺少 email 和 role
  }
})
```

### 4. 表单重置

```typescript
// 重置为默认值
form.reset()

// 重置为特定值
form.reset({
  username: 'new-user',
  email: 'new@email.com'
})

// 编辑模式：设置初始值
useEffect(() => {
  if (user) {
    form.reset({
      username: user.name,
      email: user.email
    })
  }
}, [user])
```

### 5. 表单提交状态

```tsx
function MyForm() {
  const form = useForm()

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      {/* 表单字段 */}
      <Button
        type='submit'
        disabled={form.formState.isSubmitting}
      >
        {form.formState.isSubmitting ? '提交中...' : '提交'}
      </Button>
    </form>
  )
}
```

### 6. 监听字段变化

```typescript
// 监听单个字段
const username = form.watch('username')

// 监听多个字段
const [username, email] = form.watch(['username', 'email'])

// 监听所有字段
const allValues = form.watch()

// 使用 useEffect 响应变化
useEffect(() => {
  const subscription = form.watch((value, { name }) => {
    console.log('Field changed:', name, value)
  })
  return () => subscription.unsubscribe()
}, [form])
```

---

## 常见问题

### Q: 表单值不更新？

确保使用 `field.onChange` 而不是自定义 handler：

```tsx
// ✅ 正确
<Input {...field} />

// ❌ 错误
<Input value={field.value} onChange={(e) => setCustomValue(e.target.value)} />
```

### Q: 如何处理受控组件？

对于不支持 `ref` 的组件，使用 `Controller`：

```tsx
import { Controller } from 'react-hook-form'

<Controller
  control={form.control}
  name='date'
  render={({ field }) => (
    <DatePicker
      date={field.value}
      onDateChange={field.onChange}
    />
  )}
/>
```

### Q: 动态字段验证失败？

使用 `useFieldArray` 并确保 key 使用 `field.id`：

```tsx
const { fields, append, remove } = useFieldArray({
  control: form.control,
  name: 'items'
})

{fields.map((field, index) => (
  <div key={field.id}> {/* 使用 field.id 而不是 index */}
    <FormField
      name={`items.${index}.name`}
      // ...
    />
  </div>
))}
```
