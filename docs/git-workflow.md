# Git 工作流规范

本文档定义了项目的 Git 工作流规范，包括分支管理、Commit 规范和代码质量保障。

## 目录

- [工具配置](#工具配置)
- [分支策略](#分支策略)
- [Commit 规范](#commit-规范)
- [Husky 钩子](#husky-钩子)
- [代码审查](#代码审查)
- [发布流程](#发布流程)
- [最佳实践](#最佳实践)

---

## 工具配置

### 依赖项

```json
{
  "devDependencies": {
    "@commitlint/cli": "^20.3.0",
    "@commitlint/config-conventional": "^20.3.0",
    "husky": "^9.1.7",
    "lint-staged": "^16.2.7"
  }
}
```

### Commitlint 配置

```javascript
// commitlint.config.js
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat',     // 新功能
        'fix',      // 修复 bug
        'docs',     // 文档变更
        'style',    // 代码格式（不影响功能）
        'refactor', // 重构（既不是新增功能，也不是修复 bug）
        'perf',     // 性能优化
        'test',     // 测试相关
        'build',    // 构建系统或外部依赖变更
        'ci',       // CI 配置变更
        'chore',    // 其他杂项
        'revert'    // 回滚提交
      ]
    ],
    'subject-case': [0] // 关闭 subject 大小写检查
  }
}
```

### lint-staged 配置

```json
// package.json
{
  "lint-staged": {
    "*.{js,jsx,ts,tsx}": [
      "eslint --fix",
      "prettier --write"
    ],
    "*.{json,md,css}": [
      "prettier --write"
    ]
  }
}
```

---

## 分支策略

### 分支类型

| 分支 | 用途 | 命名规则 | 生命周期 |
|------|------|---------|---------|
| `main` | 生产分支 | - | 永久 |
| `develop` | 开发分支 | - | 永久 |
| `feature/*` | 功能开发 | `feature/功能名` | 临时 |
| `fix/*` | Bug 修复 | `fix/问题描述` | 临时 |
| `hotfix/*` | 紧急修复 | `hotfix/问题描述` | 临时 |
| `release/*` | 发布准备 | `release/版本号` | 临时 |

### 分支命名示例

```bash
# 功能分支
feature/user-authentication
feature/dashboard-charts
feature/i18n-support

# 修复分支
fix/login-validation
fix/sidebar-collapse

# 热修复分支
hotfix/security-vulnerability
hotfix/production-crash

# 发布分支
release/1.0.0
release/2.0.0-beta
```

### 分支工作流

```
main ─────────────────────────────────────────────────────→
       ↑                            ↑
       │ merge                      │ merge
       │                            │
develop ──┬────────────────┬────────┴──────────────────────→
          │                │
          │ checkout       │ merge
          ↓                ↑
feature/xxx ───────────────┘
```

---

## Commit 规范

### Commit 消息格式

```
<type>(<scope>): <subject>

[optional body]

[optional footer]
```

### Type 类型说明

| Type | 说明 | 示例 |
|------|------|------|
| `feat` | 新功能 | `feat(auth): 添加 OAuth 登录` |
| `fix` | Bug 修复 | `fix(form): 修复表单验证错误` |
| `docs` | 文档变更 | `docs: 更新 README` |
| `style` | 代码格式 | `style: 格式化代码` |
| `refactor` | 重构 | `refactor(api): 优化请求逻辑` |
| `perf` | 性能优化 | `perf(list): 添加虚拟滚动` |
| `test` | 测试相关 | `test(utils): 添加单元测试` |
| `build` | 构建相关 | `build: 升级 Vite 版本` |
| `ci` | CI 配置 | `ci: 添加 GitHub Actions` |
| `chore` | 其他杂项 | `chore: 更新依赖` |
| `revert` | 回滚 | `revert: 回滚 feat(xxx)` |

### Scope 范围

常用的 scope：

- `auth` - 认证相关
- `ui` - UI 组件
- `api` - API 相关
- `router` - 路由相关
- `store` - 状态管理
- `i18n` - 国际化
- `theme` - 主题相关
- `config` - 配置相关
- `deps` - 依赖相关

### Commit 示例

```bash
# 功能
feat(auth): 添加邮箱登录功能
feat(dashboard): 实现数据可视化图表
feat(i18n): 集成国际化功能并更新 Knip 配置

# 修复
fix(form): 修复表单提交时的验证错误
fix(sidebar): 修复移动端侧边栏折叠问题

# 文档
docs: 添加 API 文档
docs(readme): 更新安装说明

# 重构
refactor(api): 使用 Axios 实例替换 fetch
refactor(store): 重构认证状态管理

# 性能
perf(list): 使用虚拟列表优化长列表渲染
perf(bundle): 优化打包体积

# 测试
test(utils): 添加工具函数单元测试
test(auth): 添加登录流程集成测试

# 构建
build: 升级 Vite 到 v7
build(deps): 更新生产依赖

# 其他
chore: 清理未使用的代码
chore(lint): 更新 ESLint 配置
```

### 多行 Commit 消息

```bash
git commit -m "feat(auth): 添加双因素认证

- 支持 TOTP 验证器
- 添加备用验证码功能
- 更新登录流程

Closes #123"
```

---

## Husky 钩子

### 安装和初始化

```bash
# 安装 Husky
pnpm add -D husky

# 初始化
pnpm exec husky init
```

### pre-commit 钩子

```bash
# .husky/pre-commit
pnpm lint-staged
```

执行内容：
- 对暂存文件运行 ESLint 修复
- 对暂存文件运行 Prettier 格式化

### commit-msg 钩子

```bash
# .husky/commit-msg
pnpm exec commitlint --edit $1
```

执行内容：
- 验证 Commit 消息格式

### 钩子执行流程

```
git commit
    │
    ├──→ pre-commit (lint-staged)
    │         │
    │         ├──→ ESLint --fix
    │         └──→ Prettier --write
    │
    └──→ commit-msg (commitlint)
              │
              └──→ 验证消息格式
```

---

## 代码审查

### Pull Request 规范

#### PR 标题格式

```
<type>(<scope>): <description>
```

示例：
- `feat(auth): 添加 OAuth 登录`
- `fix(form): 修复表单验证问题`

#### PR 描述模板

```markdown
## 概述
简要描述这个 PR 做了什么

## 变更内容
- 变更 1
- 变更 2
- 变更 3

## 测试计划
- [ ] 单元测试通过
- [ ] 本地手动测试
- [ ] 相关功能未受影响

## 截图（如适用）
[添加截图]

## 相关 Issue
Closes #xxx
```

### 审查清单

**代码质量：**
- [ ] 代码符合项目规范
- [ ] 无明显的性能问题
- [ ] 无安全漏洞
- [ ] 适当的错误处理

**可维护性：**
- [ ] 代码可读性良好
- [ ] 适当的注释
- [ ] 无重复代码

**测试：**
- [ ] 有必要的测试覆盖
- [ ] 所有测试通过

**文档：**
- [ ] 必要的文档更新
- [ ] API 变更已文档化

---

## 发布流程

### 版本号规范

遵循语义化版本 (Semantic Versioning)：

```
MAJOR.MINOR.PATCH
```

| 版本类型 | 何时增加 | 示例 |
|---------|---------|------|
| MAJOR | 不兼容的 API 变更 | 1.0.0 → 2.0.0 |
| MINOR | 向后兼容的新功能 | 1.0.0 → 1.1.0 |
| PATCH | 向后兼容的 Bug 修复 | 1.0.0 → 1.0.1 |

### 发布步骤

```bash
# 1. 确保在 develop 分支并拉取最新代码
git checkout develop
git pull origin develop

# 2. 创建发布分支
git checkout -b release/1.0.0

# 3. 更新版本号
npm version 1.0.0

# 4. 运行测试
pnpm test
pnpm build

# 5. 合并到 main
git checkout main
git merge release/1.0.0

# 6. 打标签
git tag -a v1.0.0 -m "Release v1.0.0"

# 7. 推送
git push origin main --tags

# 8. 合并回 develop
git checkout develop
git merge main
git push origin develop

# 9. 删除发布分支
git branch -d release/1.0.0
```

---

## 最佳实践

### 1. 小而频繁的提交

```bash
# ✅ 推荐：每个提交专注于一件事
git commit -m "feat(auth): 添加登录表单组件"
git commit -m "feat(auth): 添加登录 API 调用"
git commit -m "feat(auth): 添加登录状态管理"

# ❌ 避免：大而杂的提交
git commit -m "feat(auth): 完成整个登录功能"
```

### 2. 有意义的提交消息

```bash
# ✅ 推荐：清晰描述变更
git commit -m "fix(form): 修复邮箱验证时的正则表达式错误"

# ❌ 避免：模糊的描述
git commit -m "fix bug"
git commit -m "update"
```

### 3. 在提交前检查

```bash
# 查看状态
git status

# 查看变更
git diff

# 暂存特定文件
git add src/components/button.tsx

# 交互式暂存
git add -p
```

### 4. 使用 rebase 保持历史整洁

```bash
# 在合并前 rebase 到最新的 develop
git checkout feature/my-feature
git rebase develop

# 交互式 rebase 整理提交
git rebase -i HEAD~3
```

### 5. 不要提交敏感信息

```bash
# 确保 .gitignore 包含
.env
.env.local
*.pem
credentials.json
```

### 6. 定期同步远程分支

```bash
# 获取远程更新
git fetch origin

# 拉取并 rebase
git pull --rebase origin develop
```

---

## 常见问题

### Q: 如何修改最后一次提交？

```bash
# 修改提交消息
git commit --amend -m "新的提交消息"

# 添加遗漏的文件
git add forgotten-file.ts
git commit --amend --no-edit
```

### Q: 如何撤销提交？

```bash
# 撤销提交但保留更改
git reset --soft HEAD~1

# 撤销提交和暂存
git reset HEAD~1

# 完全撤销（慎用）
git reset --hard HEAD~1
```

### Q: 如何解决合并冲突？

```bash
# 1. 查看冲突文件
git status

# 2. 手动解决冲突

# 3. 标记为已解决
git add <resolved-files>

# 4. 完成合并
git commit
```

### Q: 如何清理本地分支？

```bash
# 删除已合并的本地分支
git branch -d feature/old-feature

# 强制删除未合并的分支
git branch -D feature/abandoned

# 删除远程已删除的本地追踪分支
git fetch --prune
```

### Q: Commit 消息格式验证失败？

确保消息符合规范：

```bash
# ✅ 正确格式
git commit -m "feat(auth): 添加登录功能"

# ❌ 错误格式
git commit -m "添加登录功能"     # 缺少类型
git commit -m "Feat: 添加功能"   # 类型应小写
git commit -m "feat: 添加"       # 描述太短
```

### Q: lint-staged 执行失败？

```bash
# 查看具体错误
pnpm lint-staged --debug

# 手动修复
pnpm lint
pnpm format

# 跳过钩子（紧急情况）
git commit --no-verify -m "feat: urgent fix"
```
