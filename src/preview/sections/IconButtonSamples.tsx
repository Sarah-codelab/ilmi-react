import { IconButton } from '../../components/ui'
import { ArrowLeftIcon, CloseIcon } from '../../components/icons'
import { PreviewSection, Sample } from '../PreviewSection'

export function IconButtonSamples() {
  return (
    <PreviewSection
      id="icon-button"
      title="IconButton"
      description="Figma 2341:12168, 2341:12176. Hover and pressed: try it with the mouse."
    >
      <div className="flex flex-wrap gap-6">
        <Sample label="IconButton / back">
          <IconButton icon={<ArrowLeftIcon />} label="Go back" />
        </Sample>
        <Sample label="IconButton / close">
          <IconButton icon={<CloseIcon />} label="Close" />
        </Sample>
        <Sample label="IconButton / disabled" provisional>
          <IconButton icon={<ArrowLeftIcon />} label="Go back" disabled />
        </Sample>
      </div>
    </PreviewSection>
  )
}
