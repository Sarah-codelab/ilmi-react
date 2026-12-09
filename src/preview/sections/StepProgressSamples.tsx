import { StepProgress } from '../../components/ui'
import { PreviewSection, Sample } from '../PreviewSection'

const steps = [1, 2, 3, 4]

export function StepProgressSamples() {
  return (
    <PreviewSection id="step-progress" title="StepProgress" description="Figma 2341:12179.">
      {steps.map((current) => (
        <Sample key={current} label={`StepProgress / 4 steps / current ${current}`}>
          <StepProgress total={4} current={current} />
        </Sample>
      ))}
      <Sample label="StepProgress / out of range: current 0 (shows step 1)">
        <StepProgress total={4} current={0} />
      </Sample>
      <Sample label="StepProgress / out of range: current 9 (shows step 4)">
        <StepProgress total={4} current={9} />
      </Sample>
    </PreviewSection>
  )
}
