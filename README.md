# 山野 · 时令餐厅

本项目为课程作业。

基于 **Vue 3 + Vite** 的响应式餐厅首页，使用 Composition API 和单文件组件，保留原来的设计、图片、菜单与订位演示。

## 本地运行

使用 Node.js 22.18+（22 系列）或 24.12+。

```sh
npm install
npm run dev
```

本地地址：http://127.0.0.1:4173，支持热更新。

- npm test：检查时区、可选时段、表单校验和存储降级。
- npm run build：构建到 dist 目录。
- npm run preview：预览生产构建。
- npm run check：运行测试并构建。

## 项目结构

```text
index.html                      页面入口与元信息
vite.config.js                  Vite 与 Vue 插件配置
public/assets/                  本地图片和图标
src/
  main.js                       Vue 挂载入口
  App.vue                       页面组合与弹窗状态
  styles.css                    全局样式与响应式布局
  components/
    SiteHeader.vue              导航与当前区域高亮
    HeroSection.vue             首屏与餐桌理念
    MenuSection.vue             分类菜单、键盘导航与菜品列表
    StorySection.vue            餐厅介绍
    VisitSection.vue            到店信息
    SiteFooter.vue              页脚
    BaseDialog.vue              原生弹窗与焦点约束
    DishDialog.vue              菜品详情
    ReservationDialog.vue       订位表单与保存结果
  data/menu.js                  菜品与分类数据
  utils/reservation.js          上海时区、校验与本地存储
 tests/reservation.test.js       订位边界检查
```

菜单通过 computed 筛选与 v-for 渲染，表单使用 reactive 和 v-model，弹窗使用组件 v-model。这是单页首页，区域跳转保留锚点导航，无需路由或状态管理库。

## 发布与内容

运行 npm run build 后，将 dist 目录部署为静态网站。dist 是自动生成的构建产物，不再作为源码维护。

这是虚构品牌的概念演示。地址、营业时间、菜品和价格均为示例，图片来自 Unsplash。订位意向仅写入当前浏览器的 sanye-reservation 项，不会发送至餐厅，尚未接入真实订位服务。
