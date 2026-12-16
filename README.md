# 电子鱼缸 · Fish Tank for DeepSeek Harness

点击对话输入框下方的 🐟，打开可拖动的鱼缸。按钮上的百分比显示**已用上下文**的占比，水位越高，表示**剩余上下文**越多。水位只反映变化趋势。按钮显示 `--` 时，DSH 暂时没有提供用量，鱼缸使用默认水位，此时无法据此判断余量。

## 安装与使用

1. 下载并解压仓库，在 DSH 的「插件 → 添加插件」中选择含 `package.json` 的目录。目标版本为 DSH `^0.3.0-rc.2` 的 Web 界面，无需构建。不要和同一鱼缸的开发版同时安装。
2. 点击水中空白处投喂，点鱼看它游开。左上角「⋯」可切换 11 款造景（8 款手绘、3 款写实）和 13 种鱼群组合（含混养）。「换水」只播放动画，不会清理对话或释放上下文。
3. 拖动鱼缸移动位置，拖右下角调整大小。按 `Esc` 关闭。

水位读取 DSH 提供的上下文用量。造景、鱼群、浮窗位置和大小保存在浏览器本地。插件不上传对话，也不额外调用模型。

## English

Extract the repository and select its directory (the one containing `package.json`) under **Plugins → Add plugin** in DSH Web. No build step is required. Do not install alongside a development copy of the same plugin.

Click 🐟 below the composer. The percentage shows how much context you have used. Higher water means more context remains. When the button shows `--`, usage data is unavailable and the tank displays a default water level.

Tap open water to feed the fish or tap a fish to watch it dart away. Open **⋯** to choose from 11 scenes and 13 school options. Both menus use Chinese names. **喂鱼** feeds the fish. **换水** plays a water change animation and leaves the conversation and context usage unchanged. Drag the tank to move it, drag the lower right corner to resize it, or press `Esc` to close it.

Preferences stay in local browser storage. The aquarium makes no model requests and does not upload conversations.

## 本地测试 / Test from source

```sh
node --check client.js && node swim.test.cjs
```
