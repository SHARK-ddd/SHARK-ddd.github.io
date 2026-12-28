(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const n of i)if(n.type==="childList")for(const m of n.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&o(m)}).observe(document,{childList:!0,subtree:!0});function s(i){const n={};return i.integrity&&(n.integrity=i.integrity),i.referrerPolicy&&(n.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?n.credentials="include":i.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function o(i){if(i.ep)return;i.ep=!0;const n=s(i);fetch(i.href,n)}})();const l={name:"董鸣宇",englishName:"Mingyu Dong",city:"南京",education:"本科 · 2027 届",school:"南京工业职业技术大学",major:"物联网工程",jobStatus:"2027 届秋招 · 求职中",targetRole:"嵌入式开发工程师（C/C++）",email:"2861988016@qq.com",github:"https://github.com/SHARK-ddd",linkedin:"",avatar:"./images/avatar-placeholder.svg",resumeUrl:"",hero:{eyebrow:"HELLO, I'M MINGYU DONG",tagline:"物联网工程本科生，专注嵌入式与 OpenHarmony 开发——从传感器驱动、通信协议到云端联动的端到端落地；国家级二等奖 ×3、省级一等奖 ×2。"},aboutParagraphs:["南京工业职业技术大学物联网工程专业 2027 届本科生，成绩排名前 5%。主修 C 语言（98 分）、Python、单片机组成原理、Linux 操作系统与计算机网络，系统掌握了从底层驱动到网络协议、从单机系统到云端联动的完整技术链路。","现于江苏润开鸿数字科技有限公司教育研发部担任嵌入式开发实习生，参与智慧牧场、智慧药品柜等 OpenHarmony 项目，独立完成 9 个传感器驱动、A/B 双板条件编译与 MQTT 协议栈移植；此前在中国电信苏州太湖信息中心参与 Tier3+ 级数据中心暖通运维。","职业方向为嵌入式开发：第一志愿 C/C++ 工程师（嵌入式方向），第二志愿软件工程师（机器人方向），意向广东 / 深圳。希望长期深耕「传感器—协议—云端」的端到端系统，做一名跨领域串接者（Bridge Person）。"],careerDirection:"长期深耕嵌入式系统与物联网全栈，做「从传感器到协议到云端」的端到端串接者。",site:{version:"V1.0",builtWith:"HTML · CSS · JavaScript · Vite"}},S={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function a(e=""){return String(e).replace(/[&<>"']/g,t=>S[t])}function u(e=""){const t=String(e).trim();return/^(https?:\/\/|mailto:|\.\/|\/|#)/i.test(t)?a(t):""}function h(e,t){return(Array.isArray(e)?e:[]).map(t)}const A=[{id:"home",label:"首页"},{id:"about",label:"关于我"},{id:"skills",label:"技术能力"},{id:"projects",label:"项目作品"},{id:"experience",label:"工作经历"},{id:"honors",label:"荣誉奖项"},{id:"contact",label:"联系我"}];function $(){const e=u(l.resumeUrl);return`
    <header class="site-header" id="site-header">
      <div class="container nav-inner">
        <a class="brand" href="#home" aria-label="返回首页">
          <span class="brand__mark" aria-hidden="true">P<span class="brand__dot"></span></span>
          <span class="brand__text">
            <strong>${a(l.name)}</strong>
            <small>PORTFOLIO</small>
          </span>
        </a>

        <nav class="nav-links" id="nav-links" aria-label="主导航">
          ${A.map((t,s)=>`
                <a class="nav-link${s===0?" is-active":""}" href="#${t.id}" data-nav="${t.id}">
                  ${a(t.label)}
                </a>
              `).join("")}
        </nav>

        <div class="nav-actions">
          ${e?`<a class="btn btn--primary btn--sm nav-resume" href="${e}" download aria-label="下载个人简历">
                  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v10m0 0 4-4m-4 4-4-4M4 15v2h12v-2"/></svg>
                  <span>下载简历</span>
                </a>`:""}
          <button class="nav-toggle" id="nav-toggle" type="button" aria-label="打开导航菜单" aria-expanded="false" aria-controls="nav-links">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>
  `}function x(){const e=document.getElementById("site-header"),t=document.getElementById("nav-toggle"),s=document.getElementById("nav-links"),o=Array.from(document.querySelectorAll("[data-nav]")),i=o.map(d=>document.getElementById(d.dataset.nav)).filter(Boolean),n=()=>{s==null||s.classList.remove("is-open"),t==null||t.classList.remove("is-open"),t==null||t.setAttribute("aria-expanded","false"),t==null||t.setAttribute("aria-label","打开导航菜单")};t==null||t.addEventListener("click",()=>{const d=!s.classList.contains("is-open");s.classList.toggle("is-open",d),t.classList.toggle("is-open",d),t.setAttribute("aria-expanded",String(d)),t.setAttribute("aria-label",d?"关闭导航菜单":"打开导航菜单")}),o.forEach(d=>d.addEventListener("click",n)),document.addEventListener("click",d=>{e!=null&&e.contains(d.target)||n()}),document.addEventListener("keydown",d=>{d.key==="Escape"&&n()});const m=()=>{e==null||e.classList.toggle("is-scrolled",window.scrollY>12)};if(window.addEventListener("scroll",m,{passive:!0}),m(),"IntersectionObserver"in window&&i.length){const d=new IntersectionObserver(r=>{const p=r.filter(c=>c.isIntersecting).sort((c,v)=>v.intersectionRatio-c.intersectionRatio)[0];p&&o.forEach(c=>{c.classList.toggle("is-active",c.dataset.nav===p.target.id)})},{rootMargin:"-40% 0px -50% 0px",threshold:[0,.25,.5]});i.forEach(r=>d.observe(r))}}function C(){return`
    <div class="hero-visual" aria-hidden="true">
      <svg class="hero-diagram" viewBox="0 0 520 470" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="hero-grid" width="26" height="26" patternUnits="userSpaceOnUse">
            <path d="M26 0H0v26" stroke="#E2E8F0" stroke-width="1"/>
          </pattern>
          <linearGradient id="chip-fill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#FFFFFF"/>
            <stop offset="1" stop-color="#EFF6FF"/>
          </linearGradient>
        </defs>

        <rect x="8" y="8" width="504" height="454" rx="20" fill="url(#hero-grid)"/>
        <rect x="8.5" y="8.5" width="503" height="453" rx="19.5" stroke="#DCE6F3"/>

        <g stroke="#93C5FD" stroke-width="1.5">
          <path d="M4 34h24M34 4v24M492 34h24M486 4v24M4 436h24M34 442v24M492 436h24M486 442v24"/>
        </g>

        <g class="hero-traces" stroke="#2563EB" stroke-width="2" stroke-linecap="round">
          <path class="trace-flow" d="M180 190H112c-14 0-24-10-24-24v-40"/>
          <path class="trace-flow trace-flow--delay" d="M340 190h68c14 0 24-10 24-24v-40"/>
          <path class="trace-flow trace-flow--delay2" d="M180 292h-68c-14 0-24 10-24 24v42"/>
          <path class="trace-flow" d="M340 292h68c14 0 24 10 24 24v42"/>
        </g>

        <g fill="#2563EB">
          <circle cx="88" cy="126" r="4"/><circle cx="432" cy="126" r="4"/>
          <circle cx="88" cy="358" r="4"/><circle cx="432" cy="358" r="4"/>
        </g>

        <g class="hero-node">
          <rect x="34" y="86" width="108" height="40" rx="8" fill="#FFFFFF" stroke="#CBD5E1"/>
          <circle cx="52" cy="106" r="4" fill="#38BDF8"/>
          <text x="66" y="111" class="node-label">SENSOR</text>
        </g>
        <g class="hero-node">
          <rect x="378" y="86" width="108" height="40" rx="8" fill="#FFFFFF" stroke="#CBD5E1"/>
          <circle cx="396" cy="106" r="4" fill="#38BDF8"/>
          <text x="410" y="111" class="node-label">CLOUD</text>
        </g>
        <g class="hero-node">
          <rect x="34" y="358" width="108" height="40" rx="8" fill="#FFFFFF" stroke="#CBD5E1"/>
          <circle cx="52" cy="378" r="4" fill="#38BDF8"/>
          <text x="66" y="383" class="node-label">EDGE</text>
        </g>
        <g class="hero-node">
          <rect x="378" y="358" width="108" height="40" rx="8" fill="#FFFFFF" stroke="#CBD5E1"/>
          <circle cx="396" cy="378" r="4" fill="#38BDF8"/>
          <text x="410" y="383" class="node-label">DATA</text>
        </g>

        <g class="hero-chip">
          <rect x="170" y="170" width="180" height="142" rx="14" fill="url(#chip-fill)" stroke="#2563EB" stroke-width="2"/>
          <rect x="190" y="190" width="140" height="102" rx="8" fill="#FFFFFF" stroke="#BFDBFE"/>
          <path d="M190 216h140M190 266h140" stroke="#E2E8F0"/>
          <text x="260" y="234" text-anchor="middle" class="chip-label">EMBEDDED</text>
          <text x="260" y="264" text-anchor="middle" class="chip-sub">OPENHARMONY / AIoT</text>
          <g stroke="#2563EB" stroke-width="3" stroke-linecap="round">
            <path d="M198 170v-14M222 170v-14M246 170v-14M274 170v-14M298 170v-14M322 170v-14"/>
            <path d="M198 312v14M222 312v14M246 312v14M274 312v14M298 312v14M322 312v14"/>
            <path d="M170 200h-14M170 224h-14M170 260h-14M170 284h-14"/>
            <path d="M350 200h14M350 224h14M350 260h14M350 284h14"/>
          </g>
        </g>

        <text x="28" y="450" class="diagram-caption">FIG. 01 — SYSTEM OVERVIEW</text>
      </svg>
      <span class="hero-visual__tag hero-visual__tag--a">OpenHarmony</span>
      <span class="hero-visual__tag hero-visual__tag--b">MQTT / IoT</span>
    </div>
  `}function L(){const e=u(l.resumeUrl);return`
    <section class="hero" id="home">
      <div class="hero__actions-bg" aria-hidden="true"></div>
      <div class="container hero__inner">
        <div class="hero__content reveal">
          <p class="hero__eyebrow">
            <span class="pulse-dot" aria-hidden="true"></span>
            ${a(l.hero.eyebrow)}
          </p>
          <h1 class="hero__name">${a(l.name)}</h1>
          <p class="hero__role">${a(l.targetRole)}</p>
          <p class="hero__tagline">${a(l.hero.tagline)}</p>

          <div class="hero__buttons">
            <a class="btn btn--primary" href="#projects">
              查看项目作品
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12m0 0-5-5m5 5-5 5"/></svg>
            </a>
            ${e?`<a class="btn btn--outline" href="${e}" download>
                    下载个人简历
                    <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v10m0 0 4-4m-4 4-4-4M4 15v2h12v-2"/></svg>
                   </a>`:""}
            <a class="btn btn--ghost" href="#contact">联系我</a>
          </div>

          <dl class="hero__facts">
            <div><dt>BASE</dt><dd>${a(l.city)}</dd></div>
            <div><dt>STATUS</dt><dd>${a(l.jobStatus)}</dd></div>
            <div><dt>FOCUS</dt><dd>Embedded / AIoT</dd></div>
          </dl>
        </div>

        <div class="hero__visual reveal reveal--delay">
          <img class="hero__portrait" src="${a(l.avatar)}" alt="${a(l.name)} 的头像" onerror="this.classList.add('is-broken')" />
          ${C()}
        </div>
      </div>

      <div class="container hero__footer">
        <span>SCROLL TO EXPLORE</span>
        <span class="hero__footer-line"></span>
        <span>01 / 07</span>
      </div>
    </section>
  `}const I=[["姓名",l.name],["英文名称",l.englishName],["所在城市",l.city],["学历",l.education],["毕业院校",l.school],["专业",l.major],["求职状态",l.jobStatus],["目标岗位",l.targetRole],["电子邮箱",l.email],["GitHub",l.github]];function O(){return`
    <section class="section about" id="about">
      <div class="container">
        <SectionHeader
          index="02"
          kicker="ABOUT ME"
          title="关于我"
          description="专业背景、实践经历与职业方向。"
        />

        <div class="about__grid">
          <div class="about__body reveal">
            ${l.aboutParagraphs.map((e,t)=>`<p class="about__paragraph"><span class="about__paragraph-no">0${t+1}</span>${a(e)}</p>`).join("")}

            <div class="about__direction">
              <span class="about__direction-label">CAREER DIRECTION</span>
              <p>${a(l.careerDirection)}</p>
            </div>
          </div>

          <aside class="about__card reveal reveal--delay" aria-label="基础信息">
            <div class="about__card-head">
              <span>PROFILE DATA</span>
              <span class="about__card-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            </div>
            <dl class="about__list">
              ${I.filter(([,e])=>e&&String(e).trim()).map(([e,t])=>`
                    <div class="about__list-row">
                      <dt>${a(e)}</dt>
                      <dd>${a(t)}</dd>
                    </div>
                  `).join("")}
            </dl>
            <div class="about__card-foot">
              <span class="status-dot" aria-hidden="true"></span>
              PROFILE / ${a(l.site.version)}
            </div>
          </aside>
        </div>
      </div>
    </section>
  `}const E=[{code:"A",title:"编程语言与开发基础",english:"Languages & Fundamentals",items:[{name:"C 语言",level:"熟练",example:"课程 98 分；独立完成 9 个 OpenHarmony 传感器驱动，处理位运算拼接与回调函数"},{name:"Python",level:"掌握",example:"pandas 清洗 1 万余条传感器数据，matplotlib 可视化，完成逻辑回归二分类建模"},{name:"C++",level:"掌握",example:"面向对象与 STL，用于竞赛与嵌入式开发"},{name:"HTML / CSS / JavaScript",level:"了解",example:"开发配套 Web 监控大屏与 ECharts 可视化（辅助技能）"}]},{code:"B",title:"嵌入式与硬件技术",english:"Embedded & Hardware",items:[{name:"OpenHarmony 开发",level:"熟练",example:"DevEco Studio + GN/Ninja + BUILD.gn，BSP 驱动开发与条件编译"},{name:"通信协议（I2C / SPI / UART / Modbus RTU / RS-485）",level:"熟练",example:"16 路称重节点组网、9 传感器 I2C 共享总线"},{name:"MQTT",level:"掌握",example:"将 Paho MQTT 移植到 LiteOS_M + LWIP，发布/订阅上云"},{name:"开发板（Hi3861 / ESP32 / STM32 / RK3588）",level:"掌握",example:"多平台嵌入式项目落地与现场调试"}]},{code:"C",title:"软件与系统开发",english:"Software & Systems",items:[{name:"Linux 操作系统",level:"掌握",example:"系统环境配置、交叉编译与嵌入式边缘设备部署"},{name:"GN / Ninja 构建系统",level:"熟练",example:"A/B 双板宏条件编译，一份代码编译两种固件"},{name:"网络通信（TCP / HTTP / WebSocket）",level:"掌握",example:"TCP 直连路由器 JSON 远程控制，WebSocket 实时监控"},{name:"数据库 / 消息中间件",level:"了解",example:"PostgreSQL / Redis / AMQP 基础使用（项目接触）"}]},{code:"D",title:"AI 与智能应用",english:"AI & Intelligent Apps",items:[{name:"数据分析（pandas / matplotlib）",level:"掌握",example:"传感器数据清洗与多维可视化，逻辑回归 + ROC 曲线评估"},{name:"边缘 AI（YOLOv5 / PaddleOCR / OpenCV）",level:"了解",example:"目标检测与字符识别，部署至嵌入式边缘设备（竞赛）"},{name:"AIoT 端云协同",level:"掌握",example:"华为云 IoTDA 设备影子 + 规则引擎场景联动"},{name:"自动化与效率工具",level:"熟练",example:"编写脚本批量编译 16 节点固件，AI 编程工具提效工作流"}]}],T={熟练:{key:"advanced",hint:"能独立完成相关工作"},掌握:{key:"proficient",hint:"查阅文档后可完成任务"},了解:{key:"familiar",hint:"接触过，理解基本原理"}};function _(e){const t=T[e]||{key:"familiar",hint:""};return`<span class="skill-level skill-level--${t.key in{advanced:1,proficient:1,familiar:1}?t.key:"familiar"}" title="${a(t.hint)}">${a(e)}</span>`}function P(){return`
    <section class="section skills" id="skills">
      <div class="container">
        <SectionHeader
          index="03"
          kicker="TECHNICAL SKILLS"
          title="技术能力"
          description="以真实使用场景说明掌握程度，而不是百分比进度条。"
        />

        <div class="skills__grid">
          ${E.map(e=>`
                <article class="skill-card reveal">
                  <div class="skill-card__head">
                    <span class="skill-card__code">${a(e.code)}</span>
                    <div>
                      <h3>${a(e.title)}</h3>
                      <span class="skill-card__english">${a(e.english)}</span>
                    </div>
                  </div>
                  <ul class="skill-card__list">
                    ${e.items.map(t=>`
                          <li class="skill-item">
                            <div class="skill-item__top">
                              <span class="skill-item__name">${a(t.name)}</span>
                              ${_(t.level)}
                            </div>
                            <p class="skill-item__example">${a(t.example)}</p>
                          </li>
                        `).join("")}
                  </ul>
                </article>
              `).join("")}
        </div>

        <div class="skills__legend reveal">
          ${Object.entries(T).map(([e,t])=>`
                <span class="skills__legend-item">
                  ${_(e)}
                  <span>${a(t.hint)}</span>
                </span>
              `).join("")}
        </div>
      </div>
    </section>
  `}const g=[{id:"project-smart-farm",title:"智慧牧场物联网系统",domain:"嵌入式开发",duration:"2026.08 · 实习",summary:'基于 OpenHarmony 与 Hi3861 的 A/B 双板物联网系统，实现"感知—上传—分析—控制"完整闭环。',cover:"./images/project-edge-node.svg",tags:["OpenHarmony","Hi3861","MQTT","华为云 IoTDA","C"],background:"智慧牧场需实时监测牲畜生理参数（心率、血氧、体温）与环境参数（温湿度、光照、水位、GPS 位置），并根据数据自动控制执行器（电机、水泵、灯带、遮阳帘），实现无人值守管理。",goal:'用一份代码编译出传感器板（B 板）与执行器板（A 板）两种固件，打通"传感器采集 → MQTT 上云 → 规则引擎 → 执行器控制"的端到端链路。',architecture:["感知层：9 种传感器","应用层：采集与消息队列","传输层：WiFi + MQTT + LWIP","平台层：华为云 IoTDA","执行层：电机 / 水泵 / 灯带"],tech:[{component:"硬件平台",stack:"Hi3861（ARM Cortex-M0）",role:"传感器采集与执行器控制"},{component:"操作系统",stack:"OpenHarmony 4.1 LiteOS_M",role:"轻量实时系统 + CMSIS-RTOS"},{component:"构建系统",stack:"GN + Ninja",role:"A/B 双板宏条件编译"},{component:"通信协议",stack:"I2C / UART / ADC / PWM / MQTT",role:"传感器读写与云端上报"},{component:"云平台",stack:"华为云 IoTDA",role:"设备影子与规则引擎联动"}],responsibilities:{independent:['设计 A/B 双板架构，用 GN 宏实现"一份代码编译两种固件"',"独立完成 Paho MQTT 库到 Hi3861 / LiteOS_M / LWIP 的移植（6 类底层抽象接口）","编写 9 种传感器 / 执行器驱动，处理 I2C 地址转换与 WiFi 异步连接竞态","实现生产者-消费者多线程 + 消息队列，采集与通信解耦"],collaborative:["与团队协作完成云端规则引擎场景配置与联调"],others:[]},challenge:{problem:"WiFi 连接是异步事件，ConnectTo() 立即返回；若紧随其后初始化 MQTT，会导致 TCP 连接失败。",analysis:"Hi3861 的 WiFi 连接结果通过回调通知，而 LiteOS_M 无阻塞式系统调用（无 poll / select）。",solution:"在 connect_to_ap() 内用全局变量 g_wifi_connected 配合 osDelay 轮询等待，超时报错，确保 WiFi 就绪后再初始化 MQTT。",result:"连接成功率稳定，系统可持续上报 9 类传感器数据。"},results:["覆盖 9 种传感器采集与 WiFi / MQTT / TCP 全链路传输","实现夜间自动开灯、温度超标自动开遮阳帘、跌倒告警、远程投喂等场景","一份代码编译 A/B 两种固件，切换板型仅需修改一行注释"],showcase:{video:"",images:[],repo:"",docs:""}},{id:"project-smart-cabinet",title:"智慧药品柜（南向开发）",domain:"嵌入式开发",duration:"2026.08 — 2026.10 · 实习",summary:"面向医疗机构的物联网药品柜，完成 16 路称重节点标定与 RS-485 组网，支持 TCP/JSON 远程控制。",cover:"./images/project-iot-gateway.svg",tags:["Modbus RTU","RS-485","TCP","JSON","Hi3861"],background:"智慧药品柜通过 AI 人脸识别 + RFID 刷卡双因子认证实现药品安全存取，覆盖从底层 MCU 传感器到云端管理的端-边-云链路。",goal:"完成底层称重、温湿度、门禁、灯带等南向开发，打通 16 个称重节点的稳定组网与远程控制。",architecture:["感知层：称重 / 温湿度 / OLED","通信层：RS-485 + Modbus RTU","汇聚层：双 485 Hub","网络层：网口 → 路由器","应用层：TCP / JSON 远程控制"],tech:[{component:"硬件平台",stack:"Hi3861（南向 MCU）",role:"称重与门禁控制"},{component:"通信协议",stack:"Modbus RTU / RS-485",role:"16 路称重节点组网"},{component:"网络通信",stack:"TCP + JSON",role:"环境板直连路由器远程控制"},{component:"开发语言",stack:"C",role:"标定与称重检测代码"},{component:"构建脚本",stack:"批量编译脚本",role:"16 个独立 ID 节点固件"}],responsibilities:{independent:["负责 16 路称重节点的标定与称重检测代码开发调试","编写脚本批量编译 16 个独立 ID 节点固件","完成全部节点接线安装与称重功能验证","环境板代码调试：TCP 直连路由器，JSON 远程控制门锁 / 灯光 / 风扇"],collaborative:["配合团队完成南向整体开发与联调"],others:["北向 RK3588 人脸识别与后端 ServerJ（团队其他成员）"]},challenge:{problem:"RS-485 方向脚切换过早导致发送的最后一个字节被截断，称重数据偶发丢帧。",analysis:"半双工 RS-485 需在发送完成后才能把方向脚切回接收，过早切换会切断仍在发送的数据。",solution:"发送完成后等待 TxDone 标志再切换方向脚，配合 CRC16 校验过滤错误帧。",result:"16 路称重节点数据收发稳定，丢帧问题闭环。"},results:["16 路称重节点稳定轮询与超时容错","RS-485 经双 485 Hub 汇聚组网（非菊花链）","环境板支持 JSON 远程控制门锁、灯光、风扇"],showcase:{video:"",images:[],repo:"",docs:""}},{id:"project-esp32-window",title:"基于 ESP32 的自动关窗系统",domain:"物联网全栈",duration:"2026.03 — 2026.05 · 独立开发",summary:"独立完成的四层分布式物联网系统，通过 MQTT + 蓝牙实现环境监测、远程关窗与可视化监控。",cover:"./images/project-ai-workflow.svg",tags:["ESP32","MQTT","Android","蓝牙","WebSocket"],background:'远程感知并控制窗户开关需要跨越"设备—消息—云端—展示"多层；项目以两个 ESP32 节点 + 云端 Broker 构建完整闭环。',goal:"实现从物理感知到消息传输、数据处理再到可视化展示的完整物联网链路，支持远程监控与控制。",architecture:["感知层：两个 ESP32 节点","传输层：MQTT + Mosquitto Broker","控制层：蓝牙中继 + 本地执行","应用层：Android App ×2","展示层：Web 大屏监控"],tech:[{component:"硬件平台",stack:"ESP32 ×2",role:"终端 A 采集上报、终端 B 本地执行"},{component:"通信协议",stack:"MQTT / 蓝牙 / WiFi",role:"发布订阅 + 蓝牙中继"},{component:"应用开发",stack:"Android（远程控制 + 数据中继）",role:"全局管控与云端同步"},{component:"前端技术",stack:"HTML / CSS / JS + ECharts + WebSocket",role:"环境监控大屏"},{component:"消息中间件",stack:"Mosquitto Broker",role:"消息收发中枢"}],responsibilities:{independent:["独立完成四层架构设计与全部代码开发","开发远程控制 APP 与数据中继 APP","开发 Web 大屏环境监控页面","打通 MQTT 发布 / 订阅与蓝牙中继数据链路"],collaborative:[],others:[]},challenge:{problem:"蓝牙中继节点需在无云端直连的情况下，把设备状态实时同步到云端并回传控制指令。",analysis:"终端 B 通过蓝牙直连本地设备，但远程用户无法直接访问蓝牙网络，需要一条稳定的上行链路。",solution:"数据中继 APP 作为枢纽，蓝牙下发指令给终端 B，同时将状态经 MQTT 同步至云端，形成双向闭环。",result:"实现跨地域实时监控与远程关窗控制，数据链路实时稳定。"},results:['形成"物理感知 → 消息传输 → 数据处理 → 可视化"完整闭环',"两个 Android APP + 一个 Web 大屏，全部独立开发","支持远程监控、实时数据看板与远程控制指令下发"],showcase:{video:"",images:[],repo:"",docs:""}},{id:"project-stm32-door",title:"基于 STM32 的多模态门禁系统",domain:"嵌入式开发",duration:"2024.12 — 2025.03 · 独立开发",summary:"基于 STM32F103 的指纹 + RFID 刷卡 + 键盘密码三合一门禁系统，含安全锁定与管理员模式。",cover:"./images/project-industrial-vision.svg",tags:["STM32","UART","SPI","RFID","GPIO"],background:"传统门禁认证方式单一，需要一套集成多种认证方式、且具备防暴力破解能力的本地控制系统。",goal:"实现指纹、IC 卡、密码三种认证方式的统一门禁控制，并具备错误锁定与管理员管理能力。",architecture:["输入层：指纹 / RFID / 键盘","主控层：STM32F103","认证层：三级身份验证","执行层：继电器 + 电磁锁","存储层：SPI Flash 持久化"],tech:[{component:"硬件平台",stack:"STM32F103",role:"系统主控"},{component:"通信协议",stack:"UART / SPI / GPIO",role:"指纹模块、RFID 读卡、矩阵键盘、LCD"},{component:"认证机制",stack:"指纹比对 + IC 卡白名单 + 6 位密码",role:"三级身份验证"},{component:"存储",stack:"SPI Flash",role:"用户数据断电不丢失"},{component:"安全逻辑",stack:"错误计数 + 蜂鸣器报警",role:"连续 3 次错误锁定通道"}],responsibilities:{independent:["独立完成硬件搭建与全部固件开发","通过 UART 驱动光学指纹模块与 RC522 射频读写模块","通过 GPIO 扫描 4×4 矩阵键盘、并行总线驱动字符 LCD","实现错误计数、安全锁定与管理员模式"],collaborative:[],others:[]},challenge:{problem:"同一验证方式连续错误后需锁定该通道，同时要保证三种认证方式互不干扰。",analysis:"需要为每种认证方式独立计数，并在达到阈值时触发报警与锁定，而管理员操作需绕过普通锁定逻辑。",solution:"为指纹、IC 卡、密码分别维护错误计数，连续 3 次错误触发蜂鸣器报警 3 秒并锁定该通道；管理员模式通过指令录入新指纹、新增卡号、修改密码。",result:"三种认证任意一种通过即开门，安全锁定逻辑与管理员管理闭环。"},results:["三级身份验证：指纹 / IC 卡 / 密码任选其一即可开门","连续 3 次错误触发报警并锁定通道，防止暴力破解","管理员模式支持录入指纹、新增卡号、修改密码，数据断电不丢失"],showcase:{video:"",images:[],repo:"",docs:""}},{id:"project-fire-control",title:"智慧停车棚智能灭火控制系统",domain:"工业自动化",duration:"2026.12 · 校企联合实训",summary:"项目负责人：RS-485 多传感器采集 + 边缘计算研判 + PLC 分区灭火，实现停车棚火灾自动处置闭环。",cover:"./images/project-fire-control.svg",tags:["PLC","RS-485","Modbus","MQTT","OpenHarmony"],background:"电动车棚火灾蔓延快、夜间无人值守、后果严重，且现场常无有线宽带，需要一套断网也能可靠处置的自动灭火系统。",goal:'实现"火情采集 → 智能识别 → 自动处置 → 告警通知"闭环，本地处置优先、断网可独立运行。',architecture:["感知层：火焰 / 烟雾 / 温湿度","总线层：RS-485 + Modbus","控制层：PLC + 边缘计算板","执行层：电磁阀 / 声光 / 喷淋","通信层：4G 路由器 → 云平台"],tech:[{component:"控制核心",stack:"PLC（兼容 S7-200 SMART）",role:"本地硬实时执行保底"},{component:"边缘计算",stack:"RV1106 / DAYU210",role:"智能采集 + 联网 + MQTT"},{component:"工业通信",stack:"RS-485 / Modbus RTU / Modbus TCP",role:"多传感器接入与 PLC 通信"},{component:"物联网协议",stack:"MQTT（Mosquitto）",role:"本地消息服务 + 云端上报"},{component:"网络",stack:"4G 工业路由器（OpenWrt）",role:"无宽带联网 + 数据上云"}],responsibilities:{independent:["独立完成整套系统设备接线、通信参数配置与整机联调",'主导"PLC + 边缘计算板"双核心控制架构设计与落地',"搭建 RS-485 工业总线，完成多路传感器 Modbus 地址分配与数据解析","部署 Mosquitto 本地 MQTT 消息服务，打通发布 / 订阅链路","用 hdc 工具链完成 OpenHarmony HAP 在 DAYU210 的部署验证"],collaborative:["作为项目负责人带队完成现场交付与验收"],others:[]},challenge:{problem:"验收前一天系统偶发误报——棚内无火无人，阀门却差一点动作，排查只剩一个通宵。",analysis:"先换传感器、改波特率都无效后，改用串口助手抓取总线报文，从数据层面定位根因。",solution:"定位到三路火焰传感器 Modbus 从站地址出厂均为 1 造成冲突；且总线无终端电阻、屏蔽层两端接地形成地环路。逐支改址 1/2/3、总线两端加 120Ω 终端电阻、屏蔽层单端接地、强电与信号线分离、网关侧 CRC 双重确认。",result:"处理后连续 8 小时老化测试零误报，顺利通过现场验收。"},results:["一套可运行的停车棚智能灭火系统，通过现场验收","多传感器融合感知 + 分区自动喷淋 + 声光 / 语音双重告警 + 4G 数据上云",'沉淀"先看数据、再看物理层、最后怀疑器件"的排障方法'],showcase:{video:"",images:[],repo:"",docs:""}},{id:"project-ros-robot",title:"ROS 2 移动机器人导航系统",domain:"机器人",duration:"2026.12 · 公司项目",summary:"基于 Jetson Orin Nano 的 ROS 2 移动机器人，跑通 AMCL 定位 + Nav2 导航栈，并训练 / 部署 YOLO 边缘检测模型。",cover:"./images/project-ros-robot.jpg",tags:["ROS 2","Nav2","Jetson Orin Nano","YOLO","TensorRT"],background:"以 NVIDIA Jetson Orin Nano 为平台构建 ROS 2 移动机器人，目标是把经典导航栈与边缘 AI 检测跑通，探索感知到行动的具身闭环。",goal:"跑通 AMCL + NavFn + DWB 导航栈，并集成 YOLO 边缘检测，验证感知—规划—控制链路。",architecture:["感知层：RPLIDAR + 深度相机","定位层：AMCL + 里程计","规划层：NavFn 全局 + DWB 局部","控制层：底盘运动控制","视觉层：YOLO 边缘推理"],tech:[{component:"平台",stack:"Jetson Orin Nano（约 40 TOPS）",role:"车机主控 + 边缘推理"},{component:"系统",stack:"Ubuntu 20.04 + ROS 2 Foxy",role:"机器人开发环境"},{component:"导航",stack:"Nav2（AMCL + NavFn + DWB）",role:"定位、全局与局部规划"},{component:"视觉",stack:"YOLOv5 + TensorRT",role:"目标检测边缘部署"},{component:"硬件",stack:"RPLIDAR / Astra 深度相机 / STM32 底盘",role:"环境感知与运动执行"}],responsibilities:{independent:["搭建 ROS 2 工作空间（8 包运行版），含自建 nav_bringup 整合包","完成 AMCL 定位 + NavFn + DWB 导航栈配置与调参","用 udev 固定串口语义名，排查串口占用问题","开发 icar_motion_ctrl.py 独立底盘控制程序（分段减速 + 看门狗）","训练并用 TensorRT 部署火灾 / 交通标志 / 水果三类 YOLO 模型"],collaborative:[],others:[]},challenge:{problem:"更换 IMU 后机器人方向符号全部错乱，且 AMCL 未设初始位姿导致地图不显示。",analysis:'按"硬件 → 节点 → 通信 → TF → 规划 → 执行"分层验证，逐级缩小范围，而不是靠猜参数。',solution:"用 motion_sign_probe 逐环核对并重标定 sign / scale；为 AMCL 设置初始位姿以发布 map → odom 变换。",result:"导航栈跑通（AMCL + NavFn + DWB），底盘可稳定规划与执行。"},results:["跑通 AMCL + NavFn + DWB 经典导航栈","三条 AI 模型线：火灾检测、交通标志、水果识别（TensorRT 部署）",'沉淀"分层验证法"调试 SOP'],showcase:{video:"",images:["./images/project-ros-robot.jpg"],repo:"",docs:""}},{id:"project-smart-home-lab",title:"智慧家居实训台项目",domain:"系统集成",duration:"2026.11 · 实习",summary:"面向院校的智慧家居实训教学交付：产出 3 份实训文档，并完成 Home Assistant 实训台的 MQTT/Zigbee 接入与现场排障。",cover:"./images/project-smart-home.svg",tags:["Home Assistant","MQTT","Zigbee","Docker","Node-RED"],background:'面向高校 / 职业院校的智慧家居实训教学，需同时交付"学生能照着用"的实训材料，并调试一套 Home Assistant 实训台，打通 MQTT、Zigbee 设备接入链路，确保课堂演示可用。',goal:"让使用者知道系统怎么用——打开哪个界面、点哪里、怎么看设备、怎么控制、怎么确认生效；同时保证实训台的 MQTT / Zigbee 链路稳定可用。",architecture:["应用层：Home Assistant 界面","集成层：MQTT 集成 + Zigbee2MQTT","消息层：Mosquitto Broker","设备层：Zigbee 网关（CC2652）+ 传感器","容器层：Docker 加载项"],tech:[{component:"平台",stack:"Home Assistant（HAOS / Supervisor / Core）",role:"智能家居中枢"},{component:"消息",stack:"MQTT / Mosquitto / MQTTX",role:"消息代理与调试"},{component:"组网",stack:"Zigbee / Zigbee2MQTT / ZHA / CC2652",role:"设备接入与协调器"},{component:"容器",stack:"Docker",role:"加载项镜像分层与容器网络"},{component:"自动化",stack:"Node-RED",role:"窗帘控制流程"}],responsibilities:{independent:["产出 3 份实训文档：27 章设备节点教程、45 分钟配置讲解稿、15 分钟使用者培训词",'理清 Mosquitto 加载项与 MQTT 集成的关系，明确"Broker + 集成"缺一不可',"完成 Zigbee 网关接入配置（USB 串口 / TCP 透传两种模式，adapter: zstack）","分级定位三类独立故障：Z2M 镜像层摘要校验失败、SSH 加载项启动失败、HAOS OTA 更新失败","为 Zigbee 接入准备 ZHA 备用方案，避免单点依赖镜像拉取"],collaborative:["配合课堂现场演示与培训"],others:[]},challenge:{problem:"Zigbee2MQTT 镜像某层摘要校验失败，容器无法启动，且两次下载得到完全相同的坏摘要。",analysis:"同源 Filebrowser 镜像拉取成功 → 到 ghcr.io 网络未整体阻断；两次坏摘要相同 → 优先怀疑本地坏层缓存复用或上游对特定 blob 返回固定坏副本。",solution:'按"先分层（Broker / 集成 / 容器 / 网络）再逐层验证"定位，制定恢复路径：清本地缓存重装、另一台机器验证上游镜像、docker save/load 离线导入、换国内镜像源。',result:"定位到镜像层摘要校验失败根因，形成分级排障顺序，并准备 ZHA 备用方案避免单点依赖镜像拉取。"},results:["交付 3 份可直接用于课堂的实训文档（27 章教程 + 45 分钟讲解稿 + 15 分钟培训词）","理清 Mosquitto 加载项 vs MQTT 集成、adapter: zstack 等易混概念","分级定位 Zigbee2MQTT 镜像摘要、SSH 加载项、HAOS OTA 三类独立故障",'为 Zigbee 接入准备 ZHA 备用方案，沉淀"先分层再逐层验证"排障法'],showcase:{video:"",images:[],repo:"",docs:""}},{id:"project-smart-home-hall",title:"智慧家居体验厅项目",domain:"系统集成",duration:"2026.11 — 2026.12 · 实习",summary:"全屋智能体验厅组网与知识沉淀：华为融合网关 + 三层交换机组网、HA 与 Zigbee/Matter/MCP 协议分层、小智 AI 语音接入。",cover:"./images/project-smart-home-hall.svg",tags:["Home Assistant","华为网络","Zigbee","MCP","小智 AI"],background:'搭建全屋智能体验厅，需打通"网络出口—接入汇聚—智能家居平台—语音入口"整条链路，覆盖组网、协议分层、语音控制三个层次。',goal:"厘清现场网络设备定位与排障路线，跑通 HA + Zigbee 设备接入，并以小智 AI 语音作为演示入口，沉淀可复用的知识。",architecture:["出口层：AR580Pro 融合网关","汇聚层：S310 三层交换机","平台层：Home Assistant","设备层：Zigbee 协调器 + 11 台设备","语音层：小智 AI + MCP"],tech:[{component:"组网",stack:"华为 AR580Pro + S310-48T4X + 中兴 AX3000",role:"出口网关 + 接入汇聚 + 降级 AP"},{component:"平台",stack:"Home Assistant + Zigbee2MQTT + Mosquitto",role:"智能家居中枢与 Zigbee 网关"},{component:"协议",stack:"Zigbee / Thread / Matter / MCP",role:"设备组网与 AI 调用分层"},{component:"语音",stack:"小智 AI（ESP32）+ ASR / LLM / TTS",role:"语音入口"},{component:"推理",stack:"Atlas 200I DK A2（昇腾 310B）",role:"视觉推理"}],responsibilities:{independent:["产出《网络设备与协议知识点总结》，覆盖设备清单、排障路线、HA 搭建顺序、协议分层、语音接入全链路",'定位"进不去管理页"根因：网卡残留 PLC 调试静态 IP 且无默认网关（ARP 无应答），并形成排障 Checklist',"梳理 AR580Pro 出口 + S310 汇聚 + 中兴降级 AP 的组网拓扑与 192.168.5.x 全网段 IP 规划",'厘清 Zigbee / Thread / Matter / MCP 协议边界，明确"设备组网 vs AI 调软件"三层互不替代'],collaborative:["配合现场设备上架、组网与设备接入"],others:[]},challenge:{problem:"现场进不去设备管理页，初步怀疑设备故障。",analysis:'按"先查本机网段、再怀疑设备"排查：本机以太网卡被写成 PLC 调试用的静态 192.168.2.24、无默认网关，ping 网关返回"无法访问目标主机"（ARP 无应答）。',solution:"用 netsh 将网卡改回 DHCP 自动获取；长期方案把 PLC 迁到 192.168.5.30，全网段统一 5 网段，避免跨网段切换。",result:'恢复管理页访问；沉淀"排障先查本机网段再怀疑设备"的方法，并形成网络排障 Checklist。'},results:["梳理全屋智能体验厅组网拓扑与 192.168.5.x IP 规划","厘清 Zigbee / Thread / Matter / MCP 协议分层与语音接入链路","小智 AI 经 MCP 接入 HA，无需公网 IP / 端口映射 / DDNS"],showcase:{video:"",images:[],repo:"",docs:""}}],w=[...new Set(g.map(e=>e.domain).filter(Boolean))];function M(e){return h(e,t=>`<span class="tag">${a(t)}</span>`).join("")}function R(e){return h(e,(t,s,o)=>`
      <div class="arch-node">
        <span class="arch-node__index">${String(s+1).padStart(2,"0")}</span>
        <span>${a(t)}</span>
      </div>
      ${s<o.length-1?'<span class="arch-arrow" aria-hidden="true">→</span>':""}
    `).join("")}function H(e){return`
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>技术组件</th><th>使用技术</th><th>具体作用</th></tr></thead>
        <tbody>
          ${h(e,t=>`
              <tr>
                <td>${a(t.component)}</td>
                <td>${a(t.stack)}</td>
                <td>${a(t.role)}</td>
              </tr>
            `).join("")}
        </tbody>
      </table>
    </div>
  `}function F(e){return[["独立完成",e.independent,"primary"],["参与完成",e.collaborative,"secondary"],["团队其他成员",e.others,"muted"]].filter(([,s])=>Array.isArray(s)&&s.length).map(([s,o,i])=>`
        <div class="responsibility responsibility--${i}">
          <span class="responsibility__label">${s}</span>
          <ul>${h(o,n=>`<li>${a(n)}</li>`).join("")}</ul>
        </div>
      `).join("")}function B(e){return`
    <ol class="solution-steps">
      ${[["01","遇到的问题",e.problem],["02","分析过程",e.analysis],["03","解决方法",e.solution],["04","最终结果",e.result]].map(([s,o,i])=>`
            <li>
              <span class="solution-steps__no">${s}</span>
              <div>
                <strong>${o}</strong>
                <p>${a(i)}</p>
              </div>
            </li>
          `).join("")}
    </ol>
  `}function D(e={}){const t=[["项目源码",e.repo],["项目文档",e.docs],["演示视频",e.video]].map(([o,i])=>{const n=u(i);return n?`<a class="detail__link" href="${n}" target="_blank" rel="noopener noreferrer">${o}<span aria-hidden="true">↗</span></a>`:""}).join(""),s=h(e.images,(o,i)=>`<img src="${a(o)}" alt="项目展示图 ${i+1}" loading="lazy" onerror="this.classList.add('is-broken')" />`).join("");return!t&&!s?'<p class="detail__empty">[填写项目截图、演示视频或源码地址]</p>':`${s?`<div class="detail__gallery">${s}</div>`:""}${t?`<div class="detail__links">${t}</div>`:""}`}function N(e){return`
    <div class="detail">
      <div class="detail__hero">
        <img class="detail__cover" src="${a(e.cover)}" alt="${a(e.title)} 项目封面" onerror="this.classList.add('is-broken')" />
        <div class="detail__hero-content">
          <span class="detail__domain">${a(e.domain)} · ${a(e.duration)}</span>
          <h3 id="modal-title">${a(e.title)}</h3>
          <p>${a(e.summary)}</p>
          <div class="detail__tags">${M(e.tags)}</div>
        </div>
      </div>

      <div class="detail__blocks">
        <section class="detail__block">
          <div class="detail__block-head"><span>01</span><h4>项目背景</h4></div>
          <p>${a(e.background)}</p>
        </section>
        <section class="detail__block">
          <div class="detail__block-head"><span>02</span><h4>项目目标</h4></div>
          <p>${a(e.goal)}</p>
        </section>
        <section class="detail__block detail__block--wide">
          <div class="detail__block-head"><span>03</span><h4>系统架构</h4></div>
          <div class="architecture">${R(e.architecture)}</div>
        </section>
        <section class="detail__block detail__block--wide">
          <div class="detail__block-head"><span>04</span><h4>技术选型</h4></div>
          ${H(e.tech)}
        </section>
        <section class="detail__block detail__block--wide">
          <div class="detail__block-head"><span>05</span><h4>个人职责</h4></div>
          <div class="responsibilities">${F(e.responsibilities)}</div>
        </section>
        <section class="detail__block detail__block--wide">
          <div class="detail__block-head"><span>06</span><h4>技术难点与解决方案</h4></div>
          ${B(e.challenge)}
        </section>
        <section class="detail__block">
          <div class="detail__block-head"><span>07</span><h4>项目成果</h4></div>
          <ul class="detail__result-list">${h(e.results,t=>`<li>${a(t)}</li>`).join("")}</ul>
        </section>
        <section class="detail__block">
          <div class="detail__block-head"><span>08</span><h4>项目展示</h4></div>
          ${D(e.showcase)}
        </section>
      </div>
    </div>
  `}function j(){return`
    <section class="section projects" id="projects">
      <div class="container">
        <SectionHeader
          index="04"
          kicker="SELECTED PROJECTS"
          title="项目作品"
          description="通过架构、职责与问题解决过程展示真实能力。"
        />

        <div class="project-filters reveal" role="group" aria-label="项目分类筛选">
          <button class="filter-chip is-active" type="button" data-filter="all" aria-pressed="true">全部 <span>${g.length}</span></button>
          ${w.map(e=>`<button class="filter-chip" type="button" data-filter="${a(e)}" aria-pressed="false">${a(e)}</button>`).join("")}
        </div>

        <div class="projects__grid">
          ${g.map(e=>`
                <article class="project-card reveal" data-domain="${a(e.domain)}">
                  <button class="project-card__button" type="button" data-project="${a(e.id)}" aria-label="查看 ${a(e.title)} 详情">
                    <div class="project-card__cover">
                      <img src="${a(e.cover)}" alt="${a(e.title)} 项目封面" loading="lazy" onerror="this.classList.add('is-broken')" />
                      <span class="project-card__domain">${a(e.domain)}</span>
                    </div>
                    <div class="project-card__body">
                      <span class="project-card__duration">${a(e.duration)}</span>
                      <h3>${a(e.title)}</h3>
                      <p>${a(e.summary)}</p>
                      <div class="project-card__tags">${M(e.tags.slice(0,4))}</div>
                      <span class="project-card__more">查看详情 <span aria-hidden="true">→</span></span>
                    </div>
                  </button>
                </article>
              `).join("")}
        </div>
      </div>

      <div class="modal" id="project-modal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div class="modal__backdrop" data-close-modal></div>
        <div class="modal__panel" role="document">
          <div class="modal__bar">
            <button class="modal__close" type="button" data-close-modal aria-label="关闭项目详情">
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15"/></svg>
            </button>
          </div>
          <div class="modal__body" id="modal-body"></div>
        </div>
      </div>
    </section>
  `}function Q(){const e=document.getElementById("project-modal"),t=document.getElementById("modal-body"),s=document.querySelectorAll("[data-close-modal]");let o=null;const i=r=>{var p,c;!e||!t||!r||(o=document.activeElement,t.innerHTML=N(r),e.classList.add("is-open"),e.setAttribute("aria-hidden","false"),document.body.classList.add("modal-open"),(p=e.querySelector(".modal__panel"))==null||p.scrollTo({top:0}),(c=e.querySelector(".modal__close"))==null||c.focus())},n=()=>{var r;!e||!e.classList.contains("is-open")||(e.classList.remove("is-open"),e.setAttribute("aria-hidden","true"),document.body.classList.remove("modal-open"),(r=o==null?void 0:o.focus)==null||r.call(o))};document.querySelectorAll("[data-project]").forEach(r=>{r.addEventListener("click",()=>{const p=g.find(c=>c.id===r.dataset.project);i(p)})}),s.forEach(r=>r.addEventListener("click",n)),document.addEventListener("keydown",r=>{if(r.key==="Escape"&&n(),r.key==="Tab"&&(e!=null&&e.classList.contains("is-open"))){const p=Array.from(e.querySelectorAll("a[href], button:not([disabled])"));if(!p.length)return;const c=p[0],v=p[p.length-1];r.shiftKey&&document.activeElement===c?(r.preventDefault(),v.focus()):!r.shiftKey&&document.activeElement===v&&(r.preventDefault(),c.focus())}});const m=document.querySelectorAll(".filter-chip"),d=document.querySelectorAll(".project-card");m.forEach(r=>{r.addEventListener("click",()=>{const p=r.dataset.filter;m.forEach(c=>{const v=c===r;c.classList.toggle("is-active",v),c.setAttribute("aria-pressed",String(v))}),d.forEach(c=>{const v=p==="all"||c.dataset.domain===p;c.classList.toggle("is-filtered",!v),c.setAttribute("aria-hidden",String(!v))})})})}const U=[{company:"江苏润开鸿数字科技有限公司",department:"教育研发部",position:"嵌入式开发工程师（实习）",period:"2026.08 — 至今",responsibilities:["OpenHarmony BSP 驱动开发：编写 9 个传感器驱动模块，基于 I2C 共享总线与 GN/Ninja 构建","智慧牧场迭代：A/B 双板 MOTOR 宏条件编译，完成 Paho MQTT 到 LiteOS_M / LWIP 的移植","智慧药品柜南向开发：16 路称重节点标定与 RS-485 组网，TCP/JSON 远程控制","技术支持：为各项目提供远程 / 现场培训与设备部署，编写教程与技术方案文档"],scenario:{title:"A/B 双板固件混烧定位",description:"现场调试出现固件功能错乱，定位到 MOTOR 宏不仅控制代码分支、还控制云端设备凭证（_A / _B），混烧会导致云端下发错误指令。建立烧录检查清单后，烧录前确认宏状态与目标板型一致，问题闭环。"},growth:"系统掌握 OpenHarmony 轻量系统开发、驱动移植方法论与现场调试能力。"},{company:"中国电信苏州太湖国际信息中心",department:"暖通班",position:"运维实习生",period:"2026.07（约 1 个月）",responsibilities:["Tier3+ 级 IDC 机房暖通巡检（冷却塔 / 冷机 / 精密空调 / UPS / PDU）","参与 7×24 值守与应急响应","从设备运行参数做趋势分析并定位异常，配合完成 IT 运维工单"],scenario:{title:"设备运行参数趋势分析",description:"巡检中通过对比冷却塔、冷机等设备运行参数的历史趋势，识别潜在异常并提前介入，配合完成运维工单闭环。"},growth:"熟悉数据中心暖通与网络架构部署，建立从参数趋势定位异常的运维思维。"}];function W(){return`
    <section class="section experience" id="experience">
      <div class="container">
        <SectionHeader
          index="05"
          kicker="EXPERIENCE"
          title="工作经历"
          description="以具体工作场景、个人行动和实际结果描述经历。"
        />

        <div class="timeline">
          ${U.map((e,t)=>`
                <article class="timeline-item reveal">
                  <div class="timeline__rail" aria-hidden="true">
                    <span class="timeline__dot"></span>
                  </div>
                  <div class="timeline__date">${a(e.period)}</div>
                  <div class="timeline__card">
                    <div class="timeline__card-head">
                      <div>
                        <h3>${a(e.position)}</h3>
                        <p>${a(e.company)} <span aria-hidden="true">/</span> ${a(e.department)}</p>
                      </div>
                      <span class="timeline__no">${String(t+1).padStart(2,"0")}</span>
                    </div>

                    <div class="timeline__block">
                      <h4>主要职责</h4>
                      <ul class="timeline__list">
                        ${h(e.responsibilities,s=>`<li>${a(s)}</li>`).join("")}
                      </ul>
                    </div>

                    <div class="timeline__scene">
                      <span class="timeline__scene-label">TYPICAL SCENARIO</span>
                      <strong>${a(e.scenario.title)}</strong>
                      <p>${a(e.scenario.description)}</p>
                    </div>

                    <div class="timeline__growth">
                      <span>个人成长</span>
                      <p>${a(e.growth)}</p>
                    </div>
                  </div>
                </article>
              `).join("")}
        </div>
      </div>
    </section>
  `}const Z=[{category:"国家级奖项",items:[{title:"全球校园人工智能算法精英大赛（算法应用赛·智慧社区）",level:"国家级二等奖",date:"2025.12"},{title:"全国大学生物理实验竞赛",level:"国家级二等奖",date:"2025.12"},{title:'"发明杯"大学生专利创新大赛',level:"国家级二等奖",date:"2024.01"}]},{category:"省级奖项",items:[{title:"江苏省职业院校技能大赛（物联网应用开发赛项）",level:"省级一等奖",date:"2025.04"},{title:'"江苏工匠"信息技术行业职业技能竞赛（人工智能赛项）',level:"省级一等奖",date:"2024.11"},{title:"全国大学生电子设计竞赛（E 题·简易自行瞄准装置）",level:"省级二等奖",date:"2025.07"},{title:"全球校园人工智能算法精英大赛（省赛）",level:"省级二等奖",date:"2025.11"}]},{category:"奖学金与综合荣誉",items:[{title:"黄宝华奖学金",level:"全院仅 2 名",date:"2025.12"},{title:"国家励志奖学金",level:"国家级",date:"2024"},{title:"校二等奖学金",level:"校级",date:"2024.12 / 2025.12"},{title:'"自强自立先进个人"',level:"校级",date:"2024.12"},{title:'"创新创业先进个人"',level:"校级",date:"2024.12"},{title:"金葵花助学金",level:"校级",date:"2025.06"}]},{category:"技能证书",items:[{title:"英语 CET-4",level:"441 分",date:"2025.12"},{title:"C 语言计算机二级",level:"良好",date:""},{title:"普通话证书",level:"",date:""},{title:"驾驶证 C1",level:"",date:""}]}];function G(e){return e?`<span class="honor-badge ${e.includes("国家级")||e.includes("一等奖")?"honor-badge--gold":e.includes("省级")||e.includes("二等奖")?"honor-badge--silver":"honor-badge--muted"}">${a(e)}</span>`:""}function q(){return`
    <section class="section honors" id="honors">
      <div class="container">
        <SectionHeader
          index="06"
          kicker="HONORS & AWARDS"
          title="荣誉奖项"
          description="国家级二等奖 ×3、省级一等奖 ×2，以及奖学金与技能证书。"
        />

        <div class="honors__grid">
          ${Z.map(e=>`
                <article class="honor-group reveal">
                  <h3 class="honor-group__title">${a(e.category)}</h3>
                  <ul class="honor-group__list">
                    ${e.items.map(t=>`
                          <li class="honor-item">
                            <div class="honor-item__top">
                              <span class="honor-item__title">${a(t.title)}</span>
                              ${G(t.level)}
                            </div>
                            ${t.date?`<span class="honor-item__date">${a(t.date)}</span>`:""}
                          </li>
                        `).join("")}
                  </ul>
                </article>
              `).join("")}
        </div>
      </div>
    </section>
  `}const b=String(l.email).trim(),J=`mailto:${encodeURIComponent(b)}`,f=u(l.github)||"",k=u(l.linkedin)||"",y=u(l.resumeUrl),Y='<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',K='<svg viewBox="0 0 24 24"><path d="M9 19c-4 1.5-4-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.1-1.5 6.1-6.7A5.2 5.2 0 0 0 19.2 5a4.9 4.9 0 0 0-.1-3.6S17.6.9 14 3.2a12 12 0 0 0-7 0C3.4.9 2 1.4 2 1.4A4.9 4.9 0 0 0 1.9 5a5.2 5.2 0 0 0-1 3.8c0 5.2 3.1 6.4 6.1 6.7A3.4 3.4 0 0 0 6 19v3"/></svg>',V='<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4"/></svg>';function X({icon:e,label:t,text:s,href:o,external:i}){const n=`
    <span class="contact-channel__icon" aria-hidden="true">${e}</span>
    <div><span>${t}</span><strong>${a(s)}</strong></div>
    ${i?'<span class="contact-channel__arrow" aria-hidden="true">↗</span>':""}
  `;return o?`<a class="contact-channel" href="${o}"${i?' target="_blank" rel="noopener noreferrer"':""}>${n}</a>`:`<div class="contact-channel">${n}</div>`}function z(){const e=[];return b&&e.push({icon:Y,label:"EMAIL",text:b,href:"",external:!1}),f&&e.push({icon:K,label:"GITHUB",text:l.github,href:f,external:!0}),k&&e.push({icon:V,label:"LINKEDIN",text:l.linkedin,href:k,external:!0}),`
    <section class="section contact" id="contact">
      <div class="container contact__inner">
        <SectionHeader
          index="07"
          kicker="CONTACT"
          title="Let's Connect"
          description="期待与嵌入式、物联网或 OpenHarmony 方向的团队交流，欢迎通过邮箱联系。"
        />

        <div class="contact__channels reveal">
          ${e.map(t=>X(t)).join("")}
        </div>

        <div class="contact__actions reveal">
          <button class="btn btn--primary" type="button" id="copy-email">
            复制邮箱
            <svg viewBox="0 0 20 20" aria-hidden="true"><rect x="7" y="7" width="9" height="10" rx="2"/><path d="M13 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>
          </button>
          <a class="btn btn--outline" href="${J}">
            打开邮箱客户端
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12m0 0-5-5m5 5-5 5"/></svg>
          </a>
          ${y?`<a class="btn btn--ghost" href="${y}" download>下载 PDF 简历</a>`:""}
          <span class="contact__status" id="copy-status" role="status" aria-live="polite"></span>
        </div>
      </div>

      <footer class="site-footer">
        <div class="container site-footer__inner">
          <span>Copyright © ${new Date().getFullYear()} ${a(l.name)}</span>
          <span>Built with ${a(l.site.builtWith)}</span>
          <span>Version ${a(l.site.version)}</span>
        </div>
      </footer>
    </section>
  `}function ee(){const e=document.getElementById("copy-email"),t=document.getElementById("copy-status");if(!e)return;let s;const o=i=>{t&&(t.textContent=i,clearTimeout(s),s=setTimeout(()=>{t.textContent=""},2400))};e.addEventListener("click",async()=>{var i;try{if((i=navigator.clipboard)!=null&&i.writeText)await navigator.clipboard.writeText(b);else{const n=document.createElement("textarea");n.value=b,n.style.position="fixed",n.style.opacity="0",document.body.appendChild(n),n.select(),document.execCommand("copy"),n.remove()}o("邮箱已复制到剪贴板")}catch{o("复制失败，请手动选择邮箱地址")}})}function te(){const e=document.getElementById("app");e&&(e.innerHTML=`
    ${$()}
    <main id="main">
      ${L()}
      ${O()}
      ${P()}
      ${j()}
      ${W()}
      ${q()}
      ${z()}
    </main>
  `,x(),Q(),ee(),ae())}function ae(){const e=document.querySelectorAll(".reveal");if(!("IntersectionObserver"in window)||window.matchMedia("(prefers-reduced-motion: reduce)").matches){e.forEach(s=>s.classList.add("is-visible"));return}const t=new IntersectionObserver(s=>{s.forEach(o=>{o.isIntersecting&&(o.target.classList.add("is-visible"),t.unobserve(o.target))})},{threshold:.08,rootMargin:"0px 0px -40px 0px"});e.forEach(s=>t.observe(s))}te();
