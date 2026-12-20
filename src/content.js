export const email = 'm18319465638@163.com'
export const phone = '18319465638'

export const projects = [
  {
    id: 'coating',
    title: '六辊涂布设备',
    category: '工业设备 · 整机建模与出图',
    period: '2026.07 — 2026.09',
    summary: '依据现有设备，用 SolidWorks 搭建含 500 余个零件的整机装配模型，交付 100 余张二维工程图。',
    imageAlt: '曼恩斯特涂布设备外观示意',
    caption: '设备示意图',
    details: [
      ['项目背景', '在深圳市曼恩斯特科技股份有限公司机械设计实习期间，承担六辊涂布设备的紧急出图任务。'],
      ['结构问题', '建模和出图时发现几处结构问题，及时与上级沟通，确认修改方案后修正了相关模型和图纸。'],
      ['建模与交付', '使用 SolidWorks 完成含 500 余个零件的整机装配模型，交付 100 余张二维工程图。'],
      ['PDM 数据准备', '为 PDM 系统上线分类盘点标准件，下载对应模型，并在 SolidWorks 中录入零件属性。'],
    ],
  },
  {
    id: 'lerobot',
    title: 'LeRobot 遥操作复刻及改造',
    category: '机械臂 · 结构改造',
    period: '2025.10 — 2026.01',
    summary: '改造机械臂结构，将末端换成三指夹爪。调整底盘后，实测旋转 360° 接线无缠绕。',
    imageAlt: 'LeRobot 遥操作机械臂实物与底盘接线',
    caption: '样机实拍',
    video: true,
    details: [
      ['项目背景', '复刻主从臂遥操作平台，采集视觉数据并完成模型训练，验证机械臂抓取与投放动作。'],
      ['问题发现', '改造机械臂时发现，底盘转动会带动接线，接线容易绕在原底盘上。'],
      ['结构改造', '用 SolidWorks 修改底盘模型，调整接线布置，改造臂身结构，并将末端执行器更换为三指夹爪。'],
      ['实测结果', '底盘旋转 360° 全程无缠绕。机械臂能夹起桌面物品，移至料盒上方并松开夹爪完成投放。'],
    ],
    comparison: ['原底盘转动时接线缠绕', '修改底盘后旋转 360° 无缠绕'],
  },
  {
    id: 'gearbox',
    title: '一级减速器设计',
    category: '三维装配 · 工程制图',
    period: '机械制图课程设计',
    summary: '完成三维装配，绘制 1 张装配图和 4 张零件图，编制含 18 项零部件的明细表。',
    image: 'gearbox-model.webp',
    imageAlt: '由一级减速器 STEP 装配模型渲染的轴测图',
    caption: '三维装配模型',
    details: [
      ['设计任务', '完成一级减速器三维装配，将装配关系和零件技术要求表达在二维工程图中。'],
      ['制图重点', '齿轮啮合、轴承支承与端盖定位关系位于箱体内部，需要在图纸上清晰表达。'],
      ['表达方式', '用剖视图展示内部装配关系，在齿轮轴、从动轴、箱盖和箱体图中标注尺寸、公差及表面粗糙度。'],
      ['图纸成果', '完成 1 张装配图、4 张零件图及 18 项零部件明细。下方可逐张放大查看。'],
    ],
  },
  {
    id: 'openarm',
    title: 'OpenArm 双臂机器人',
    category: '机器人系统 · 扫码分拣',
    period: '2026.03 — 2026.06',
    summary: '接手已有 ROS 程序并复现扫码分拣。调整相机安装位置后，仅用左臂即可完成抓取和分拣。',
    imageAlt: '实验台上的 OpenArm 双臂机器人',
    caption: '实物流程截图',
    video: true,
    details: [
      ['项目背景', '接手毕业生移交的 ROS 程序，复现扫码识别与分拣流程，将识别出的优良品放到指定位置。'],
      ['问题发现', '调试时发现原流程需要双臂参与，其中右臂动作冗余。'],
      ['方案调整', '调整相机安装位置，重新联调扫码识别和左臂抓取动作。'],
      ['实测结果', '仅用左臂即可完成抓取和分拣，省去右臂的冗余动作。'],
    ],
    comparison: ['原相机位置，双臂参与分拣', '调整相机位置，左臂独立分拣'],
  },
  {
    id: 'amazinghand',
    title: 'AmazingHand 灵巧手',
    category: '机电一体化 · 独立装配',
    period: '2025.10 — 2026.01',
    summary: '独立装配手指与掌部组件，使用 Arduino 程序驱动飞特舵机，完成逐指屈伸与多指联动调试。',
    imageAlt: 'AmazingHand 灵巧手模型渲染图',
    caption: '灵巧手模型渲染',
    video: true,
    details: [
      ['项目背景', '依据开源模型独立复刻 AmazingHand 灵巧手，完成从机械装配到动作验证的全过程。'],
      ['装配重点', '手指框架、指节与掌部组件需要配合舵机完成屈伸，装配后需逐指检查动作。'],
      ['驱动方案', '安装舵机并接线，在 ATmega328P 开发板上运行 Arduino 程序，驱动飞特舵机。'],
      ['实测结果', '先逐指测试屈伸动作，再完成多指联动调试。'],
    ],
  },
  {
    id: 'collection',
    title: '其他项目',
    category: '装配实践 · 技术文档',
    summary: '从采购报表、到货核对到整机装配，以及装配说明书的绘制与排版。',
    image: 'hopejr.webp',
    imageAlt: '工作台上的 HopeJR 机械臂',
    caption: 'HopeJR 实物',
  },
]

