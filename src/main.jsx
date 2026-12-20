import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { capabilities, email, otherProjects, phone, projects } from './content'
import './styles.css'

const media = (file) => window.portfolioMedia?.[file] ?? import.meta.env.BASE_URL + 'media/' + file
const resume = { id: 'resume', title: '钱子涵 · 机械设计实习生', pages: [
  ['个人简历', 'resume-1.jpg'], ['作品选页', 'resume-2.jpg'],
] }
const certificates = [
  { label: '2025', title: '全国大学生数学竞赛（广东省）一等奖', pages: [['获奖证书', 'math-award.jpg']] },
  { label: '2025', title: '蓝桥杯 Python 程序设计 B 组省级三等奖', pages: [['获奖证书', 'lanqiao-award.jpg']] },
  { label: '专利', title: '一种多角度超硬材料打磨机及视觉基准建立方法', pages: [['发明专利证书', 'patent.jpg']] },
]
const drawings = [
  ['整机装配图', 'assembly.png'], ['齿轮轴', 'part-1.png'], ['从动轴', 'part-2.png'],
  ['箱盖', 'part-3.png'], ['箱体', 'part-4.png'],
]

function Viewer({ pages }) {
  const [page, setPage] = useState(0)
  const [zoom, setZoom] = useState(false)
  const [label, file] = pages[page]
  return (
    <div className="viewer">
      <div className="viewer-tools">
        {pages.length === 1 ? <span>{label}</span> : pages.map(([name], i) => (
          <button key={name} aria-pressed={page === i} onClick={() => { setPage(i); setZoom(false) }}>{name}</button>
        ))}
        <button className="zoom" onClick={() => setZoom(!zoom)}>{zoom ? '适应窗口' : '放大查看'}</button>
      </div>
      <div className="viewport" key={file} tabIndex={0} aria-label={label}>
        <button className={zoom ? 'enlarged' : ''} onClick={() => setZoom(!zoom)} aria-label={zoom ? '缩小图片' : '放大图片'}>
          <img src={media(file)} alt={label} />
        </button>
      </div>
    </div>
  )
}

