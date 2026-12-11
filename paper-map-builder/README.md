# 纸模地图制作 Skill

把学校、街区、公园、博物馆园区或虚构地图做成可搜索、可走动的三维纸模网页。由阿祖玩AI整理校园地图制作流程，基于 Shikhar 的 Papercraft 和 Three.js。

[下载离线技能包](https://azu-game.github.io/paper-map-builder/paper-map-builder.zip) · [打开三维模板](https://azu-game.github.io/paper-map-builder/)

## 制作案例

《白杨之间》是用同一套 Papercraft 方法制作的中国传媒大学校园地图。下面是实际校园项目截图。可下载的通用模板使用虚构校园，供替换数据和建筑设计。 [试玩《白杨之间》](https://azu-game.github.io/cuc/)

![中国传媒大学纸模地图全景](./cuc-overview.png)

![角色在中国传媒大学图书馆前漫游](./cuc-roaming.png)

## 离线安装

拿到 ZIP 后解压，保留整个 paper-map-builder 文件夹。安装、构建和打开成品可以离线完成。

| 工具 | 放置方式 |
| --- | --- |
| Codex | 将文件夹放进 ~/.agents/skills/，在对话里调用 $paper-map-builder。已有 ~/.codex/skills/ 中的旧版可直接替换同名目录 |
| 其他支持 Agent Skills 的工具 | 导入文件夹，或复制到该工具的技能目录 |
| 通用 AI 助手 | 上传解压后的文件，从 SKILL.md 开始读取。仅支持文本的工具可以粘贴 SKILL.md，并让它输出地图 JSON 和场景代码 |

> 用「纸模地图制作 Skill」把【学校、城市和校区 / 地点与范围】做成可漫游的纸模地图。核对校方地图和地标位置，加入建筑折叠、地标搜索和手机摇杆，验收后交付单文件 HTML。

默认构建需要本机已有 Python 3。引擎已随包提供，安装技能和构建网页无需 npm、CDN、GitHub 登录或 OpenAI 登录。使用 AI 服务或查阅校方地图时，连通性取决于所选工具和资料来源。

## 不使用 AI 也能运行示例

在解压后的技能根目录执行以下命令，随后在支持 WebGL 的浏览器里打开 index.html。制作自己的地图时，把 demo-map.json 换成按包内 references/map-data.md 准备的地图文件。

    python3 scripts/build_map.py assets/demo-map.json index.html

纸模外景、建筑印刷、道路和搜索数据可以直接修改。实际地标造型需要参照照片制作，普通模板按平面地面进行碰撞，多层桥梁需按场地扩展。

GitHub 下载环节取决于网络。如果 GitHub 无法打开，可以请朋友直接转发 ZIP 文件，收到后按上面的离线方式安装。

## 来源和许可

纸模引擎来自 [Shikhar 的 Papercraft](https://github.com/xikhar/papercraft)，三维渲染使用 [Three.js](https://github.com/mrdoob/three.js)。两份 MIT 许可证均随技能包提供。「阿祖玩AI原创」标记本项目的地图制作流程、场景模板和校园案例。
