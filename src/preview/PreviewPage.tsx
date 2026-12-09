/** Component preview: the app's default view until real screens exist. */
export function PreviewPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-6 md:px-8 md:py-10">
      <header className="flex flex-col gap-2">
        <h1>ilmi UI preview</h1>
        <p>Design tokens and shared components, for comparison with Figma.</p>
      </header>
    </main>
  )
}
