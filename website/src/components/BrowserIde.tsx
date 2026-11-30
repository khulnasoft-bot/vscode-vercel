import {useMemo, useState, type KeyboardEvent} from 'react'

type FileKey = 'page.tsx' | 'globals.css' | 'package.json' | 'README.md'

const initialFiles: Record<FileKey, string> = {
  'page.tsx': `import { ArrowUpRight } from 'lucide-react'\n\nexport default function Home() {\n  return (\n    <main className="min-h-screen bg-[#f4f3ef] text-[#171815]">\n      <nav className="mx-auto flex max-w-6xl items-center justify-between px-8 py-7">\n        <span className="font-semibold tracking-tight">FIELDNOTES</span>\n        <a href="#journal" className="text-sm">The journal</a>\n      </nav>\n\n      <section className="mx-auto grid max-w-6xl gap-12 px-8 pb-24 pt-20 md:grid-cols-2 md:items-center">\n        <div>\n          <p className="mb-6 text-xs uppercase tracking-[0.24em] text-[#74806a]">A slower kind of travel</p>\n          <h1 className="max-w-xl text-6xl font-medium leading-[0.98] tracking-[-0.06em]">\n            Find your way back to wonder.\n          </h1>\n          <p className="mt-7 max-w-md text-base leading-7 text-[#62665d]">\n            Notes from the roads less travelled, and the little places that stay with you.\n          </p>\n          <a href="#journal" className="mt-10 inline-flex items-center gap-2 rounded-full bg-[#20271c] px-6 py-3 text-sm text-white">\n            Explore the journal <ArrowUpRight size={16} />\n          </a>\n        </div>\n        <div className="aspect-[4/5] rounded-[2rem] bg-[#d8ddcf]" />\n      </section>\n    </main>\n  )\n}\n`,
  'globals.css': `@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700&display=swap');\n\n:root {\n  color-scheme: light;\n  font-family: 'Manrope', sans-serif;\n  background: #f4f3ef;\n}\n\n* { box-sizing: border-box; }\nbody { margin: 0; }\n`,
  'package.json': `{
  "name": "fieldnotes-studio",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "lucide-react": "^0.468.0",
    "next": "^15.1.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  }
}`,
  'README.md': `# Fieldnotes Studio\n\nA small editorial travel journal built with Next.js.\n\n## Getting started\n\nInstall dependencies, then run the development server with npm run dev.\n`,
}

const fileMeta: {name: FileKey; icon: string; color: string}[] = [
  {name: 'page.tsx', icon: 'TS', color: '#82aaff'},
  {name: 'globals.css', icon: '#', color: '#c792ea'},
  {name: 'package.json', icon: '{}', color: '#ecc48d'},
  {name: 'README.md', icon: 'M', color: '#9aa0aa'},
]

