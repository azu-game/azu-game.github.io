# 走进圆明园 · A Walk Through Yuanmingyuan

**阿祖玩AI 原创 · Made with Astra 6.3**

[从大宫门入园](https://azu-game.github.io/yuanmingyuan/) · [去海晏堂看喷泉](https://azu-game.github.io/yuanmingyuan/#walk-220) · [对照平面图](https://azu-game.github.io/yuanmingyuan/#plan) · [English](#english)

![海晏堂漫游实景，手持团扇的仕女站在十二生肖喷泉前](images/haiyantang.jpg)

我用 **Astra 6.3** 做了一座可以走进去的纸艺圆明园。翻看旧图时，我总想知道，站在大宫门前能望见几重屋檐？从海晏堂的水池边走上石阶，回头又能看见什么？

这次，你可以自己去看。打开网页，从大宫门沿御路往里走，也可以拉远镜头，在圆明园、长春园和绮春园之间选一处落脚。希望这次漫游能让人记住，这座园子曾经是什么模样。

## 第一次游园

| 想看什么 | 从这里出发 |
| --- | --- |
| 宫门与朝殿的层层递进 | [大宫门至正大光明](https://azu-game.github.io/yuanmingyuan/#walk-147) · 穿过宫门，沿中轴过桥入院。 |
| 水上的万字形建筑 | [万方安和](https://azu-game.github.io/yuanmingyuan/#walk-115) · 先从全览看平面，再走到水边看屋檐。 |
| 十二生肖如何喷水报时 | [海晏堂](https://azu-game.github.io/yuanmingyuan/#walk-220) · 切换时辰，或选「正午 · 十二齐喷」。 |
| 西洋楼的喷泉与观景位置 | [远瀛观、大水法与观水法](https://azu-game.github.io/yuanmingyuan/#walk-226) · 在不同落点之间切换，看三处建筑如何相望。 |
| 绮春园的院落 | [正觉寺](https://azu-game.github.io/yuanmingyuan/#walk-309) · 沿院落中轴走一段，看看殿宇之间的距离。 |

![三园全览，红色标签带箭头的地点可以进入漫游](images/gardens.jpg)

全园设有 **13 组漫游路线**。在「三园总图」中点红色箭头标签，阅读简介后选「进入漫游」。也可以点「漫游」打开完整清单。漫游以室外庭院、建筑外观和园景为主。

## 操作

| 模式 | 手机（建议横屏） | 电脑 |
| --- | --- | --- |
| 漫游 | 左下摇杆行走，拖动画面环顾 | WASD 或方向键行走，鼠标拖动环顾 |
| 总图 | 单指旋转，双指平移或缩放 | 拖动旋转，右键拖动平移，滚轮缩放 |

点击「换书生」或「换仕女」可以原地换人。浏览器允许本地存储时，下次打开还会记住选择。

![两位可操作角色的正背面，红衣仕女持团扇，青衫书生持折扇](images/characters.jpg)

## 复原依据与取舍

三园布局参考 [Shuang Zhang 的圆明园研究](https://doi.org/10.14279/depositonce-566)，入园轴线参考[《圆明园大宫门地区研究》](https://www.yuanmingyuanpark.cn/xs/yjbg/202008/P020200803370589108407.pdf#page=28)。仕女造型从故宫博物院藏[《雍亲王题书堂深居图屏》](https://www.dpm.org.cn/collection/paint/231820.html)汲取灵感。两位角色均为原创设计。

不同年代的平面图、画作与遗址记录各有侧重。这座纸园综合了多时期资料，无法精确代表某一天的全园原貌。屋顶形式、建筑高度、配色和树木位置包含推演，部分尺度为游览体验做了调整。可在「考据」中查看资料、对照图与说明。

## English

I used **Astra 6.3** to build a walkable, 3D papercraft interpretation of Yuanmingyuan, Beijing’s Old Summer Palace. I wanted to see the gardens from a visitor’s height. How many roofs could you see from the main gate? What would the fountains look like from the top of the steps at Haiyantang?

[Start at the main gate](https://azu-game.github.io/yuanmingyuan/) or [visit the zodiac fountains](https://azu-game.github.io/yuanmingyuan/#walk-220). Explore **13 walking routes** across three gardens as a lady carrying a round fan or a scholar with a folding fan. The interface is in Chinese.

- **On mobile**, turn your phone sideways. Move with the joystick and drag the scene to look around.
- **On desktop**, move with WASD or the arrow keys and drag to look around.
- **三园总图** takes you to the map. Select a red label with an arrow, then **进入漫游** to start walking. **考据** opens historical references where available.

The model combines maps, paintings and archaeological research from different periods. Building heights, colors and planting involve artistic interpretation. The tour focuses on outdoor spaces.

## 本地运行 · Run locally

在此目录下启动静态服务器，然后打开 [localhost:8000](http://localhost:8000/)。请保留 HTML 文件和考据图目录的相对位置。

Run the following command from this directory, then open [localhost:8000](http://localhost:8000/) in a modern browser with WebGL support.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

3D rendering powered by [Three.js](https://threejs.org/) · [Three.js license](three-LICENSE.txt)
