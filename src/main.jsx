import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { capabilities, email, otherProjects, phone, projects } from './content'
import './styles.css'

const media = (file) => import.meta.env.BASE_URL + 'media/' + file
const otherProjectCollection = { id: 'other', title: '其他项目' }

function App() {
  const heroVideo = useRef(null)
  const projectGrid = useRef(null)
  const projectDialog = useRef(null)
  const [projectImagesReady, setProjectImagesReady] = useState(false)
  const [activeProject, setActiveProject] = useState(null)
  const showOpenArmScreenshots = activeProject?.id === 'openarm'
  const showOtherProjects = activeProject?.id === otherProjectCollection.id
  const detailImage = activeProject?.detailImage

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
    if (activeProject) projectDialog.current.showModal()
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
                <a href="#about">个人经历</a><a href="#work">精选项目</a><a href="#skills">个人优势</a>
              </nav>
              <a className="button button-outline" href="#contact">联系我</a>
            </header>
            <div className="hero-content">
              <p className="eyebrow"><span /> 机械工程作品集</p>
              <h1 className="display" id="hero-title">MECHANICAL<br /><em>ENGINEERING</em></h1>
              <p className="hero-description">从整机建模、工程图交付，到机器人原型验证。</p>
              <a className="button button-primary" href="#work">浏览精选项目</a>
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
              <p>我是钱子涵，专业是机械设计制造及其自动化。实习期间参与了工业设备的结构设计与工程图交付，以及机器人的结构适配和软硬件联调。</p>
              <a className="text-link" href={`mailto:${email}`}>{email}</a>
            </div>
            <div className="about-record">
              <dl className="metrics">
                <div><dt>整机模型零件</dt><dd>500<span>+</span></dd></div>
                <div><dt>二维工程图</dt><dd>100<span>+</span></dd></div>
              </dl>
              <div className="experience">
                <div>
                  <h3>深圳曼恩斯特 · 机械设计实习</h3>
                  <p>整机建模、工程图交付与结构改进</p>
                  <span>2026.07 — 2026.09</span>
                </div>
                <div>
                  <h3>深圳磐晶科技有限公司 · 实习</h3>
                  <p>机器人结构适配、ROS 调试与样机验证</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="work section" id="work" aria-labelledby="work-title">
          <div className="shell">
            <p className="section-kicker">SELECTED WORK <span /></p>
            <div className="section-heading">
              <h2 id="work-title">精选项目</h2><p>整机机械设计与机器人系统实践</p>
            </div>
            <div className="project-grid" ref={projectGrid}>
              {projects.map((project) => (
                <article className={`project project--${project.id}`} key={project.id}>
                  <figure className="project-visual">
                    <img src={projectImagesReady ? media(project.id + '.webp') : undefined} alt={project.imageAlt}
                      loading="lazy" decoding="async" />
                    <figcaption>{project.caption}</figcaption>
                  </figure>
                  <div className="project-copy">
                    <p className="project-category">{project.category}</p>
                    <h3>{project.title}</h3>
                    <p className="project-summary">{project.summary}</p>
                    <button type="button" className="text-link" aria-label={`查看${project.title}详情`} onClick={() => setActiveProject(project)}>
                      查看项目
                    </button>
                  </div>
                </article>
              ))}
              <article className="project project--collection">
                <figure className="project-visual">
                  <img src={projectImagesReady ? media('gearbox.webp') : undefined} alt="一级减速器装配图局部"
                    loading="lazy" decoding="async" />
                  <figcaption>装配图节选</figcaption>
                </figure>
                <div className="project-copy">
                  <h3>{otherProjectCollection.title}</h3>
                  <p className="project-summary">机器人样机、工程制图与装配说明书。</p>
                  <button type="button" className="text-link" onClick={() => setActiveProject(otherProjectCollection)}>
                    查看其他项目
                  </button>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section shell" id="skills" aria-labelledby="skills-title">
          <p className="section-kicker">CAPABILITIES <span /></p>
          <div className="section-heading"><h2 id="skills-title">个人优势</h2></div>
          <div className="skills-grid">
            {capabilities.map((skill) => (
              <article className="skill" key={skill.title}>
                <p className="skill-label">{skill.english}</p>
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
                <p className="skill-tools">{skill.tools}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="contact" id="contact" aria-labelledby="contact-title">
        <div className="shell contact-shell">
          <p className="section-kicker">CONTACT <span /> 联系方式</p>
          <div className="contact-main">
            <h2 className="display" id="contact-title">LET'S<br /><em>CONNECT.</em></h2>
            <p>期待交流机械设计实习、机器人与智能制造项目。</p>
          </div>
          <div className="contact-bottom">
            <div><span>邮箱</span><a href={`mailto:${email}`}>{email}</a></div>
            <div><span>电话</span><a href={`tel:+86${phone}`}>{phone}</a></div>
            <a className="text-link" href="#home">返回顶部</a>
          </div>
        </div>
      </footer>

      <dialog className={showOpenArmScreenshots || showOtherProjects || detailImage ? 'case-dialog--wide' : undefined}
        ref={projectDialog} onClose={() => setActiveProject(null)} aria-labelledby="project-title">
        {activeProject && (
          <div className="case-study">
            <form method="dialog"><button type="submit" className="button button-outline" autoFocus>关闭</button></form>
            {activeProject.category && <p className="project-category">{activeProject.category} / {activeProject.period}</p>}
            <h2 id="project-title">{activeProject.title}</h2>
            {showOtherProjects ? (
              <div className="other-projects">
                {otherProjects.map((project) => (
                  <article className="other-project" key={project.id}>
                    <img src={media(project.id + '.webp')} alt={project.imageAlt} loading="lazy" />
                    <div>
                      <h3>{project.title}</h3>
                      <p>{project.summary}</p>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <>
                <p>{activeProject.details}</p>
                <div className={`case-gallery case-gallery--${activeProject.id}`}>
                  {showOpenArmScreenshots && (
                    <figure>
                      <img src={media('openarm-scan.webp')} alt="相机画面框选出物体条码，终端显示识别结果" />
                      <figcaption>条码识别</figcaption>
                    </figure>
                  )}
                  {detailImage && (
                    <figure>
                      <img src={media(detailImage.file)} alt={detailImage.alt} />
                      <figcaption>{detailImage.caption}</figcaption>
                    </figure>
                  )}
                  <figure className="case-demo">
                    {activeProject.video ? (
                      <video controls playsInline preload="none" src={media(activeProject.id + '.mp4')}
                        poster={media(activeProject.id + '.webp')} aria-label={`${activeProject.title}演示`} />
                    ) : (
                      <img src={media(activeProject.id + '.webp')} alt={activeProject.imageAlt} />
                    )}
                    <figcaption>{activeProject.video ? '项目演示' : activeProject.caption}</figcaption>
                  </figure>
                  {showOpenArmScreenshots && (
                    <figure>
                      <img src={media('openarm-terminal.webp')} alt="RViz 中的双臂机器人模型与终端运行日志" />
                      <figcaption>RViz 与终端日志</figcaption>
                    </figure>
                  )}
                </div>
              </>
            )}
          </div>
        )}
      </dialog>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)

