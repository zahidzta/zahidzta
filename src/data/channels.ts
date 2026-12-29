import { media } from '../media'
import { projects, type Project } from './projects'

export interface ProjectChannel {
  kind: 'project'
  projectIndex: number
  project: Project
}

export interface ClipChannel {
  kind: 'clip'
  id: string
  title: string
  video: string
}

export type Channel = ProjectChannel | ClipChannel

export const channels: Channel[] = [
  { kind: 'project', projectIndex: 0, project: projects[0] },
  { kind: 'project', projectIndex: 1, project: projects[1] },
  { kind: 'clip', id: 'kalusha', title: 'kalusha', video: media.kalusha },
  { kind: 'project', projectIndex: 2, project: projects[2] },
  { kind: 'project', projectIndex: 3, project: projects[3] },
  { kind: 'clip', id: 'dewey', title: 'dewey', video: media.dewey },
  { kind: 'project', projectIndex: 4, project: projects[4] },
]
