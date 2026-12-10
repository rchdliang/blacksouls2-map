# BLACK SOULS II 路线地图

[打开在线地图](https://rchdliang.github.io/blacksouls2-map/) · [下载单文件离线版](https://rchdliang.github.io/blacksouls2-map/offline/blacksouls2-map.html) · [一代路线地图](https://github.com/rchdliang/blacksouls-map)

玩家制作的《BLACK SOULS II》中文地图导航。点场景上的出口就会跳到门后的实际落点。遇到折返异位的门，可以在「场景详情」查看回程去向。离线版下载后直接双击 HTML 即可使用。

## 怎么用

- 展开「常用路线」，直接选择要开的机关或要去的房间。例如，从精神病栋当前楼层去隔离房间，或在牛津学院打开书架进入学寮长室。地图会标出下一扇门以及机关的位置。
- 在右上角搜索地名、NPC、别名或路线。会移动的角色按相遇地点分别列出。用「查两地路线」可以自行选择起点和终点。
- 切换 SEN 档位可查看道路与房间的变化。门签显示通行条件，未开通时也能预览落点。红色落差需要柴郡猫戒指，雾之公园的红色斜纹格会把角色送回起点。

地图按 Steam 中文版 1.4 的地图与事件整理，含本篇、少女的噩梦、腐死海和冬之钟终幕。混沌迷宫收录固定入口和关键房间，随机楼层按深度指引。

## 原作与攻略来源

原作为イニミニマニモ？制作的《BLACK SOULS II》。场景图块、远景与固定物件取自原作，地名、人物名与事件用语沿用中文版，用于在地图中辨认位置。素材署名详见游戏附带的说明。[原作 Steam 页面](https://store.steampowered.com/app/3855540/)

路线参考了无限热从前篇到 DLC3 看护墓地的探索攻略，并对照游戏事件核对出口、落点和机关。各条行程保留相应的文章链接。[无限热的攻略主页](https://www.xiaoheihe.cn/app/user/profile/72807265) · [Steam 中文流程资料](https://steamcommunity.com/sharedfiles/filedetails/?id=3614291796)

## 修改与发布

这是静态网页。将仓库下载并解压后，可直接打开根目录的 `index.html`。GitHub Pages 从 `main` 分支的根目录发布。

- `map-data.js` 保存地点、出入口、步道、SEN 条件、机关、NPC 和路线。
- `tile-layouts.js`、`tiles/` 和 `thumbnails/` 保存场景布局、图块图集和缩略图。在线版会按需加载图块。
- `atlas*.js` 和 `atlas.css` 管理地图绘制、切换、搜索以及路线交互。

修改后运行 `python tools/pack_offline.py`，将更新后的 `offline/blacksouls2-map.html` 一起提交。打包脚本使用 Python 3.9 或更新版本的标准库。
