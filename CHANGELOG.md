# Changelog

本项目遵循语义化版本。日期为本地时间。

## 0.3.1 — 2026-12-22

- 修复 DSH 0.3 严格服务注入导致「边狱巴士」preset 激活失败：
  `limbus-control (dsh-limbus): cannot get property "skills" without inject`；
- 技能注册改用 `ctx.get('skills')` 并在技能服务稍后出现时短暂重试，不再直接读取 `ctx.skills`；
- 根 Host 行保持 `registerSkills: false`，只有 preset 行注册 `limbus-farm` / `limbus-daily`；
- 冒烟测试模拟 DSH 0.3 的严格 `ctx.skills` getter，确认 10 个工具与 2 个技能均能注册；
- 运行时 roster 验证：`limbus`（边狱巴士）preset 存在且无 `broken` 诊断。

## 0.3.0 — 2026-12-22

- 适配 DSH 0.3：在 `engines.dsh` 声明 `^0.3.0-rc.2`，DSH 0.3.0-rc.2 及后续 0.3.x 会加载本插件；
- 保留 `ctx.tools.register()` 和 `ctx.skills.register()` 的 0.3 兼容用法（不再依赖已移除的 `register(tool, { when })` / `resolve()` / `executable()` 等旧工具 API）；
- 新增 DSH 0.3 兼容性测试和 `CHANGELOG` 版本说明；
- 不改变经验本 / 纺锤本的游戏流程和模块消耗。

## 0.2.1 — 2026-11-18

- 包内 `limbus-farm` / `limbus-daily` 技能改为由插件自动注册，安装后无需手动复制到 `~/.dsh/skills`；
- 根 Host 行关闭技能注册，只有「边狱巴士」preset 行注册技能，避免重复；
- README 增加 DSH **Plugins → Add plugin** 的 GitHub URL 安装方式。

## 0.2.0 — 2026-11-18

- 将 `dsh-limbus-control` 与 `dsh-limbus-mode` 合并为一个包 `dsh-limbus`；
- 一个 `cordis.patch.yml` 同时提供 Host 工具行和「边狱巴士」agent preset；
- 新增 `limbus_farm_*` 半自动托管工具，支持 `kind: "exp" | "spindle"` 与连续进行 n 次；
- 经验本固定 STAGE 10（3 模块/场），纺锤本固定每日副本 Lv60 精灵提灯（2 模块/场）；
- 增加 stop 标记、后台进程清理、单实例与超时保护；
- 增加 locale / icon / LICENSE / README / 架构文档。

## 0.1.0 — 2026-10-28

- 初版 `dsh-limbus-control`：窗口截图、相对坐标点击、按键、置前、等待；
- 初版 `dsh-limbus-mode`：只挂 Limbus 工具的 agent preset；
- 完成一次经验采光 STAGE 10 实机验证（7 回合，VICTORY，3 模块）。
