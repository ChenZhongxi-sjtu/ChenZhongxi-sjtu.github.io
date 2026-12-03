"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[748],{
    9402: (module, exports, webpackRequire) => {
        const modules = {
            "react/jsx-runtime": webpackRequire(5155),
            "react": webpackRequire(2115),

        };
        const require = (name) => modules[name];
        'use client';
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = PublicationVideo;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
function PublicationVideo({ src, poster, title }) {
    const videoRef = (0, react_1.useRef)(null);
    (0, react_1.useEffect)(() => {
        const video = videoRef.current;
        if (!video || !('IntersectionObserver' in window) ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches)
            return;
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting)
                return;
            observer.disconnect();
            if (video.paused && video.currentTime === 0) {
                video.muted = true;
                void video.play().catch(() => {
                    // Native playback controls remain available when autoplay is blocked.
                });
            }
        }, { threshold: 0.3 });
        observer.observe(video);
        return () => observer.disconnect();
    }, [src]);
    return ((0, jsx_runtime_1.jsx)("video", { ref: videoRef, className: "publication-media-content", src: src, poster: poster, "aria-label": title, controls: true, muted: true, loop: true, playsInline: true, preload: "none" }));
}
    },
    9401: (module, exports, webpackRequire) => {
        const modules = {
            "react/jsx-runtime": webpackRequire(5155),
            "react": webpackRequire(2115),

        "@heroicons/react/24/outline": {BookOpenIcon: (() => {
        const module = { exports: {} };
        const React = webpackRequire(2115);
function BookOpenIcon({
  title,
  titleId,
  ...props
}, svgRef) {
  return /*#__PURE__*/React.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: svgRef,
    "aria-labelledby": titleId
  }, props), title ? /*#__PURE__*/React.createElement("title", {
    id: titleId
  }, title) : null, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"
  }));
}
const ForwardRef = /*#__PURE__*/ React.forwardRef(BookOpenIcon);
module.exports = ForwardRef;
        return module.exports;
    })(),
ClipboardDocumentIcon: (() => {
        const module = { exports: {} };
        const React = webpackRequire(2115);
function ClipboardDocumentIcon({
  title,
  titleId,
  ...props
}, svgRef) {
  return /*#__PURE__*/React.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: svgRef,
    "aria-labelledby": titleId
  }, props), title ? /*#__PURE__*/React.createElement("title", {
    id: titleId
  }, title) : null, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M8.25 7.5V6.108c0-1.135.845-2.098 1.976-2.192.373-.03.748-.057 1.123-.08M15.75 18H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08M15.75 18.75v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5A3.375 3.375 0 0 0 6.375 7.5H5.25m11.9-3.664A2.251 2.251 0 0 0 15 2.25h-1.5a2.251 2.251 0 0 0-2.15 1.586m5.8 0c.065.21.1.433.1.664v.75h-6V4.5c0-.231.035-.454.1-.664M6.75 7.5H4.875c-.621 0-1.125.504-1.125 1.125v12c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V16.5a9 9 0 0 0-9-9Z"
  }));
}
const ForwardRef = /*#__PURE__*/ React.forwardRef(ClipboardDocumentIcon);
module.exports = ForwardRef;
        return module.exports;
    })(),