function Icon({name, size = 16}: {name: string; size?: number}) {
  const paths: Record<string, React.ReactNode> = {
    files: <><path d="M4 4.5h7l2 2H20v12H4z"/><path d="M4 8h16"/></>,
    search: <><circle cx="10.8" cy="10.8" r="6.3"/><path d="m16 16 4 4"/></>,
    git: <><circle cx="6" cy="5" r="2"/><circle cx="18" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M6 7v5a7 7 0 0 0 7 7h3M18 7v4a4 4 0 0 1-4 4h-1"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a7.7 7.7 0 0 1-1.5.9l-.3 1.8h-2.8l-.3-1.8a7.7 7.7 0 0 1-1.5-.9l-1.7.6-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.8l-1.4-1.1 1.4-2.4 1.7.6a7.7 7.7 0 0 1 1.5-.9l.3-1.8h2.8l.3 1.8a7.7 7.7 0 0 1 1.5.9l1.7-.6 1.4 2.4-1.4 1.1a7 7 0 0 1 0 1.8Z"/></>,
    branch: <><circle cx="6" cy="4" r="2"/><circle cx="6" cy="20" r="2"/><circle cx="18" cy="7" r="2"/><path d="M6 6v12M18 9a7 7 0 0 1-7 7H8"/></>,
    terminal: <><path d="m4 7 5 5-5 5M12 17h8"/></>,
    globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></>,
    chevron: <path d="m9 18 6-6-6-6"/>,
    down: <path d="m7 10 5 5 5-5"/>,
    plus: <path d="M12 5v14M5 12h14"/>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
    play: <path d="m8 5 12 7-12 7z"/>,
    external: <><path d="M14 4h6v6M20 4l-9 9"/><path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/></>,
    vercel: <path d="M12 3 22 20H2L12 3Z"/>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

export default function BrowserIde() {
  const [activeFile, setActiveFile] = useState<FileKey>('page.tsx')
  const [files, setFiles] = useState(initialFiles)
  const [terminalOpen, setTerminalOpen] = useState(true)
  const [terminalValue, setTerminalValue] = useState('')
  const [terminalLines, setTerminalLines] = useState<string[]>(['$ npm run dev', '▲ Next.js 15.1.0', '- Local: http://localhost:3000', '✓ Ready in 842ms'])
  const [deployOpen, setDeployOpen] = useState(false)
  const [deployed, setDeployed] = useState(false)
  const [notice, setNotice] = useState('')
  const [preview, setPreview] = useState(false)
  const [sideMode, setSideMode] = useState<'files' | 'search' | 'git'>('files')
  const [search, setSearch] = useState('')

  const lines = useMemo(() => files[activeFile].split('\n'), [files, activeFile])

  function runTerminal(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== 'Enter' || event.nativeEvent.isComposing || event.keyCode === 229) return
    const command = terminalValue.trim()
    if (!command) return
    const response = command === 'clear' ? [] : command === 'npm run build'
      ? [`$ ${command}`, '✓ Compiled successfully', '✓ Build completed in 3.2s']
      : [`$ ${command}`, command === 'npm run dev' ? '▲ Ready on http://localhost:3000' : `sh: ${command.split(' ')[0]}: command not found`]
    setTerminalLines((current) => command === 'clear' ? [] : [...current, ...response])
    setTerminalValue('')
  }

  function openDeploy() {
    setDeployOpen(true)
    setDeployed(false)
  }

  return (
    <div className="ide-shell">
      <header className="topbar">
        <div className="topbar-left">
          <a className="brand-mark" href="/" aria-label="VSCode Vercel home"><span className="brand-v">V</span></a>
          <span className="top-divider" />
          <button className="workspace-switch"><span className="workspace-dot" /> fieldnotes-studio <Icon name="down" size={13} /></button>
          <span className="branch-pill"><Icon name="branch" size={13} /> main</span>
        </div>
        <div className="topbar-center"><span className="window-dot red"/><span className="window-dot yellow"/><span className="window-dot green"/><span className="window-title">fieldnotes-studio — Browser workspace</span></div>
        <div className="topbar-actions">
          <span className="saved-indicator"><span /> All changes saved</span>
          <button className="preview-button" onClick={() => setPreview(!preview)}><Icon name="play" size={14} /> {preview ? 'Editor' : 'Preview'}</button>
          <button className="deploy-button" onClick={openDeploy}><Icon name="vercel" size={14} /> Deploy</button>
        </div>
      </header>

      <div className="ide-body">
        <aside className="activity-bar" aria-label="Workspace tools">
          <button aria-label="Explorer" aria-pressed={sideMode === 'files'} className={sideMode === 'files' ? 'activity active' : 'activity'} onClick={() => setSideMode('files')}><Icon name="files" size={19}/></button>
          <button aria-label="Search" aria-pressed={sideMode === 'search'} className={sideMode === 'search' ? 'activity active' : 'activity'} onClick={() => setSideMode('search')}><Icon name="search" size={19}/></button>
          <button aria-label="Source control" aria-pressed={sideMode === 'git'} className={sideMode === 'git' ? 'activity active' : 'activity'} onClick={() => setSideMode('git')}><Icon name="git" size={19}/></button>
          <div className="activity-spacer" />
          <button aria-label="Settings" className="activity"><Icon name="settings" size={19}/></button>
        </aside>

        <aside className="sidebar">
          <div className="sidebar-heading">{sideMode === 'files' ? 'EXPLORER' : sideMode === 'search' ? 'SEARCH' : 'SOURCE CONTROL'}<button aria-label="More explorer actions">···</button></div>
          {sideMode === 'files' && <>
            <div className="project-root"><Icon name="down" size={13}/> FIELDNOTES-STUDIO</div>
            <div className="file-tree">
              <div className="tree-folder"><Icon name="down" size={13}/> app</div>
              {fileMeta.slice(0, 2).map((file) => <button key={file.name} className={activeFile === file.name ? 'tree-file selected' : 'tree-file'} onClick={() => {setActiveFile(file.name); setPreview(false)}}><span style={{color: file.color}}>{file.icon}</span>{file.name}</button>)}
              <button className={activeFile === 'package.json' ? 'tree-file selected' : 'tree-file'} onClick={() => {setActiveFile('package.json'); setPreview(false)}}><span style={{color: '#ecc48d'}}>{'{}'}</span>package.json</button>
              <button className={activeFile === 'README.md' ? 'tree-file selected' : 'tree-file'} onClick={() => {setActiveFile('README.md'); setPreview(false)}}><span style={{color: '#9aa0aa'}}>M</span>README.md</button>
              <div className="tree-folder muted-folder"><Icon name="chevron" size={13}/> node_modules</div>
            </div>
            <div className="sidebar-bottom"><div className="section-label">VERCEL PROJECT</div><div className="vercel-project"><span className="vercel-glyph"><Icon name="vercel" size={13}/></span><span><strong>fieldnotes-studio</strong><small>Connected · production</small></span><span className="connected-dot"/></div><button className="project-link" onClick={openDeploy}>View project <Icon name="external" size={12}/></button></div>
          </>}
          {sideMode === 'search' && <div className="search-panel"><label htmlFor="workspace-search">Find in files</label><input id="workspace-search" placeholder="Search workspace" value={search} onChange={(event) => setSearch(event.target.value)}/><p>{search ? `Searching for “${search}”` : 'Search across all files in this workspace.'}</p></div>}
          {sideMode === 'git' && <div className="search-panel"><div className="git-status"><span className="connected-dot"/> Working tree clean</div><p>Changes you make in the editor will appear here.</p><div className="branch-pill"><Icon name="branch" size={13}/> main</div></div>}
        </aside>

        <main className="editor-area">
          <div className="tabbar">
            {(['page.tsx', 'globals.css', 'package.json'] as FileKey[]).map((file) => <button key={file} className={activeFile === file ? 'editor-tab current' : 'editor-tab'} onClick={() => {setActiveFile(file); setPreview(false)}}><span className="tab-icon" style={{color: fileMeta.find((item) => item.name === file)?.color}}>{fileMeta.find((item) => item.name === file)?.icon}</span>{file}<span className="tab-close" onClick={(event) => event.stopPropagation()}><Icon name="close" size={12}/></span></button>)}
            <button className="tab-add" aria-label="New file" onClick={() => setNotice('New file creation is part of the connected workspace experience.')}><Icon name="plus" size={15}/></button>
          </div>
          <div className="breadcrumbs"><span>app</span><Icon name="chevron" size={12}/><strong>{activeFile}</strong><Icon name="chevron" size={12}/><span className="crumb-symbol">◈</span><span>Home</span></div>
          <div className="editor-wrap">
            {!preview ? <div className="code-editor" aria-label={`${activeFile} source editor`}>
              <div className="gutter" aria-hidden="true">{lines.map((_, index) => <span key={index}>{index + 1}</span>)}</div>
              <textarea spellCheck={false} aria-label={`Edit ${activeFile}`} value={files[activeFile]} onChange={(event) => setFiles({...files, [activeFile]: event.target.value})} />
            </div> : <div className="preview-stage"><div className="preview-toolbar"><span><span className="live-dot"/> localhost:3000</span><button onClick={() => setPreview(false)}>Open editor <Icon name="external" size={12}/></button></div><div className="site-preview"><nav><b>FIELDNOTES</b><span>The journal</span></nav><section><div className="preview-copy"><small>A SLOWER KIND OF TRAVEL</small><h1>Find your way back to wonder.</h1><p>Notes from the roads less travelled, and the little places that stay with you.</p><button>Explore the journal <Icon name="external" size={14}/></button></div><div className="preview-image"><span>01 / DOLOMITES</span></div></section></div></div>}
          </div>
          {terminalOpen && <section className="terminal-panel" aria-label="Integrated terminal"><div className="terminal-heading"><div className="terminal-tabs"><button className="terminal-tab selected"><Icon name="terminal" size={14}/> TERMINAL</button><button className="terminal-tab" onClick={() => setTerminalLines([...terminalLines, 'No problems detected.'])}>PROBLEMS <span className="count-badge">0</span></button><button className="terminal-tab" onClick={() => setTerminalLines([...terminalLines, 'Output panel ready.'])}>OUTPUT</button></div><div className="terminal-actions"><button title="New terminal" onClick={() => setTerminalLines([...terminalLines, '$ New terminal session'])}><Icon name="plus" size={14}/></button><button title="Close terminal" onClick={() => setTerminalOpen(false)}><Icon name="close" size={14}/></button></div></div><div className="terminal-content"><div className="terminal-output">{terminalLines.map((line, index) => <div key={`${line}-${index}`} className={line.startsWith('$') ? 'terminal-command' : line.startsWith('✓') ? 'terminal-success' : ''}>{line}</div>)}</div><div className="terminal-input-row"><span className="prompt">$</span><input aria-label="Terminal command" value={terminalValue} onChange={(event) => setTerminalValue(event.target.value)} onKeyDown={runTerminal} placeholder="Type a command… (try npm run build)"/></div></div></section>}
          <div className="status-bar"><div><span className="status-branch"><Icon name="branch" size={12}/> main</span><span>0 errors</span><span>0 warnings</span></div><div><span>Ln 1, Col 1</span><span>UTF-8</span><span>TypeScript React</span><span>Prettier</span></div></div>
        </main>
        <aside className="preview-rail"><button aria-label="Open preview" className={preview ? 'rail-button selected' : 'rail-button'} onClick={() => setPreview(!preview)}><Icon name="globe" size={17}/></button><button aria-label="Deploy to Vercel" className="rail-button" onClick={openDeploy}><Icon name="vercel" size={17}/></button></aside>
      </div>

      {!terminalOpen && <button className="terminal-reopen" onClick={() => setTerminalOpen(true)}><Icon name="terminal" size={14}/> Show terminal</button>}
      {notice && <div className="toast" role="status">{notice}<button aria-label="Dismiss" onClick={() => setNotice('')}><Icon name="close" size={14}/></button></div>}
      {deployOpen && <div className="modal-backdrop" onMouseDown={(event) => {if (event.target === event.currentTarget) setDeployOpen(false)}}><section className="deploy-modal" role="dialog" aria-modal="true" aria-labelledby="deploy-title"><button className="modal-close" aria-label="Close dialog" onClick={() => setDeployOpen(false)}><Icon name="close" size={17}/></button><div className="deploy-logo"><Icon name="vercel" size={22}/></div>{deployed ? <><div className="deploy-check">✓</div><h2 id="deploy-title">Ready for Vercel</h2><p>Your workspace is ready to continue in Vercel. This prototype doesn&apos;t upload or deploy source code.</p><a className="modal-primary" href="https://vercel.com/new" target="_blank" rel="noreferrer">Continue to Vercel <Icon name="external" size={15}/></a></> : <><div className="eyebrow">DEPLOY WORKSPACE</div><h2 id="deploy-title">Ship it with Vercel</h2><p>Connect your repository in Vercel to build and host this project. Your browser edits in this demo stay local to this preview.</p><div className="deploy-summary"><span className="summary-glyph">TS</span><span><strong>fieldnotes-studio</strong><small>Next.js · main branch</small></span><span className="summary-ready">Ready</span></div><button className="modal-primary" onClick={() => setDeployed(true)}>Continue setup <Icon name="external" size={15}/></button><div className="modal-footnote">Opens Vercel&apos;s project import flow in a new tab.</div></>}</section></div>}

      <style>{styles}</style>
    </div>
  )
}

const styles = `
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700&display=swap');
:root{font-family:'DM Mono',monospace;color-scheme:dark}*{box-sizing:border-box}button,input,textarea{font:inherit}.ide-shell{height:100dvh;min-height:620px;background:#101114;color:#d4d5da;font-family:'DM Mono',monospace;font-size:12px;display:flex;flex-direction:column;overflow:hidden}.topbar{height:48px;flex:none;border-bottom:1px solid #292a30;background:#17181c;display:flex;align-items:center;justify-content:space-between;padding:0 14px;position:relative}.topbar-left,.topbar-actions,.workspace-switch,.branch-pill{display:flex;align-items:center}.topbar-left{gap:12px;min-width:270px}.brand-mark{width:25px;height:25px;border-radius:6px;background:#fff;color:#111;display:grid;place-items:center;text-decoration:none;font:700 15px Arial}.brand-v{transform:scaleX(.9)}.top-divider{height:21px;border-left:1px solid #33343a}.workspace-switch{border:0;background:transparent;color:#dedfe3;gap:8px;padding:6px 0;cursor:pointer}.workspace-dot{width:9px;height:9px;border-radius:3px;background:#a78bfa}.branch-pill{gap:5px;color:#9a9ca6;border:1px solid #34353b;border-radius:5px;padding:4px 7px;font-size:10px}.topbar-center{position:absolute;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:6px;color:#777a84;font:11px 'Manrope',sans-serif}.window-dot{width:8px;height:8px;border-radius:50%}.window-dot.red{background:#f0756a}.window-dot.yellow{background:#e8bd5c}.window-dot.green{background:#63ba7c}.window-title{margin-left:6px}.topbar-actions{gap:14px}.saved-indicator{display:flex;align-items:center;gap:6px;color:#858792;font-size:10px}.saved-indicator span,.live-dot,.connected-dot{width:6px;height:6px;border-radius:50%;background:#54bd87}.preview-button,.deploy-button{height:29px;border-radius:5px;display:flex;align-items:center;gap:7px;padding:0 10px;font-size:11px;cursor:pointer}.preview-button{background:#24252b;border:1px solid #383941;color:#c5c6cc}.deploy-button{background:#fff;border:1px solid #fff;color:#111;font-weight:500}.ide-body{display:flex;min-height:0;flex:1}.activity-bar{width:47px;flex:none;border-right:1px solid #27282e;display:flex;align-items:center;flex-direction:column;padding:8px 0;gap:6px;background:#151619}.activity{width:45px;height:42px;color:#777983;border:0;border-left:2px solid transparent;background:transparent;display:grid;place-items:center;cursor:pointer}.activity:hover,.activity.active{color:#f3f3f5}.activity.active{border-left-color:#e4e4e7}.activity-spacer{flex:1}.sidebar{width:226px;flex:none;border-right:1px solid #292a30;display:flex;flex-direction:column;background:#17181c}.sidebar-heading{height:42px;display:flex;align-items:center;justify-content:space-between;padding:0 15px;color:#a8a9b1;font-size:10px;letter-spacing:.08em}.sidebar-heading button{border:0;background:transparent;color:#8b8d97;font-size:20px;line-height:1;cursor:pointer}.project-root,.tree-folder{height:29px;display:flex;align-items:center;gap:5px;padding:0 13px;color:#bbbcc3;font-size:10px;letter-spacing:.045em}.file-tree{padding:3px 0}.tree-folder{padding-left:24px;color:#b7b8c1;letter-spacing:0;font-size:11px}.tree-file{width:100%;height:28px;display:flex;align-items:center;gap:9px;padding:0 0 0 42px;border:0;background:transparent;color:#b5b6bf;text-align:left;cursor:pointer;font-size:11px}.tree-file span,.tab-icon{width:14px;text-align:center;font-weight:500;font-size:10px}.tree-file:hover,.tree-file.selected{background:#25262c;color:#f0f0f2}.muted-folder{color:#777984;margin-top:3px}.sidebar-bottom{margin-top:auto;border-top:1px solid #292a30;padding:14px 13px 16px}.section-label{font-size:9px;letter-spacing:.08em;color:#81838c;margin-bottom:12px}.vercel-project{display:flex;gap:9px;align-items:center}.vercel-glyph{width:25px;height:25px;border-radius:5px;background:#24252a;display:grid;place-items:center;color:white}.vercel-project strong,.vercel-project small{display:block}.vercel-project strong{font-size:10px;color:#dbdce1;font-weight:400}.vercel-project small{font-size:9px;color:#83858e;margin-top:3px}.vercel-project .connected-dot{margin-left:auto}.project-link{display:flex;align-items:center;gap:6px;margin:11px 0 0 34px;border:0;background:none;color:#a3a5af;font-size:10px;cursor:pointer}.search-panel{padding:12px 13px;color:#999ba4}.search-panel label{display:block;margin-bottom:7px}.search-panel input{width:100%;padding:7px;background:#101114;border:1px solid #383941;border-radius:4px;color:#ddd;outline:none}.search-panel p{color:#777984;font:10px/1.6 'Manrope',sans-serif}.git-status{display:flex;align-items:center;gap:7px;color:#d2d3d8;font-size:11px}.editor-area{flex:1;min-width:0;display:flex;flex-direction:column;background:#1b1c20}.tabbar{height:38px;flex:none;background:#17181c;border-bottom:1px solid #292a30;display:flex;align-items:stretch;overflow:hidden}.editor-tab{position:relative;min-width:131px;border:0;border-right:1px solid #292a30;background:#17181c;color:#9b9da6;display:flex;align-items:center;gap:8px;padding:0 10px;font-size:10px;cursor:pointer}.editor-tab.current{background:#1b1c20;color:#e1e2e6}.editor-tab.current:before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:#a78bfa}.tab-close{margin-left:auto;color:#777984;display:flex}.tab-add{background:transparent;border:0;color:#858791;display:grid;place-items:center;width:35px;cursor:pointer}.breadcrumbs{height:30px;flex:none;display:flex;align-items:center;gap:7px;padding:0 17px;color:#8d8f98;font-size:10px}.breadcrumbs strong{font-weight:400;color:#d2d3d9}.crumb-symbol{color:#b59aff}.editor-wrap{flex:1;min-height:100px;position:relative;overflow:auto}.code-editor{min-height:100%;display:flex;padding:14px 0 25px;line-height:21px;font-size:12px}.gutter{width:52px;flex:none;display:flex;flex-direction:column;text-align:right;padding-right:17px;color:#555760;user-select:none}.gutter span{height:21px}.code-editor textarea{flex:1;min-width:0;min-height:100%;resize:none;overflow:hidden;background:transparent;border:0;outline:0;color:#c9ccd3;white-space:pre;line-height:21px;font-size:12px;tab-size:2;padding:0 25px 0 0;caret-color:#c3a6ff}.preview-rail{width:38px;flex:none;background:#17181c;border-left:1px solid #292a30;padding:7px 0;display:flex;align-items:center;flex-direction:column;gap:7px}.rail-button{width:34px;height:34px;background:transparent;border:0;color:#777984;display:grid;place-items:center;cursor:pointer}.rail-button:hover,.rail-button.selected{color:#e9e9ed}.terminal-panel{height:208px;flex:none;border-top:1px solid #34353b;background:#17181c;display:flex;flex-direction:column}.terminal-heading{height:36px;flex:none;display:flex;align-items:stretch;justify-content:space-between;border-bottom:1px solid #292a30;padding:0 12px}.terminal-tabs,.terminal-actions{display:flex;align-items:center;gap:17px}.terminal-tab{height:100%;border:0;border-bottom:1px solid transparent;background:transparent;color:#83858e;font-size:9px;display:flex;align-items:center;gap:6px;cursor:pointer}.terminal-tab.selected{border-bottom-color:#b9a0ff;color:#e0e1e5}.count-badge{border-radius:10px;background:#292a30;padding:1px 5px}.terminal-actions{gap:12px}.terminal-actions button{border:0;background:transparent;color:#83858e;cursor:pointer;display:grid;place-items:center}.terminal-content{padding:11px 16px;overflow:auto;font-size:10px;line-height:19px;color:#9b9da6}.terminal-command{color:#d6d7dc}.terminal-success{color:#61c995}.terminal-input-row{display:flex;align-items:center;gap:8px}.prompt{color:#65c88e}.terminal-input-row input{width:80%;background:transparent;border:0;outline:0;color:#d2d3d8;font-size:10px}.terminal-input-row input::placeholder{color:#696b75}.status-bar{height:22px;flex:none;background:#25252d;color:#c6c6cf;display:flex;align-items:center;justify-content:space-between;padding:0 10px;font-size:9px}.status-bar>div{display:flex;align-items:center;gap:14px}.status-branch{display:flex;align-items:center;gap:4px}.preview-stage{height:100%;min-height:280px;padding:16px;background:#121316;display:flex;flex-direction:column}.preview-toolbar{height:31px;display:flex;align-items:center;justify-content:space-between;color:#999ba4;font-size:10px}.preview-toolbar span{display:flex;align-items:center;gap:7px}.preview-toolbar button{border:0;background:transparent;color:#c9c9ce;display:flex;align-items:center;gap:6px;cursor:pointer;font-size:10px}.site-preview{flex:1;overflow:auto;background:#f4f3ef;color:#171815;font-family:'Manrope',sans-serif;padding:0 7%;}.site-preview nav{height:65px;display:flex;align-items:center;justify-content:space-between;font-size:11px}.site-preview nav b{letter-spacing:.08em}.site-preview section{display:grid;grid-template-columns:1fr .75fr;gap:28px;align-items:center;min-height:330px}.preview-copy small{font-size:8px;letter-spacing:.18em;color:#74806a}.preview-copy h1{font-size:clamp(32px,5vw,62px);letter-spacing:-.06em;line-height:1.02;font-weight:500;margin:17px 0}.preview-copy p{max-width:290px;color:#62665d;font-size:12px;line-height:1.7}.preview-copy button{display:flex;gap:8px;align-items:center;border:0;background:#20271c;color:white;border-radius:24px;padding:11px 16px;margin-top:22px;font-size:10px}.preview-image{height:270px;border-radius:15px;background:linear-gradient(145deg,#bdc9b2,#758365 60%,#4e6047);position:relative}.preview-image span{position:absolute;bottom:14px;left:14px;color:white;font-size:8px;letter-spacing:.1em}.terminal-reopen{position:absolute;bottom:34px;left:290px;background:#25252d;border:1px solid #393a42;border-radius:5px;color:#c5c6cc;padding:7px 10px;display:flex;align-items:center;gap:7px;font-size:10px;cursor:pointer}.toast{position:absolute;right:20px;bottom:40px;background:#292a30;border:1px solid #44454c;box-shadow:0 12px 35px #0007;border-radius:6px;padding:11px 13px;display:flex;gap:20px;align-items:center;color:#ddd;font-size:11px}.toast button,.modal-close{border:0;background:transparent;color:#a2a3aa;display:grid;place-items:center;cursor:pointer}.modal-backdrop{position:fixed;inset:0;z-index:5;background:#050506aa;display:grid;place-items:center;padding:16px}.deploy-modal{width:min(430px,100%);position:relative;border:1px solid #383941;border-radius:12px;background:#191a1e;padding:27px 28px 23px;box-shadow:0 24px 80px #0009}.modal-close{position:absolute;right:16px;top:16px;width:28px;height:28px}.deploy-logo{width:38px;height:38px;background:#f4f4f5;color:#111;border-radius:9px;display:grid;place-items:center;margin-bottom:22px}.eyebrow{color:#9c9ea8;letter-spacing:.12em;font-size:9px}.deploy-modal h2{font:600 22px 'Manrope',sans-serif;letter-spacing:-.04em;color:#f1f1f3;margin:8px 0}.deploy-modal p{font:12px/1.75 'Manrope',sans-serif;color:#a3a5ae;margin:10px 0 18px}.deploy-summary{height:60px;border:1px solid #34353c;background:#202126;border-radius:7px;padding:0 11px;display:flex;align-items:center;gap:10px;margin:19px 0}.summary-glyph{width:24px;height:24px;border-radius:4px;background:#292a32;color:#88aaff;display:grid;place-items:center;font-size:9px}.deploy-summary strong,.deploy-summary small{display:block}.deploy-summary strong{font-size:10px;color:#e4e4e8;font-weight:400}.deploy-summary small{margin-top:4px;color:#90929b;font-size:9px}.summary-ready{margin-left:auto;color:#66ca98;font-size:9px}.modal-primary{width:100%;height:40px;border:0;border-radius:6px;background:white;color:#141416;text-decoration:none;display:flex;align-items:center;justify-content:center;gap:8px;font-size:11px;font-weight:500;cursor:pointer}.modal-footnote{text-align:center;color:#858791;font-size:9px;margin-top:12px}.deploy-check{width:32px;height:32px;border-radius:50%;background:#20392e;color:#68d29c;display:grid;place-items:center;margin:8px 0 14px}.deploy-modal:has(.deploy-check) .deploy-logo{display:none}
@media(max-width:850px){.sidebar{width:190px}.topbar-center{display:none}.saved-indicator{display:none}.topbar-left{min-width:0}.topbar-actions{gap:7px}.sidebar-bottom{padding-left:9px;padding-right:9px}}
@media(max-width:620px){.ide-shell{min-height:480px}.sidebar{display:none}.activity-bar{width:39px}.activity{width:37px}.preview-rail{width:34px}.topbar{padding:0 8px}.branch-pill{display:none}.topbar-left{gap:8px}.workspace-switch{font-size:10px}.topbar-actions{gap:5px}.preview-button,.deploy-button{padding:0 8px;font-size:10px}.saved-indicator{display:none}.terminal-panel{height:168px}.terminal-tabs{gap:10px}.terminal-tab{font-size:8px}.status-bar>div{gap:7px}.status-bar>div:last-child span:nth-child(2),.status-bar>div:last-child span:nth-child(4){display:none}.site-preview section{grid-template-columns:1fr;gap:12px;padding:25px 0}.preview-image{height:160px}.preview-copy h1{font-size:43px}.terminal-reopen{left:48px}}
`
