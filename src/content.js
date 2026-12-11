export const email = 'm18319465638@163.com'
export const phone = '18319465638'

export const projects = [
  {
    id: 'openarm',
    title: 'OpenArm 双臂机器人',
    category: '机器人系统',
    period: '2026.03 — 2026.06',
    summary: '让双臂机器人完成自主拾取、二维码识别与结果输出。',
    imageAlt: '实验台上的 OpenArm 双臂机器人',
    caption: '实物流程截图',
    video: true,
    details: '围绕自主拾取与二维码识别需求，协助硬件设计与代码编写。使用 ROS 调试机器人系统，配合完成软硬件联调。',
  },
  {
    id: 'coating',
    title: '六辊涂布设备',
    category: '整机机械设计',
    period: '2026.07 — 2026.09',
    summary: '完成涵盖 500 余个零件的整机模型，输出 100 余张二维工程图。',
    imageAlt: '曼恩斯特设备示意图',
    caption: '设备示意图',
    details: '在深圳曼恩斯特实习期间承担整机建模与绘图。建模和出图过程中识别原机结构问题并做针对性修改，前期参与标准件盘点与分类。',
  },
  {
    id: 'lerobot',
    title: 'LeRobot遥操作复刻及改造',
    category: '系统搭建与结构适配',
    period: '2025.10 — 2026.01',
    summary: '搭建遥操作系统，完成视觉数据采集、训练及机械结构适配。',
    imageAlt: 'LeRobot 遥操作机械臂实物',
    caption: '样机实拍',
    video: true,
    details: '衔接系统搭建、视觉数据集采集和训练。在原有模型上开展外观建模与局部结构修改，完成装配适配。',
    detailImage: {
      file: 'lerobot-comparison.webp',
      alt: '上方为复刻样机，下方为 SolidWorks 中的结构改造模型',
      caption: '复刻样机与结构改造对比',
    },
  },
  {
    id: 'amazinghand',
    title: 'AmazingHand 灵巧手',
    category: '机器人原型复刻',
    period: '2025.10 — 2026.01',
    summary: '完成一套 AmazingHand 装置复刻，熟悉机械结构与装配逻辑。',
    imageAlt: 'AmazingHand 机械手模型渲染图',
    caption: '机械手模型渲染',
    video: true,
    details: '在复刻过程中学习机械结构与装配方法。同时学习 AllegroHand 的操作，接触两类机械手平台。',
  },
]

export const otherProjects = [
  {
    id: 'tendon-hand',
    title: '绳驱灵巧手',
    imageAlt: '工作台上的白色绳驱灵巧手样机',
    summary: '绳索驱动的灵巧手样机，实物展示了指节结构与装配方式。',
  },
  {
    id: 'hopejr',
    title: 'HopeJR 机械臂',
    imageAlt: '工作台上的 HopeJR 机械臂',
    summary: '机械臂样机记录，展示关节布局、末端夹爪与线束布置。',
  },
  {
    id: 'vr-hand',
    title: 'VR 遥操作机械手',
    imageAlt: '实验台上安装在机械臂末端的灵巧手',
    summary: 'VR 遥操作实验平台，图中为机械臂与末端灵巧手的集成实物。',
  },
  {
    id: 'allegro-hand',
    title: 'Allegro Hand V5 操作学习',
    imageAlt: 'Wonik Robotics 的 Allegro Hand V5 用户手册封面',
    summary: '通过用户手册了解灵巧手的结构与操作。配图为厂商手册封面。',
  },
  {
    id: 'gearbox',
    title: '一级减速器设计',
    imageAlt: '一级减速器装配图局部，包含装配视图与零件明细',
    summary: '机械制图课程作品，包含一级减速器的三维装配、装配图和零件图。',
  },
  {
    id: 'cabinet-manual',
    title: '床头柜装配说明书',
    imageAlt: '床头柜装配步骤及连接件安装示意图',
    summary: '致欧家居招聘测试作品，使用 CorelDRAW（CDR）进行排版，以零件编号、步骤图和局部放大图说明安装顺序。',
  },
]

export const capabilities = [
  {
    title: '整机建模',
    english: 'MECHANICAL DESIGN',
    description: '用 SolidWorks 搭建整机和零部件模型，定位结构问题并迭代修改。',
    tools: 'SolidWorks',
  },
  {
    title: '工程图交付',
    english: 'TECHNICAL DRAWING',
    description: '从模型输出二维工程图，理解公差配合，并按标准件类型整理设计资料。',
    tools: '二维工程图 · GD&T',
  },
  {
    title: '机器人联调',
    english: 'ROBOTICS INTEGRATION',
    description: '从机械结构适配到 ROS 联调，参与拾取与视觉识别功能的实物验证。',
    tools: 'ROS · Python · LeRobot',
  },
]