DocumentTextIcon: (() => {
        const module = { exports: {} };
        const React = webpackRequire(2115);
function DocumentTextIcon({
  title,
  titleId,
  ...props
}, svgRef) {
  return /*#__PURE__*/React.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon",
    ref: svgRef,
    "aria-labelledby": titleId
  }, props), title ? /*#__PURE__*/React.createElement("title", {
    id: titleId
  }, title) : null, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
  }));
}
const ForwardRef = /*#__PURE__*/ React.forwardRef(DocumentTextIcon);
module.exports = ForwardRef;
        return module.exports;
    })()},
        "@/lib/utils": webpackRequire(9434),
        "@/lib/i18n/useMessages": { useMessages: webpackRequire(1478).o },
        "./PublicationVideo": webpackRequire(9402),
        };
        const require = (name) => modules[name];
        'use client';
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = PublicationCards;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const outline_1 = require("@heroicons/react/24/outline");
const utils_1 = require("@/lib/utils");
const useMessages_1 = require("@/lib/i18n/useMessages");
const PublicationVideo_1 = require("./PublicationVideo");
const actionClass = 'inline-flex items-center px-3 py-1 rounded-md text-xs font-medium transition-colors';
const inactiveActionClass = 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-accent hover:text-white';
function PublicationCards({ publications, compact = false }) {
    const messages = (0, useMessages_1.useMessages)();
    const [expandedAbstractId, setExpandedAbstractId] = (0, react_1.useState)(null);
    const [expandedBibtexId, setExpandedBibtexId] = (0, react_1.useState)(null);
    return ((0, jsx_runtime_1.jsx)("div", { className: compact ? 'space-y-4' : 'space-y-6', children: publications.map((pub) => {
            const preview = pub.preview?.startsWith('https://') ? pub.preview : pub.preview && `/papers/${pub.preview}`;
            const venue = pub.journal || pub.conference;
            const showAbstract = expandedAbstractId === pub.id;
            const showBibtex = expandedBibtexId === pub.id;
            return ((0, jsx_runtime_1.jsxs)("article", { className: (0, utils_1.cn)('publication-card bg-white dark:bg-neutral-900 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-800 hover:shadow-md transition-shadow', compact ? 'publication-card-compact p-4 sm:p-5' : 'p-5 sm:p-6', (preview || pub.video) && 'publication-card-with-media'), children: [(0, jsx_runtime_1.jsxs)("div", { className: "publication-card-text min-w-0", children: [(0, jsx_runtime_1.jsx)("h3", { className: (0, utils_1.cn)('font-semibold text-primary mb-2 leading-tight', compact ? 'text-base' : 'text-xl'), children: pub.url ? ((0, jsx_runtime_1.jsx)("a", { className: "hover:text-accent transition-colors", href: pub.url, target: "_blank", rel: "noopener noreferrer", children: pub.title })) : pub.title }), (0, jsx_runtime_1.jsx)("p", { className: (0, utils_1.cn)('text-neutral-600 dark:text-neutral-400 mb-2', compact ? 'text-sm' : 'text-base'), children: pub.authors.map((author, index) => ((0, jsx_runtime_1.jsxs)("span", { children: [(0, jsx_runtime_1.jsx)("span", { className: (0, utils_1.cn)(author.isHighlighted && 'font-semibold text-accent', author.isCoAuthor && 'underline underline-offset-4', author.isCoAuthor && (author.isHighlighted ? 'decoration-accent' : 'decoration-neutral-400')), children: author.name }), author.isCorresponding && (0, jsx_runtime_1.jsx)("sup", { className: author.isHighlighted ? 'text-accent' : '', children: "\u2020" }), index < pub.authors.length - 1 ? ', ' : ''] }, index))) }), pub.type === 'technical-report' ? (0, jsx_runtime_1.jsxs)("p", { className: "text-sm font-medium text-neutral-800 dark:text-neutral-400 mb-3 publication-report-venue", children: [(0, jsx_runtime_1.jsx)("span", { className: "tech-report-badge", children: "Tech Report" }), (0, jsx_runtime_1.jsx)("span", { className: "publication-report-meta", children: [pub.arxivId && "arXiv:" + pub.arxivId, pub.year].filter(Boolean).join(" · ") })] }) : (0, jsx_runtime_1.jsxs)("p", { className: "text-sm font-medium text-neutral-800 dark:text-neutral-400 mb-3", children: [venue === 'IROS 2026 (Accepted)' ? ((0, jsx_runtime_1.jsxs)("span", { className: "iros-venue", children: [(0, jsx_runtime_1.jsx)("span", { className: "iros-badge", children: "IROS 2026" }), (0, jsx_runtime_1.jsx)("span", { className: "iros-accepted", children: "Accepted" })] })) : venue || (pub.arxivId && ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [pub.type === 'technical-report' ? 'Technical report' : 'Preprint', " \u00B7 arXiv:", pub.arxivId] }))), " ", pub.year] }), pub.description && (0, jsx_runtime_1.jsx)("p", { className: "text-sm text-neutral-600 dark:text-neutral-400 mb-4 line-clamp-3", children: pub.description }), (0, jsx_runtime_1.jsxs)("div", { className: "flex flex-wrap gap-2", children: [pub.projectUrl && ((0, jsx_runtime_1.jsx)("a", { href: pub.projectUrl, target: "_blank", rel: "noopener noreferrer", className: (0, utils_1.cn)(actionClass, inactiveActionClass), children: "Project" })), pub.doi && ((0, jsx_runtime_1.jsx)("a", { href: `https://doi.org/${pub.doi}`, target: "_blank", rel: "noopener noreferrer", className: (0, utils_1.cn)(actionClass, inactiveActionClass), children: "DOI" })), pub.code && ((0, jsx_runtime_1.jsx)("a", { href: pub.code, target: "_blank", rel: "noopener noreferrer", className: (0, utils_1.cn)(actionClass, inactiveActionClass), children: messages.publications.code })), pub.abstract ? ((0, jsx_runtime_1.jsxs)("button", { type: "button", onClick: () => setExpandedAbstractId(showAbstract ? null : pub.id), "aria-expanded": showAbstract, className: (0, utils_1.cn)(actionClass, showAbstract ? 'bg-accent text-white' : inactiveActionClass), children: [(0, jsx_runtime_1.jsx)(outline_1.DocumentTextIcon, { className: "h-3 w-3 mr-1.5" }), messages.publications.abstract] })) : pub.url && ((0, jsx_runtime_1.jsxs)("a", { href: pub.url, target: "_blank", rel: "noopener noreferrer", className: (0, utils_1.cn)(actionClass, inactiveActionClass), children: [(0, jsx_runtime_1.jsx)(outline_1.DocumentTextIcon, { className: "h-3 w-3 mr-1.5" }), messages.publications.abstract] })), pub.bibtex && ((0, jsx_runtime_1.jsxs)("button", { type: "button", onClick: () => setExpandedBibtexId(showBibtex ? null : pub.id), "aria-expanded": showBibtex, className: (0, utils_1.cn)(actionClass, showBibtex ? 'bg-accent text-white' : inactiveActionClass), children: [(0, jsx_runtime_1.jsx)(outline_1.BookOpenIcon, { className: "h-3 w-3 mr-1.5" }), messages.publications.bibtex] }))] }), showAbstract && (0, jsx_runtime_1.jsx)("p", { className: "mt-4 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 p-4 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed", children: pub.abstract }), showBibtex && pub.bibtex && ((0, jsx_runtime_1.jsxs)("div", { className: "relative mt-4 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 p-4 pr-10", children: [(0, jsx_runtime_1.jsx)("pre", { className: "publication-citation text-xs text-neutral-600 dark:text-neutral-400 whitespace-pre-wrap font-mono", children: pub.bibtex }), (0, jsx_runtime_1.jsx)("button", { type: "button", onClick: () => navigator.clipboard.writeText(pub.bibtex), className: "absolute top-2 right-2 p-1.5 rounded-md bg-white dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300 hover:text-accent shadow-sm border border-neutral-200 dark:border-neutral-600 transition-colors", title: messages.common.copyToClipboard, "aria-label": messages.common.copyToClipboard, children: (0, jsx_runtime_1.jsx)(outline_1.ClipboardDocumentIcon, { className: "h-4 w-4" }) })] }))] }), (preview || pub.video) && ((0, jsx_runtime_1.jsx)("div", { className: (0, utils_1.cn)('publication-media', pub.video && 'publication-media-video', pub.arxivId && !pub.video && 'publication-media-teaser'), children: pub.video ? ((0, jsx_runtime_1.jsx)(PublicationVideo_1.default, { src: pub.video, poster: preview, title: `${pub.title} — project video` })) : (
                        // The GitHub Pages export serves the original static image.
                        // eslint-disable-next-line @next/next/no-img-element
                        (0, jsx_runtime_1.jsx)("img", { src: preview, alt: `${pub.title} — teaser`, className: "publication-media-content", loading: "lazy", decoding: "async" })) }))] }, pub.id));
        }) }));
}
    },
