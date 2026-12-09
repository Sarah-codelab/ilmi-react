import type { ReactNode } from 'react'
import { IconButton, TopBar } from '../../components/ui'
import { ArrowLeftIcon, CloseIcon } from '../../components/icons'
import { PreviewSection, Sample } from '../PreviewSection'

const back = <IconButton icon={<ArrowLeftIcon />} label="Go back" />
const close = <IconButton icon={<CloseIcon />} label="Close" />

/** Each bar sits in a frame that spans the full 375px width on mobile, like the Figma frame. */
function Frame({ children }: { children: ReactNode }) {
  return <div className="-mx-4 border-y border-border-secondary md:mx-0 md:border-x">{children}</div>
}

export function TopBarSamples() {
  return (
    <PreviewSection id="top-bar" title="TopBar" description="Figma 2341:12167. The title stays centered in every case.">
      <Sample label="TopBar / both actions">
        <Frame>
          <TopBar title="Create an account" leftAction={back} rightAction={close} />
        </Frame>
      </Sample>
      <Sample label="TopBar / left action only">
        <Frame>
          <TopBar title="Create an account" leftAction={back} />
        </Frame>
      </Sample>
      <Sample label="TopBar / right action only">
        <Frame>
          <TopBar title="Create an account" rightAction={close} />
        </Frame>
      </Sample>
      <Sample label="TopBar / no actions">
        <Frame>
          <TopBar title="Create an account" />
        </Frame>
      </Sample>
      <Sample label="TopBar / long title (truncated)">
        <Frame>
          <TopBar
            title="Create an account and verify your phone number"
            leftAction={back}
            rightAction={close}
          />
        </Frame>
      </Sample>
    </PreviewSection>
  )
}