function ProjectDetails({ project }) {
  const { id, details, comparison } = project
  if (id === 'collection') return (
    <div className="other-projects">
      {otherProjects.map(item => (
        <article className="other-project" key={item.id}>
          <img src={media(item.id + '.webp')} alt={item.title} loading="lazy" />
          <div><h3>{item.title}</h3><p>{item.summary}</p></div>
        </article>
      ))}
    </div>
  )
  return (
    <>
      <dl className="case-notes">
        {details.map(([label, text]) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}
      </dl>
      {comparison && (
        <div className="comparison">
          <p><span>改造前</span>{comparison[0]}</p>
          <p><span>改造后</span>{comparison[1]}</p>
        </div>
      )}
      {id === 'gearbox' && <Viewer pages={drawings} />}
      {id === 'coating' && (
        <figure className="delivery">
          <img src={media('coating.webp')} alt={project.imageAlt} />
          <figcaption>设备示意图</figcaption>
        </figure>
      )}
      {project.video && (
        <div className={'case-gallery case-gallery--' + id}>
          {id === 'lerobot' && (
            <figure>
              <div className="annotated">
                <img src={media('lerobot-comparison.webp')} alt="上方为复刻机械臂，下方为改造后的 SolidWorks 装配模型" />
                <svg viewBox="0 0 400 400" aria-label="机械臂改造位置" role="img">
                  <g fill="none" stroke="#ed721d" strokeWidth="1.6">
                    <ellipse cx="199" cy="307" rx="31" ry="16" />
                    <path d="M168 307H138" />
                    <circle cx="241" cy="275" r="21" />
                    <path d="M262 275H279" />
                    <circle cx="206" cy="344" r="21" />
                    <path d="M227 344H256" />
                  </g>
                  <text x="132" y="312" textAnchor="end">结构改造</text>
                  <text x="284" y="280">末端换成三指夹爪</text>
                  <text x="261" y="349">底盘改造位置</text>
                </svg>
              </div>
              <figcaption>复刻机械臂与改造后的装配模型</figcaption>
            </figure>
          )}
          {id === 'openarm' && (
            <figure>
              <img src={media('openarm-scan.webp')} alt="相机框选物体条码，终端显示识别结果" />
              <figcaption>条码识别</figcaption>
            </figure>
          )}
          <figure className="case-demo">
            <video controls playsInline preload="none" src={media(id + '.mp4')} poster={media(id + '.webp')} aria-label={project.title + '演示'} />
            <figcaption>项目演示</figcaption>
          </figure>
          {id === 'openarm' && (
            <figure>
              <img src={media('openarm-terminal.webp')} alt="RViz 中的双臂机器人模型与终端运行日志" />
              <figcaption>RViz 与终端日志</figcaption>
            </figure>
          )}
        </div>
      )}
    </>
  )
}

function App() {
  const heroVideo = useRef(null)
  const projectGrid = useRef(null)
  const projectDialog = useRef(null)
  const [projectImagesReady, setProjectImagesReady] = useState(false)
  const [activeProject, setActiveProject] = useState(null)

  useEffect(() => {
    const video = heroVideo.current
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let inView = false
    let readyToPlay = false
    let startupTimer

    function syncPlayback() {
      if (!readyToPlay || !inView || document.hidden || preference.matches || navigator.connection?.saveData) {
        video.pause()
        return
      }

      if (!video.hasAttribute('src')) video.src = media('hero-wireframe.mp4')
      video.play().catch(() => {})
    }

    function afterPageLoad() {
      // Let the title and poster paint before requesting the decorative video.
      startupTimer = window.setTimeout(() => {
        readyToPlay = true
        syncPlayback()
      }, 600)
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      syncPlayback()
    })
    observer.observe(video)
    if (document.readyState === 'complete') afterPageLoad()
    else window.addEventListener('load', afterPageLoad, { once: true })
    preference.addEventListener('change', syncPlayback)
    document.addEventListener('visibilitychange', syncPlayback)

    return () => {
      observer.disconnect()
      window.clearTimeout(startupTimer)
      window.removeEventListener('load', afterPageLoad)
      preference.removeEventListener('change', syncPlayback)
      document.removeEventListener('visibilitychange', syncPlayback)
      video.pause()
    }
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setProjectImagesReady(true)
      observer.disconnect()
    }, { rootMargin: '240px 0px' })
    observer.observe(projectGrid.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (activeProject) {
      projectDialog.current.showModal()
      projectDialog.current.scrollTop = 0
    }
  }, [activeProject])

  return (
    <>
      <main>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <video ref={heroVideo} className="hero-media" poster={media('hero-wireframe.jpg')}
            preload="none" muted loop playsInline aria-hidden="true" />
          <div className="hero-shade" />
          <div className="hero-shell shell">
            <header className="site-header">
              <a className="wordmark" href="#home">
                <span className="brand-mark" aria-hidden="true"><i /><i /></span>
                <span>钱子涵<small>QIAN ZIHAN</small></span>
              </a>
              <nav aria-label="主要导航">
                <a href="#about">个人经历</a><a href="#work">精选项目</a><a href="#skills">专业能力</a><a href="#awards">竞赛与科研</a>
              </nav>
              <a className="button button-outline" href="#contact">联系我</a>
            </header>
            <div className="hero-content">
              <p className="eyebrow"><span /> 钱子涵 · 机械设计实习生</p>
              <h1 className="display" id="hero-title">MECHANICAL<br /><em>ENGINEERING</em></h1>
              <p className="hero-description">专注机械结构设计、整机建模与智能机器人开发。<br />从三维设计到实物装配，让设计经得起验证。</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#work">浏览精选项目</a>
                <button className="button button-outline" onClick={() => setActiveProject(resume)}>查看个人简历</button>
              </div>
            </div>
            <div className="hero-bottom">
              <a href="#about" className="scroll-link"><span aria-hidden="true" />继续浏览</a>
            </div>
          </div>
        </section>

        <section className="section about shell" id="about" aria-labelledby="about-title">
          <p className="section-kicker">ABOUT <span /> 个人经历</p>
          <div className="about-grid">
            <div className="about-copy">
              <h2 id="about-title">把设计落实到<br />图纸与样机。</h2>
              <p>我是钱子涵，机械设计制造及其自动化专业本科在读。我用 SolidWorks 完成工业设备的整机建模与工程制图，也在机械臂的装配和运动测试中发现问题、改进结构。</p>
              <a className="text-link" href={'mailto:' + email}>{email}</a>
            </div>
            <div className="experience">
              <div>
                <span>2026.07 — 2026.09 · 机械设计实习</span>
                <h3>深圳市曼恩斯特科技股份有限公司</h3>
                <p>承担六辊涂布设备整机建模与工程图交付，及时向上级反馈并解决建模中发现的结构问题，为 PDM 系统上线整理标准件数据。</p>
              </div>
              <div>
                <span>项目周期　2025.10–2026.01、2026.03–2026.06</span>
                <h3>深圳磐晶科技有限公司</h3>
                <p>实习期间改造机械臂底盘、复现 ROS 扫码分拣流程，完成智能设备采购报表、到货核对、装配与调试。</p>
              </div>
            </div>
          </div>
          <dl className="metrics">
            <div><dt>整机装配零件</dt><dd>500<span>+</span></dd></div>
            <div><dt>二维工程图交付</dt><dd>100<span>+</span></dd></div>
          </dl>
        </section>

        <section className="work section" id="work" aria-labelledby="work-title">
          <div className="shell">
            <p className="section-kicker">SELECTED WORK <span /></p>
            <div className="section-heading">
              <h2 id="work-title">精选项目</h2><p>整机建模、工程制图与机器人系统实践</p>
            </div>
            <div className="project-grid" ref={projectGrid}>
              {projects.map((project, index) => (
                <article className={'project project--' + project.id} key={project.id}>
                  <figure className="project-visual">
                    <img src={projectImagesReady ? media(project.image || project.id + '.webp') : undefined} alt={project.imageAlt}
                      loading="lazy" decoding="async" />
                    <figcaption>{project.caption}</figcaption>
                  </figure>
                  <div className="project-copy">
                    <p className="project-category"><span>0{index + 1}</span>{project.category}</p>
                    <h3>{project.title}</h3>
                    <p className="project-summary">{project.summary}</p>
                    <button type="button" className="text-link" aria-label={'查看' + project.title + '详情'} onClick={() => setActiveProject(project)}>
                      {project.id === 'collection' ? '查看其他项目' : '查看项目'} <span aria-hidden="true">↗</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section shell" id="skills" aria-labelledby="skills-title">
          <p className="section-kicker">CAPABILITIES <span /></p>
          <div className="section-heading"><h2 id="skills-title">专业能力</h2></div>
          <div className="skills-grid">
            {capabilities.map(skill => (
              <article className="skill" key={skill.title}>
                <p className="skill-label">
                  <svg width="30" height="30" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.35" fill="none" aria-hidden="true"><path d={skill.icon} /></svg>
                  {skill.english}
                </p>
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
                <p className="skill-tools">{skill.tools}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section shell awards" id="awards" aria-labelledby="awards-title">
          <p className="section-kicker">AWARDS &amp; RESEARCH <span /></p>
          <div className="section-heading"><h2 id="awards-title">竞赛与科研</h2></div>
          <ul>
            {certificates.map(item => (
              <li key={item.title}>
                <span>{item.label}</span><h3>{item.title}</h3>
                <button className="text-link" aria-label={'查看证书 · ' + item.title} onClick={() => setActiveProject(item)}>查看证书 ↗</button>
              </li>
            ))}
            <li><span>校级大创</span><h3>大学生创新创业训练计划项目负责人</h3></li>
          </ul>
        </section>
      </main>

      <footer className="contact" id="contact" aria-labelledby="contact-title">
        <div className="shell contact-shell">
          <p className="section-kicker">CONTACT <span /> 联系方式</p>
          <div className="contact-main">
            <h2 className="display" id="contact-title">LET'S<br /><em>CONNECT.</em></h2>
            <p>正在寻找机械设计、机械结构及智能机器人方向的实习机会。<br />
              <strong>可连续实习 6 个月以上</strong>，确认入职后可在公司附近租房，计划在深圳长期发展。</p>
          </div>
          <div className="contact-bottom">
            <div><span>邮箱</span><a href={'mailto:' + email}>{email}</a></div>
            <div><span>电话</span><a href={'tel:+86' + phone}>{phone}</a></div>
            <a className="text-link" href="#home">返回顶部</a>
          </div>
        </div>
      </footer>

      <dialog className={activeProject?.pages ? 'document-dialog' : 'case-dialog--wide'}
        ref={projectDialog} onClose={() => setActiveProject(null)} aria-labelledby="project-title">
        {activeProject && (
          <div className="case-study">
            <form method="dialog">
              {activeProject === resume && <a href={media('resume.pdf')} download="钱子涵-机械设计实习生-简历与作品.pdf" className="text-link">下载简历 PDF ↓</a>}
              {activeProject.category && <p className="project-category">{[activeProject.category, activeProject.period].filter(Boolean).join(' / ')}</p>}
              <button type="submit" className="button button-outline" autoFocus>关闭</button>
            </form>
            <h2 id="project-title">{activeProject.title}</h2>
            {activeProject.pages ? <Viewer pages={activeProject.pages} /> : <ProjectDetails project={activeProject} />}
          </div>
        )}
      </dialog>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