1478:(e,t,a)=>{a.d(t,{o:()=>s});let l={common:{all:"All",copyToClipboard:"Copy to clipboard"},navigation:{openMainMenu:"Open main menu"},theme:{system:"System",light:"Light",dark:"Dark",currentTheme:"Current theme",cycleTheme:"Click to cycle theme"},profile:{email:"Email",location:"Location",workAddress:"Work Address",click:"Click",googleMap:"Google Map",send:"Send",sendEmail:"Send Email",researchInterests:"Research Interests",like:"Like",liked:"Liked",thanks:"Thanks!"},home:{about:"About",news:"News",selectedPublications:"Selected Publications",viewAll:"View All"},publications:{searchPlaceholder:"Search publications...",filters:"Filters",year:"Year",type:"Type",noResults:"No publications found matching your criteria.",abstract:"Abstract",bibtex:"BibTeX",code:"Code"},footer:{lastUpdated:"Last updated",builtWithPrism:"Built with PRISM"}},r={en:l,zh:{common:{all:"全部",copyToClipboard:"复制到剪贴板"},navigation:{openMainMenu:"打开主菜单"},theme:{system:"跟随系统",light:"浅色",dark:"深色",currentTheme:"当前主题",cycleTheme:"点击切换主题"},profile:{email:"邮箱",location:"地址",workAddress:"办公地址",click:"点击",googleMap:"谷歌地图",send:"发送",sendEmail:"发送邮件",researchInterests:"研究兴趣",like:"点赞",liked:"已点赞",thanks:"感谢支持！"},home:{about:"关于我",news:"动态",selectedPublications:"精选论文",viewAll:"查看全部"},publications:{searchPlaceholder:"搜索论文...",filters:"筛选",year:"年份",type:"类型",noResults:"没有找到符合条件的论文。",abstract:"摘要",bibtex:"BibTeX",code:"代码"},footer:{lastUpdated:"最近更新",builtWithPrism:"由 PRISM 构建"}}};var n=a(7150);function s(){return r[(0,n.D)(e=>e.locale)]||l}},3684:(e,t,a)=>{a.d(t,{A:()=>i});var l=a(5155),r=a(6408),n=a(3486);let s={p:e=>{let{children:t}=e;return(0,l.jsx)("p",{className:"mb-3 last:mb-0",children:t})},ul:e=>{let{children:t}=e;return(0,l.jsx)("ul",{className:"list-disc list-inside mb-3 space-y-1",children:t})},ol:e=>{let{children:t}=e;return(0,l.jsx)("ol",{className:"list-decimal list-inside mb-3 space-y-1",children:t})},li:e=>{let{children:t}=e;return(0,l.jsx)("li",{className:"mb-1",children:t})},a:e=>{let{...t}=e;return(0,l.jsx)("a",{...t,target:"_blank",rel:"noopener noreferrer",className:"text-accent font-medium transition-all duration-200 rounded hover:bg-accent/10 hover:shadow-sm"})},blockquote:e=>{let{children:t}=e;return(0,l.jsx)("blockquote",{className:"border-l-4 border-accent/50 pl-4 italic my-4 text-neutral-600 dark:text-neutral-500",children:t})},strong:e=>{let{children:t}=e;return(0,l.jsx)("strong",{className:"font-semibold text-primary",children:t})},em:e=>{let{children:t}=e;return(0,l.jsx)("em",{className:"italic",children:t})},code:e=>{let{children:t}=e;return(0,l.jsx)("code",{className:"px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-[0.95em]",children:t})}};function i(e){let{config:t,embedded:a=!1}=e;return(0,l.jsxs)(r.P.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:.6,delay:.4},children:[(0,l.jsxs)("div",{className:a?"mb-4":"mb-8",children:[(0,l.jsx)("h1",{className:"".concat(a?"text-2xl":"text-4xl"," font-serif font-bold text-primary mb-4"),children:t.title}),t.description&&(0,l.jsx)("div",{className:"".concat(a?"text-base":"text-lg"," text-neutral-600 dark:text-neutral-500 max-w-2xl leading-relaxed"),children:(0,l.jsx)(n.oz,{components:s,children:t.description})})]}),(0,l.jsx)("div",{className:"grid ".concat(a?"gap-4":"gap-6"),children:t.items.map((e,t)=>(0,l.jsxs)(r.P.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:.4,delay:.1*t},className:"bg-white dark:bg-neutral-900 ".concat(a?"p-4":"p-6"," rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-800 hover:shadow-lg transition-all duration-200 hover:scale-[1.01]"),children:[(0,l.jsxs)("div",{className:"flex justify-between items-start mb-2",children:[(0,l.jsx)("h3",{className:"".concat(a?"text-lg":"text-xl"," font-semibold text-primary"),children:e.title}),e.date&&(0,l.jsx)("span",{className:"text-sm text-neutral-500 font-medium bg-neutral-100 dark:bg-neutral-800 px-2 py-1 rounded",children:e.date})]}),e.subtitle&&(0,l.jsx)("p",{className:"".concat(a?"text-sm":"text-base"," text-accent font-medium mb-3"),children:e.subtitle}),e.content&&(0,l.jsx)("div",{className:"".concat(a?"text-sm":"text-base"," text-neutral-600 dark:text-neutral-500 leading-relaxed"),children:(0,l.jsx)(n.oz,{components:s,children:e.content})}),e.tags&&(0,l.jsx)("div",{className:"flex flex-wrap gap-2 mt-4",children:e.tags.map(e=>(0,l.jsx)("span",{className:"text-xs text-neutral-500 bg-neutral-50 dark:bg-neutral-800/50 px-2 py-1 rounded border border-neutral-100 dark:border-neutral-800",children:e},e))})]},t))})]})}},4059:(e,t,a)=>{a.d(t,{A:()=>s});var l=a(5155),r=a(6408),n=a(3486);function s(e){let{config:t,content:a,embedded:s=!1}=e;return(0,l.jsxs)(r.P.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:.6,delay:.4},className:s?"":"max-w-3xl mx-auto",children:[(0,l.jsx)("h1",{className:"".concat(s?"text-2xl":"text-4xl"," font-serif font-bold text-primary mb-4"),children:t.title}),t.description&&(0,l.jsx)("p",{className:"".concat(s?"text-base":"text-lg"," text-neutral-600 dark:text-neutral-500 mb-8 max-w-2xl"),children:t.description}),(0,l.jsx)("div",{className:"text-neutral-700 dark:text-neutral-600 leading-relaxed",children:(0,l.jsx)(n.oz,{components:{h1:e=>{let{children:t}=e;return(0,l.jsx)("h1",{className:"text-3xl font-serif font-bold text-primary mt-8 mb-4",children:t})},h2:e=>{let{children:t}=e;return(0,l.jsx)("h2",{className:"text-2xl font-serif font-bold text-primary mt-8 mb-4 border-b border-neutral-200 dark:border-neutral-800 pb-2",children:t})},h3:e=>{let{children:t}=e;return(0,l.jsx)("h3",{className:"text-xl font-semibold text-primary mt-6 mb-3",children:t})},p:e=>{let{children:t}=e;return(0,l.jsx)("p",{className:"mb-4 last:mb-0",children:t})},ul:e=>{let{children:t}=e;return(0,l.jsx)("ul",{className:"list-disc list-inside mb-4 space-y-1 ml-4",children:t})},ol:e=>{let{children:t}=e;return(0,l.jsx)("ol",{className:"list-decimal list-inside mb-4 space-y-1 ml-4",children:t})},li:e=>{let{children:t}=e;return(0,l.jsx)("li",{className:"mb-1",children:t})},a:e=>{let{...t}=e;return(0,l.jsx)("a",{...t,target:"_blank",rel:"noopener noreferrer",className:"text-accent font-medium transition-all duration-200 rounded hover:bg-accent/10 hover:shadow-sm"})},blockquote:e=>{let{children:t}=e;return(0,l.jsx)("blockquote",{className:"border-l-4 border-accent/50 pl-4 italic my-4 text-neutral-600 dark:text-neutral-500",children:t})},strong:e=>{let{children:t}=e;return(0,l.jsx)("strong",{className:"font-semibold text-primary",children:t})},em:e=>{let{children:t}=e;return(0,l.jsx)("em",{className:"italic text-neutral-600 dark:text-neutral-500",children:t})}},children:a})})]})}},6669:(e,t,a)=>{a.d(t,{A:()=>p});var l=a(5155),r=a(2115),n=a(6408),s=a(760),i=a(6766),o=a(8046),c=a(5233),d=a(2227),u=a(7248),x=a(2975),m=a(5754),h=a(9434),b=a(1478),PublicationCards=a(9401).default;function p(e){let{config:t,publications:a,embedded:p=!1}=e,g=(0,b.o)(),[f,y]=(0,r.useState)(""),[j,N]=(0,r.useState)("all"),[k,v]=(0,r.useState)("all"),[w,C]=(0,r.useState)(!1),[A,L]=(0,r.useState)(null),[S,P]=(0,r.useState)(null),M=(0,r.useMemo)(()=>Array.from(new Set(a.map(e=>e.year))).sort((e,t)=>t-e),[a]),T=(0,r.useMemo)(()=>Array.from(new Set(a.map(e=>e.type))).sort(),[a]),I=(0,r.useMemo)(()=>a.filter(e=>{var t,a;let l=e.title.toLowerCase().includes(f.toLowerCase())||e.authors.some(e=>e.name.toLowerCase().includes(f.toLowerCase()))||(null==(t=e.journal)?void 0:t.toLowerCase().includes(f.toLowerCase()))||(null==(a=e.conference)?void 0:a.toLowerCase().includes(f.toLowerCase())),r="all"===j||e.year===j,n="all"===k||e.type===k;return l&&r&&n}),[a,f,j,k]);return(0,l.jsxs)(n.P.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:.6,delay:.4},children:[(0,l.jsxs)("div",{className:"mb-8",children:[(0,l.jsx)("h1",{className:"".concat(p?"text-2xl":"text-4xl"," font-serif font-bold text-primary mb-4"),children:t.title}),t.description&&(0,l.jsx)("p",{className:"".concat(p?"text-base":"text-lg"," text-neutral-600 dark:text-neutral-500 max-w-2xl"),children:t.description})]}),(0,l.jsxs)("div",{className:"mb-8 space-y-4",children:[(0,l.jsxs)("div",{className:"flex flex-col sm:flex-row gap-4",children:[(0,l.jsxs)("div",{className:"relative flex-grow",children:[(0,l.jsx)(o.A,{className:"absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-neutral-400"}),(0,l.jsx)("input",{type:"text",placeholder:g.publications.searchPlaceholder,value:f,onChange:e=>y(e.target.value),className:"w-full pl-10 pr-4 py-2 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-200"})]}),(0,l.jsxs)("button",{onClick:()=>C(!w),className:(0,h.cn)("flex items-center justify-center px-4 py-2 rounded-lg border transition-all duration-200",w?"bg-accent text-white border-accent":"bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 text-neutral-600 hover:border-accent hover:text-accent"),children:[(0,l.jsx)(c.A,{className:"h-5 w-5 mr-2"}),g.publications.filters]})]}),(0,l.jsx)(s.N,{children:w&&(0,l.jsx)(n.P.div,{initial:{opacity:0,height:0},animate:{opacity:1,height:"auto"},exit:{opacity:0,height:0},className:"overflow-hidden",children:(0,l.jsxs)("div",{className:"p-4 bg-neutral-50 dark:bg-neutral-800/50 rounded-lg border border-neutral-200 dark:border-neutral-800 flex flex-wrap gap-6",children:[(0,l.jsxs)("div",{className:"space-y-2",children:[(0,l.jsxs)("label",{className:"text-sm font-medium text-neutral-700 dark:text-neutral-300 flex items-center",children:[(0,l.jsx)(d.A,{className:"h-4 w-4 mr-1"})," ",g.publications.year]}),(0,l.jsxs)("div",{className:"flex flex-wrap gap-2",children:[(0,l.jsx)("button",{onClick:()=>N("all"),className:(0,h.cn)("px-3 py-1 text-xs rounded-full transition-colors","all"===j?"bg-accent text-white":"bg-white dark:bg-neutral-800 text-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-700"),children:g.common.all}),M.map(e=>(0,l.jsx)("button",{onClick:()=>N(e),className:(0,h.cn)("px-3 py-1 text-xs rounded-full transition-colors",j===e?"bg-accent text-white":"bg-white dark:bg-neutral-800 text-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-700"),children:e},e))]})]}),(0,l.jsxs)("div",{className:"space-y-2",children:[(0,l.jsxs)("label",{className:"text-sm font-medium text-neutral-700 dark:text-neutral-300 flex items-center",children:[(0,l.jsx)(u.A,{className:"h-4 w-4 mr-1"})," ",g.publications.type]}),(0,l.jsxs)("div",{className:"flex flex-wrap gap-2",children:[(0,l.jsx)("button",{onClick:()=>v("all"),className:(0,h.cn)("px-3 py-1 text-xs rounded-full transition-colors","all"===k?"bg-accent text-white":"bg-white dark:bg-neutral-800 text-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-700"),children:g.common.all}),T.map(e=>(0,l.jsx)("button",{onClick:()=>v(e),className:(0,h.cn)("px-3 py-1 text-xs rounded-full capitalize transition-colors",k===e?"bg-accent text-white":"bg-white dark:bg-neutral-800 text-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-700"),children:e.replace("-"," ")},e))]})]})]})})})]}),I.length === 0
        ? (0,l.jsx)("div",{className:"text-center py-12 text-neutral-500",children:g.publications.noResults})
        : (0,l.jsx)(PublicationCards,{publications:I,compact:p})]})}},7150:(e,t,a)=>{a.d(t,{D:()=>c});var l=a(5453);function r(e,t){if(!e)return null;let a=e.trim().replace("_","-").toLowerCase();if(t.includes(a))return a;let l=a.split("-")[0];return t.includes(l)?l:null}let n="locale-storage";function s(e){let t=document.documentElement;t.lang=e,t.setAttribute("data-locale",e)}function i(e){try{localStorage.setItem(n,e)}catch(e){}}function o(){try{localStorage.removeItem(n)}catch(e){}}let c=(0,l.v)()((e,t)=>({locale:"en",isReady:!1,locales:["en"],defaultLocale:"en",persistSelection:!0,initialize:t=>{let a=function(e){let t=r(document.documentElement.getAttribute("data-locale"),e.locales);if(t)return t;if(e.persist){let t=function(e){try{let t=localStorage.getItem(n);return r(t,e)}catch(e){return null}}(e.locales);if(t)return t}return"fixed"===e.mode?e.fixedLocale:r(navigator.language,e.locales)||e.defaultLocale}(t);e({locale:a,isReady:!0,locales:t.locales,defaultLocale:t.defaultLocale,persistSelection:t.persist}),t.persist?i(a):o(),s(a)},setLocale:a=>{let{locales:l,defaultLocale:n,persistSelection:c}=t(),d=r(a,l)||n;e({locale:d}),c?i(d):o(),s(d)}}))},9434:(e,t,a)=>{a.d(t,{cn:()=>r});var l=a(2596);function r(){for(var e=arguments.length,t=Array(e),a=0;a<e;a++)t[a]=arguments[a];return(0,l.$)(t)}}}]);