export const otherProjects = [
  {
    id: 'hopejr',
    title: 'HopeJR 机械臂',
    summary: '从零搭建机械臂，按装配资料梳理零件需求、编制采购报表，收货后逐项核对并完成组装。',
  },
  {
    id: 'tendon-hand',
    title: '绳驱灵巧手',
    summary: '参照装配资料完成指节穿绳、舵盘安装和驱动绳连接，逐指检查拉动是否顺畅。',
  },
  {
    id: 'cabinet-manual',
    title: '床头柜装配说明书',
    summary: '用 SolidWorks 制作装配步骤图，用 CorelDRAW 排版。独立完成 6 页说明书，涵盖 17 项零部件和 10 步安装图解，通过致欧家居招聘测试。',
  },
  {
    id: 'vr-hand',
    title: 'VR 遥操作机械手',
    summary: '遥操作实验平台实拍，展示机械臂末端与灵巧手的集成方式。',
  },
  {
    id: 'allegro-hand',
    title: 'Allegro Hand V5 操作学习',
    summary: '通过厂商手册了解灵巧手的结构与操作，配图为手册封面。',
  },
]

export const capabilities = [
  {
    title: '机械设计与优化',
    english: 'MECHANICAL DESIGN',
    icon: 'M12 2 22 7.5v9L12 22 2 16.5v-9Z M2 7.5 12 13l10-5.5 M12 13v9 M7 5l10 5.3',
    description: '完成零件参数化建模与整机装配，结合试装和运动测试定位问题、修改结构。',
    tools: 'SolidWorks · 三维装配',
  },
  {
    title: '工程制图',
    english: 'TECHNICAL DRAWING',
    icon: 'M2 3v8m20-8v8M2 7h20M5 4 2 7l3 3m14-6 3 3-3 3M4 14h16v7H4z',
    description: '绘制装配图与零件图，用剖视图表达配合关系，标注尺寸、公差及表面粗糙度。',
    tools: 'SolidWorks · AutoCAD',
  },
  {
    title: '制造与仿真',
    english: 'MANUFACTURING',
    icon: 'M7 2h10v6l-4 4h-2L7 8zM7 6h10m-5 6v3M5 18h14M2 22h20',
    description: '完成 FDM 打印切片、参数调整与样件试装，掌握数控编程和注塑成型分析的基本操作。',
    tools: 'Mastercam · Moldflow · 3D 打印',
  },
  {
    title: '机电一体化',
    english: 'MECHATRONICS',
    icon: 'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
    description: '从零搭建机械臂和灵巧手，完成接线、舵机驱动与多关节联动调试。',
    tools: 'Arduino · 舵机控制',
  },
  {
    title: '智能机器人',
    english: 'ROBOTICS',
    icon: 'M2 9V3h6m8 0h6v6M2 15v6h6m8 0h6v-6M7 12a5 5 0 1 0 10 0 5 5 0 1 0-10 0M10 12h4m-2-2v4',
    description: '搭建主从臂遥操作平台，采集视觉数据并训练模型，联调相机识别与抓取分拣。',
    tools: 'ROS · Python · LeRobot',
  },
  {
    title: '工程与团队协作',
    english: 'COLLABORATION',
    icon: 'M8 2h8v6H8zM12 8v5M5 16v-3h14v3M2 16h6v6H2zm14 0h6v6h-6z',
    description: '整理 PDM 标准件数据，编排装配说明书，借助 AI 比较结构方案。在校级大创中协调分工与进度。',
    tools: 'PDM · CorelDRAW · AI 工具',
  },
]
