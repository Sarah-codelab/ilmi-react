import { PreviewSection } from './PreviewSection'
import { ButtonSamples } from './sections/ButtonSamples'
import { CompositionSample } from './sections/CompositionSample'
import { IconButtonSamples } from './sections/IconButtonSamples'
import { InputFieldSamples } from './sections/InputFieldSamples'
import { SegmentedControlSamples } from './sections/SegmentedControlSamples'
import { StepProgressSamples } from './sections/StepProgressSamples'
import { TopBarSamples } from './sections/TopBarSamples'
import { TokenCatalog } from './TokenCatalog'

const sections = [
  { id: 'composition', label: 'Sample screen' },
  { id: 'top-bar', label: 'TopBar' },
  { id: 'step-progress', label: 'StepProgress' },
  { id: 'segmented-control', label: 'SegmentedControl' },
  { id: 'input-field', label: 'InputField' },
  { id: 'button', label: 'Button' },
  { id: 'icon-button', label: 'IconButton' },
  { id: 'tokens', label: 'Design tokens' },
]

/** Component preview: the app's default view until real screens exist. */
export function PreviewPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-10 overflow-x-clip px-4 py-6 md:px-8 md:py-10">
      <header className="flex flex-col gap-3">
        <h1 className="font-heading text-heading-l text-text-action">ilmi UI preview</h1>
        <p className="text-body-m text-text-secondary">
          Design tokens and shared components, for comparison with the Figma frame "Create an
          account" at 375px. Items marked provisional are not in Figma yet.
        </p>
        <nav aria-label="Preview sections">
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-body-m">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}-heading`}
                  className="text-text-action underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-action"
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <CompositionSample />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <TopBarSamples />
        <StepProgressSamples />
        <SegmentedControlSamples />
        <InputFieldSamples />
        <ButtonSamples />
        <IconButtonSamples />
      </div>

      <PreviewSection
        id="tokens"
        title="Design tokens"
        description="Every value comes from the @theme block in src/index.css."
      >
        <TokenCatalog />
      </PreviewSection>
    </main>
  )
}
