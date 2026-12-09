import { PreviewSection } from './PreviewSection'
import { TokenCatalog } from './TokenCatalog'

/** Component preview: the app's default view until real screens exist. */
export function PreviewPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-4 py-6 md:px-8 md:py-10">
      <header className="flex flex-col gap-2">
        <h1 className="font-heading text-heading-l text-text-action">ilmi UI preview</h1>
        <p className="text-body-m text-text-secondary">
          Design tokens and shared components, for comparison with the Figma frame "Create an
          account" at 375px.
        </p>
      </header>

      <PreviewSection
        id="tokens"
        title="Design tokens"
        description="Every value comes from the @theme block in src/index.css. Items marked provisional are not in Figma yet."
      >
        <TokenCatalog />
      </PreviewSection>
    </main>
  )
}
