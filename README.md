# 电子鱼缸 · Fish Tank for DeepSeek Harness

点对话输入框下方的 🐟，打开一只浮动鱼缸。等回复时可以撒几颗鱼粮，看鱼群追食。对话用掉的上下文越多，缸里的水位就越低。

[安装与使用](#安装与使用) · [造景图鉴](#造景图鉴) · [社区详情](https://awesome-dsh-plugin.com/zh/p/Cokecodeclass/dsh-fish-tank/) · [English](#english)

![雨林沉木缸里，宝莲灯、红绿灯和三角灯在树根前后穿梭](assets/rain.webp)

**实景 · 雨林沉木缸 × 混养**　沿着斜伸的树根看，能看到宝莲灯、红绿灯和三角灯游到木头背后，再从另一侧钻出来。

## 喂鱼与换水

| 投喂 · 月光浮岛 × 金孔雀 | 换水 · 晴川草坡 × 神仙 |
| :---: | :---: |
| ![四颗橙色鱼粮从水面下沉，金孔雀转身追上，逐颗吃掉](assets/feed.webp) | ![水面降到草坡中间，神仙鱼随水位下潜，水面随后回升](assets/refill.webp) |
| 点水中空白处，四颗鱼粮从上方落下。 | 点左上角 **⋯ → 换水**，水面下降再回升。 |

想逗鱼，直接点鱼身，它会突然游开。想让鱼在缸中央聚过来，点 **⋯ → 喂鱼**。**换水只播放动画**，对话内容和上下文用量都保持不变。

## 安装与使用

1. [下载 v0.1.0 源码包](https://github.com/Cokecodeclass/dsh-fish-tank/releases/download/v0.1.0/dsh-fish-tank-0.1.0-source.zip)并解压。在 DeepSeek Harness 的 **插件 → 添加插件** 中，选择解压后含 `package.json` 的目录。无需构建，已有本地开发版时请勿重复安装。
2. 点输入框下方的 🐟 打开浮窗。点左上角 **⋯**，左边选鱼群，右边选造景。两项可以自由搭配。
3. 拖动缸身移动位置，拖右下角调整大小，按 `Esc` 关闭。下次打开时会沿用这台设备上保存的偏好。

<details>
<summary>查看控制面板，找到鱼群、造景和操作按钮</summary>

![雨林沉木缸左上角的控制面板，上排为混养和实景造景，下排为换水、喂鱼和关闭](assets/controls.png)

</details>

**怎么看水位？** 水位越高，剩余空间越多。水位只反映趋势，🐟 旁的百分比显示**已用上下文**。比如显示 `28%`，这段对话大约还剩 `72%` 的空间。显示 `--` 时，用量暂时不可用，鱼缸会保持默认水位。

插件读取 DeepSeek Harness 提供的用量数据。造景、鱼群、位置和大小保存在浏览器本地。插件不上传对话，也不额外调用模型。

## 造景图鉴

这 13 段动图覆盖了 **3 款写实造景、8 款手绘造景和 13 个鱼群选项**。雨林沉木缸在页首，金孔雀和神仙鱼在[喂鱼与换水](#喂鱼与换水)里。画面录自 v0.1.0，使用示例上下文用量。

### 写实造景

| 荷兰水草缸 × 宝莲灯 | 青龙石草坡缸 × 红绿灯 |
| :---: | :---: |
| ![宝莲灯穿过红绿水草围出的水道](assets/planted.webp) | ![红绿灯沿青龙石和草坡游过白沙小径](assets/stone.webp) |

### 手绘造景

| 荷兰景 × 孔雀 | 红霞草坡 × 银孔雀 |
| :---: | :---: |
| ![孔雀鱼游过成丛的红绿水草](assets/dutch.webp) | ![银孔雀游过暖色水光下的红草坡](assets/maple.webp) |
| **苔木溪湾 × 鼠鱼** | **竹影双岸 × 三角灯** |
| ![鼠鱼在覆苔的树枝和卵石间穿行](assets/ink.webp) | ![三角灯游过两岸竹影间的开阔水域](assets/bamboo.webp) |
| **青龙石峰 × 绿莲灯** | **白沙峡谷 × 斗鱼** |
| ![绿莲灯从深灰色石峰前游过](assets/peaks.webp) | ![红色斗鱼在两侧山石间游动](assets/gorge.webp) |
| **晴川草坡 × 火翅** | **月光浮岛 × 珍珠神仙** |
| ![火翅鱼越过起伏的绿色草坡](assets/meadow.webp) | ![珍珠神仙鱼游过蓝色水光下的浮岛](assets/moon.webp) |

## English

Click 🐟 below the DeepSeek Harness composer to open a floating aquarium. The rainforest tank above, the [feeding and water change demos](#喂鱼与换水) and the [gallery](#造景图鉴) show all 11 scenes and 13 school options. The recordings use an example conversation at 28% context usage.

[Download the v0.1.0 source archive](https://github.com/Cokecodeclass/dsh-fish-tank/releases/download/v0.1.0/dsh-fish-tank-0.1.0-source.zip), extract it, and select the folder containing `package.json` under **Plugins → Add plugin**. No build step is required. Avoid installing it alongside a development copy.

- The percentage shows context **used**. Higher water means more context **remains**. A `--` reading means usage is unavailable and the tank is showing its default water level.
- Tap open water to drop four pellets or tap a fish to make it dart away. Open **⋯** to choose a school on the left and a scene on the right. The [controls](assets/controls.png) use Chinese names. **喂鱼** feeds the fish in the center. **换水** lowers and refills the water without changing the conversation or its context usage.
- Drag the tank to move it, drag the lower right corner to resize it, or press `Esc` to close it.

Preferences stay in your browser. The aquarium makes no model requests and does not upload conversations.

## 兼容与测试 · Compatibility and tests

DeepSeek Harness Web · `engines.dsh` `^0.3.0-rc.2`

```sh
node --check client.js && node swim.test.cjs
```
