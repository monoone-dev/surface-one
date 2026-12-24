---
title: "参与贡献"
description: "分支、Conventional Commits、拉取请求和代码所有者。"
order: 12
---

SurfaceOne 遵循与 IndexOne 相同的规则。

## 分支与提交

- 分支名称格式为 `<type>/<kebab-slug>`，例如 `feat/sone-calendar`。
- 提交标题和 PR 标题遵循 Conventional Commits：`<type>(<scope>): <subject>`，最多 100 个字符，主题使用小写。
- 不添加任何形式的署名——不加 AI 共同作者尾注，也不加“generated with”之类的页脚。

```bash
git switch -c feat/sone-calendar
git commit -m "feat(calendar): add the sone-calendar component"
```

## 拉取请求

PR 正文使用仓库模板：每项实际改动用一行简短的英文描述。每个 PR 都需要代码所有者批准。

## 添加组件

- 创建 `packages/angular/<name>/`，包含组件、`index.ts` 和 `ng-package.json`。
- 使用 `sone-` 选择器前缀、OnPush、Signal 输入，并且只使用令牌。
- 添加 `<name>.stories.ts`，并在文档目录中注册该组件及其演示。
