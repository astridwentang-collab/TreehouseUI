# 树屋 Treehouse UI

**如果我昨天说「叫醒我」，今天却想再睡一会儿呢？**

树屋是一款 AI 陪伴产品的前端交互原型。你和 Char 开了一家面包店，橘猫布丁是店长。试着改变一次午睡习惯，再看看下一次聊天里，谁还记得那个小铃铛。

**[走进树屋](https://astridwentang-collab.github.io/TreehouseUI/)**　 ·　[从聊天开始](https://astridwentang-collab.github.io/TreehouseUI/#chat)　 ·　[去图书馆](https://astridwentang-collab.github.io/TreehouseUI/#library)　 ·　[交互设计笔记](DESIGN.md)

[![横向探索树屋的图书馆，试着轻触书架下的橘猫](art/day.webp)](https://astridwentang-collab.github.io/TreehouseUI/#library)

### 一分钟，试试改口以后

1. 进入 **日常聊天**，点回答下方的 **本轮翻阅**。昨天说过的话还在，后来的变化却没被读到。
2. 点 **看 4 月 13 日的更正**，去 **小苗苗** 选择「以后让布丁安静陪睡」或「仅这一次，下次再问」。
3. 页面会进入第二天。问题保持一样，回答和引用会随选择变化。再点一次 **小苗苗** 可以改选或撤回。
4. 试试另一种可能。点回答下方的箭头切换版本，各聊一句，再到 **毛线篮** 查看两条分支。

### 一张地图，六个房间

| 房间 | 可以试的操作 | 为什么这样做 |
| --- | --- | --- |
| [日常聊天](https://astridwentang-collab.github.io/TreehouseUI/#chat) | 翻阅、切换版本、接着聊、关闭翻阅 | 把解释放在它所解释的那句回答旁边 |
| [图书馆](https://astridwentang-collab.github.io/TreehouseUI/#library) | 横向拖动、切换昼夜、长按布丁、对照日记和原话 | 读一篇回忆和决定以后记住什么，可以分开做 |
| [毛线篮](https://astridwentang-collab.github.io/TreehouseUI/#yarn) | 在两个回答版本间切换，保留各自续聊 | 试另一种走向时，不必先放弃喜欢的那条线 |
| [窗边](https://astridwentang-collab.github.io/TreehouseUI/#window) | 和 Char 安静坐一分钟，随时暂停 | 即使不写消息，也可以共享一段时间 |
| [放映室](https://astridwentang-collab.github.io/TreehouseUI/#film) | 翻看三幕小故事，打开当天日记 | 从有印象的场景回到那天的对话 |
| [陪逛](https://astridwentang-collab.github.io/TreehouseUI/#outside) | 在虚构小报上提问，把这段话带回日常聊天 | 区分眼前读到的内容和过去聊过的事情 |

手机上点树屋里的路牌切换房间。电脑上地图和房间并排显示。树屋门口可以换心情，设置中可以关闭历史翻阅或重置体验。

### 如何运行

下载本仓库，保留目录结构，双击 `index.html`。也可以在项目目录运行 `python -m http.server 8080` 后访问本地 8080 端口。无需安装前端依赖。使用 Node.js 运行 `node --test story.test.cjs` 检查演示情境的回答及引用规则。

这是从个人树屋项目提取的**独立前端演示**。插画、聊天布局和交互源自树屋，公开版为六个入口编排了同一段虚构故事。回答使用本地脚本，翻阅、计时、版本切换和偏好选择可实际操作。消息只在当前页面内存中，刷新即清空。没有外部模型、真实提醒、联网天气、网页读取或后台记忆写入。

同系列的 [TreehouseMemory](https://github.com/astridwentang-collab/TreehouseMemory) 展示对话证据与来源校验，[TreehouseCache](https://github.com/astridwentang-collab/TreehouseCache) 展示上下文缓存实验。它们可以单独阅读，本演示无需连接这两个项目。

---

**English** · A mobile-first AI companion prototype. See why a reply referred to an old plan, choose a new preference or a one-time exception, then compare the next encounter. Try a second conversation branch or open the illustrated library. Responses are scripted. No sign-in or API key is required.

[素材与使用说明](NOTICE.md)
