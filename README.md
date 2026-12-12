# 一山四季 · 华山

一个用原生 HTML + Canvas 写的 2D 平台跳跃小游戏:**从玉泉院出发,一路向上,登顶华山**。
山的高度就是季节:拾级而上,春樱、夏荫、秋叶、冬雪依次出现

在线试玩:<https://teal-madeleine-e42792.netlify.app>

## 怎么玩

| 操作 | 效果 |
|---|---|
| ← → 或 A D | 左右走 |
| 空格 / ↑ | 跳(按住跳得更高) |
| R | 从头重来 |
| M | 开/关背景音乐 |
| E | 在山顶铁索上挂一把锁,写一句话 |

- 掉下去会回到最近一处落脚点,不会一失足成千古恨
- 登顶后能看到结局,按空格"再陟云阶"重走一遍
- 山顶铁索可以挂锁:玩家写下的话会留在铁索上(存在浏览器 localStorage 里)

## 素材出处

- **背景音乐**:《Moonlit Whispers(月光低语)》—— 作曲 **kaazoom**,来自 **Pixabay Music**
  <https://pixabay.com/music/china-moonlit-whispers-chinese-music-traditional-instruments-353045/>
  授权:Pixabay Content License(可免费使用、无需署名,此处仍注明作者与出处)。
- **插画与贴图**:四季背景、角色三视图、平台与道具图,均为 AI 生成后手工调整。

## 技术栈

- 纯前端:一个 `index.html` + 原生 Canvas 2D
- 美术:AI 生成 + 手工调整的插画素材(`assets/`),背景按高度交叉淡入。
- 音频:《Moonlit Whispers(月光低语)》循环播放

## 目录

```
index.html      # 整个游戏(逻辑、渲染、文案都在这一个文件里)
assets/         # 原图素材(背景、角色三视图、平台、道具、BGM)
文案清单.html    # 游戏里所有文案的清单,可在线改字并导出
dist/           # 压过的线上版本(背景 jpg、其他 webp),用于部署
```

## 说明

这是我参加 AI 华山比赛时做的第一个完整项目
有 bug 或者想看某个地方怎么实现的,欢迎开 issue
