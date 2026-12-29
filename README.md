# POE2 繁体中文油猴脚本工程

## 目录结构

```text
poe2_chinese_traditional_monkeyscript/
├── .github/workflows/
│   └── auto_build_and_release.yml  # GitHub Actions 每日自动构建与发布
├── build_dict/                     # 官方字典抓取翻译
│   ├── raw/                        # 官方原始 JSON (en / tw)
│   ├── dict/tw/                    # 繁体 4 大字典 (items/stats/static/filters)
│   ├── changelogs/                 # 字典更新日志
│   ├── scripts/                    # 抓取与对齐脚本
│   └── pipeline.cjs                # 字典构建总入口
├── dist/
│   ├── poe_trade.meta.js           # 版本检查用的脚本头
│   └── poe_trade.user.js           # 油猴脚本发布文件
├── docs/                           # Greasy Fork 简繁中文介绍页
├── scripts/
│   ├── build-description.cjs       # 介绍文案与字典统计
│   └── sync-dict.cjs               # 同步字典脚本
├── src/                            # 油猴脚本源码
│   ├── dict/                       # 属性需求与动态字典
│   └── index.ts                    # 页面翻译主逻辑
├── build.js                        # 打包脚本
├── verify_runtime.cjs              # 运行时验证脚本
└── package.json                    # 项目配置
```

## 运行指令

```bash
# 安装依赖
npm install

# 抓取官方字典 (可选)
npm run build:dict

# 构建油猴脚本
npm run build

# 运行测试验证
npm test

# 全流程执行 (抓取 + 构建 + 测试)
npm run build:all && npm test
```

## 自动更新

本地构建和 GitHub Actions 共用 `build.js`。功能版本取自 `package.json`，例如 `1.3.2`。构建时会对比上次的 `dist/poe_trade.user.js`，请将 `dist` 下的两个发布文件一起提交。

- 脚本代码、更新地址或内嵌译文有变化时，按北京时间追加日期，例如 `1.3.2.20261230`。当天再次变化则使用 `1.3.2.20261230.1`。
- 仅更新抓取时间、来源或其他未打包字段时，版本保持不变。两个发布文件都没变时，自动任务跳过提交。如果 GitHub Release 的附件缺失或内容不同，任务仍会补发。
- 手动将功能版本升级到 `1.3.3` 后，首次构建直接使用 `1.3.3`。

通过直链安装后，开启脚本管理器的自动更新即可。更新地址指向 GitHub 的 `main/dist`，检查版本用 `poe_trade.meta.js`，下载完整脚本用 `poe_trade.user.js`。旧脚本如果没有可用的更新地址，发布后从下方链接覆盖安装一次即可。通过 Greasy Fork 安装的脚本仍从该站点更新，需等待站点同步。

## 每日同步与故障恢复

GitHub Actions 在 `main` 分支每天北京时间 08:00 计划运行，实际启动时间受 GitHub 调度影响。也可以在 Actions 里选择 `POE2 Trade Userscript Auto Sync & Release`，从 `main` 手动运行。

- CI 按锁文件安装依赖，要求国际服与台服共 8 个官方接口均返回有效数据。临时网络错误会重试，仍失败时保留上一次发布。手动运行本地构建时可使用已有缓存。
- 通过回归测试、类型检查和体积检查后，任务才会提交有变化的脚本及字典。若推送时远端已更新，请从最新的 `main` 重新运行。
- 工作流会比较 `latest` 附件与本次脚本的 SHA-256。上次上传中断或手动提交了新脚本时，重新运行即可补发，无需改版本号。

## Greasy Fork 介绍页

`npm run build`、`npm run build:all` 和本地 `build_locale.bat` 都会生成简繁两份 Markdown。要调整文案，请编辑 `scripts/build-description.cjs`，执行 `npm run build:description` 可单独根据 `src/dict` 重新生成。统计按有译文的条目计数，词缀模板只统计通过校验的条目。`npm test` 会检查文档是否与当前字典一致。

发布到 `main` 后，在 Greasy Fork 的脚本管理页找到源代码同步设置，为下列两种语言分别添加本地化附加信息，选择 Markdown 格式。脚本源码仍使用 `dist/poe_trade.user.js`。

| 语言 | 附加信息同步地址 |
| --- | --- |
| 简体中文 `zh-CN` | `https://raw.githubusercontent.com/bee2020/poe2_chinese_traditional_monkeyscript/main/docs/greasyfork.zh-CN.md` |
| 繁体中文 `zh-TW` | `https://raw.githubusercontent.com/bee2020/poe2_chinese_traditional_monkeyscript/main/docs/greasyfork.zh-TW.md` |

自动任务仅在发布文件发生变化时连同 `docs/` 一起提交。仅修改介绍文案时，请将重新生成的文档随文案修改一起提交。

## 脚本安装地址

- **GitHub 直链**: [poe_trade.user.js](https://raw.githubusercontent.com/bee2020/poe2_chinese_traditional_monkeyscript/main/dist/poe_trade.user.js)
- **jsDelivr CDN 加速**: [poe_trade.user.js](https://cdn.jsdelivr.net/gh/bee2020/poe2_chinese_traditional_monkeyscript@main/dist/poe_trade.user.js)

- **版本更新日志**: [点击查看 CHANGELOG.md](https://github.com/bee2020/poe2_chinese_traditional_monkeyscript/blob/main/build_dict/changelogs/CHANGELOG.md)
