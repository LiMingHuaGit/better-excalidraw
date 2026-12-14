# 更新记录 / Changelog

## 0.7.1 · 2026-12-14

感谢用户 qiao 的反馈！已修复多个本地 Excalidraw 文件可能被同一份画布内容覆盖的问题。

- 手动保存、自动保存和切换画布时都会核对画布与标签页。无法确认来源、图片缺失或磁盘文件发生冲突时会停止写入。请先用 Excalidraw 单独导出当前修改，再刷新页面并重新打开文件。
- 每次覆盖前，原文件会备份到工作区根目录的 `.better-excalidraw-backups` 隐藏文件夹。备份保留在本地，需自行清理。恢复时请将所需副本复制到工作区并重新命名。此功能无法找回升级前已被覆盖的内容。

Thanks to qiao for reporting this issue! Fixed a bug that could overwrite multiple local Excalidraw files with the same drawing.

- Saves now check the canvas and tab. If verification fails, images are missing or the file has changed externally, export your edits separately before refreshing and reopening the file.
- Before overwriting, the extension keeps a local copy in `.better-excalidraw-backups` under the workspace root. Copy and rename a backup to restore it. Manage retention manually. Earlier losses cannot be recovered by this update.
