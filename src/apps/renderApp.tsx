import type { WindowInstance } from '../types/window'
import { AboutWindow } from '../windows/apps/AboutWindow'
import { SkillsWindow } from '../windows/apps/SkillsWindow'
import { ProjectsWindow } from '../windows/apps/ProjectsWindow'
import { ResumeWindow } from '../windows/apps/ResumeWindow'
import { TerminalWindow } from '../windows/apps/TerminalWindow'
import { BrowserWindow } from '../windows/apps/BrowserWindow'

export function renderApp(win: WindowInstance) {
  switch (win.appId) {
    case 'about':
      return <AboutWindow />
    case 'skills':
      return <SkillsWindow />
    case 'projects':
      return <ProjectsWindow />
    case 'resume':
      return <ResumeWindow />
    case 'terminal':
      return <TerminalWindow />
    case 'browser':
      return <BrowserWindow win={win} />
  }
}
