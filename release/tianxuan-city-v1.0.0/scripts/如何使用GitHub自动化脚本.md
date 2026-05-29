# GitHub 自动化脚本使用指南

> 一键把项目初始化为 Git 仓库并推送到你的 GitHub 账户。

---

## 📦 文件清单

| 文件 | 作用 |
|------|------|
| `Init-GitHubRepo.ps1` | 主脚本（PowerShell） |
| `Init-GitHubRepo.config.json` | 配置文件（仓库名、描述、是否私有等） |
| `如何使用GitHub自动化脚本.md` | 你正在看的这份指南 |

---

## 🔑 准备工作（只需做一次）

### 第 1 步：生成 GitHub Personal Access Token (PAT)

1. 登录 GitHub：https://github.com/login
2. 打开此链接生成 PAT：https://github.com/settings/tokens/new
3. 配置 Token：
   - **Note**：填 `项目自动化部署`（随便写，方便识别）
   - **Expiration**：30 天 / 90 天 / 无期限（推荐 90 天）
   - **Scopes**（权限）：**只勾选** `repo` 这一项（包含完整仓库操作权限）
4. 点击底部 **Generate token**
5. 复制生成的 token（形如 `ghp_xxxxxxxxxxxxxxxxxxxx`），**只显示一次，关闭页面就丢失！**

> ⚠️ Token 等同密码，**不要发给任何人**、**不要提交到 Git**。

### 第 2 步（可选）：保存 Token 到环境变量

每次运行都要输入太烦，可以保存到环境变量：

```powershell
# 临时（仅当前 PowerShell 窗口）
$env:GITHUB_TOKEN = "ghp_你的token"

# 永久（用户级别，重启后仍有效）
[System.Environment]::SetEnvironmentVariable('GITHUB_TOKEN', 'ghp_你的token', 'User')
```

> 设置永久后，**关闭当前 PowerShell 重新打开**才生效。

---

## 🚀 使用方法

### 方式 1：默认配置（推荐）

```powershell
# 进入项目目录
cd c:\Users\v_falgan\Desktop\AI\kao\kao\kao\release\tianxuan-city-v1.0.0

# 运行脚本（首次需要带 -ExecutionPolicy Bypass）
powershell -ExecutionPolicy Bypass -File Init-GitHubRepo.ps1
```

脚本会读取 `Init-GitHubRepo.config.json` 里的配置自动执行。

### 方式 2：通过参数覆盖配置

```powershell
# 自定义仓库名
.\Init-GitHubRepo.ps1 -RepoName "my-tianxuan-city" -Private $true

# 指定 token（也可以从环境变量读取）
.\Init-GitHubRepo.ps1 -Token "ghp_xxxxx"

# 不交互（CI/CD 场景）
.\Init-GitHubRepo.ps1 -NonInteractive
```

### 方式 3：仅 dry-run（不实际执行）

```powershell
.\Init-GitHubRepo.ps1 -DryRun
```

只打印计划，不真实执行任何操作。

---

## ⚙️ 配置文件说明 `Init-GitHubRepo.config.json`

```json
{
  "repoName": "tianxuan-city",
  "description": "天选城市 - 灵魂匹配测试 H5 网站",
  "private": false,
  "defaultBranch": "main",
  "homepage": "https://gflai.asia",
  "topics": ["h5", "static-site", "fortune-test", "vanilla-js"],
  "commitMessage": "feat: initial commit",
  "remoteName": "origin",
  "addReadme": true,
  "addLicense": false
}
```

| 字段 | 说明 | 默认 |
|------|------|------|
| `repoName` | 仓库名（GitHub 限制：英文、数字、下划线、连字符） | 必填 |
| `description` | 仓库描述 | 空 |
| `private` | 是否私有仓库 | false |
| `defaultBranch` | 默认分支 | main |
| `homepage` | 项目主页 URL | 空 |
| `topics` | 仓库标签（最多 20 个） | [] |
| `commitMessage` | 首次提交信息 | feat: initial commit |
| `remoteName` | Git remote 名称 | origin |
| `addReadme` | 没有 README 时是否自动创建 | true |
| `addLicense` | 没有 LICENSE 时是否自动创建 MIT | false |

---

## 🔄 脚本执行流程

```
1. 检查环境（git、Token）
2. 加载配置
3. 检查 GitHub 用户身份（Token 是否有效）
4. 检查目标仓库是否已存在
   ├─ 不存在 → 创建仓库
   └─ 已存在 → 询问用户：跳过/覆盖/退出
5. 检查本地 Git 仓库
   ├─ 不存在 → git init
   └─ 已存在 → 直接使用
6. 自动生成/合并 .gitignore
7. 检查工作区状态
   ├─ 有未提交变更 → git add + git commit
   └─ 没有变更 → 跳过
8. 设置 main 为默认分支
9. 添加/更新 remote origin
10. 推送到 GitHub（main 分支）
11. 设置仓库描述、主页、标签
12. 完成 + 打印总结
```

---

## 🛡 安全特性

✅ **不会强制覆盖**：默认禁用 `git push --force`
✅ **不会泄露 Token**：使用 SecureString 处理
✅ **不会重复创建**：每步都检查是否已完成
✅ **支持中断恢复**：再次运行从中断处继续
✅ **支持 dry-run**：`-DryRun` 模式预演但不执行

---

## ⚠️ 常见问题

### Q1: 报错 "执行策略限制"

```powershell
# 临时绕过
powershell -ExecutionPolicy Bypass -File Init-GitHubRepo.ps1

# 或永久允许（管理员模式）
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

### Q2: 推送失败 "remote contains work that you do not have locally"

**情况 A**：远程仓库有内容，本地没有。
**解决**：`.\Init-GitHubRepo.ps1 -OverwriteRemote`（会先 `git pull --rebase`，避免数据丢失）

### Q3: 推送很慢 / 超时

GitHub 国内访问偶尔不稳定。
- 重试：再运行一次脚本
- 用代理：`git config --global http.proxy http://127.0.0.1:7890`（如果你有代理）

### Q4: 想删掉远程仓库重新来一次

```powershell
.\Init-GitHubRepo.ps1 -DeleteRemoteFirst
```

⚠️ **极度危险，会删除远程仓库及其所有 commit 历史！**

### Q5: Token 过期了

回到 https://github.com/settings/tokens 重新生成，更新环境变量。

---

## 📝 仓库初始化后

仓库创建好之后，你的访问入口：

```
https://github.com/<你的GitHub用户名>/tianxuan-city
```

后续日常 Git 操作（不需要再用此脚本）：

```powershell
git add .
git commit -m "feat: 你的修改说明"
git push
```

---

> 自动化的目的不是炫技，是让你专注做更有价值的事 ✦
