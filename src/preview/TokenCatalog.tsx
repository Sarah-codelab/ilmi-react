import { useState } from 'react'
import { cn } from '../lib/cn'
import { Sample } from './PreviewSection'
import {
  effects,
  fonts,
  paletteColors,
  radii,
  semanticColors,
  spacingScale,
  textStyles,
  type TokenEntry,
} from './tokenList'

/**
 * Reads the live value of each CSS custom property from :root once, on mount.
 * index.css is imported before the app renders, so the theme is already applied.
 */
function useTokenValues(names: string[]): Record<string, string> {
  const [values] = useState(() => {
    const style = getComputedStyle(document.documentElement)
    return Object.fromEntries(names.map((name) => [name, style.getPropertyValue(name).trim()]))
  })
  return values
}

const allNames = [...paletteColors, ...semanticColors, ...fonts, ...textStyles, ...radii, ...effects].map(
  (t) => t.name,
)

function TokenMeta({ token, value }: { token: TokenEntry; value: string | undefined }) {
  return (
    <dl className="grid grid-cols-1 gap-0.5 text-body-s text-text-secondary">
      <dt className="sr-only">Token</dt>
      <dd className="font-semibold text-text-primary">{token.name}</dd>
      <dt className="sr-only">Value</dt>
      <dd>{value || '(not defined)'}</dd>
      <dt className="sr-only">Figma source</dt>
      <dd>Figma: {token.figmaSource}</dd>
    </dl>
  )
}

function ColorGroup({ title, tokens, values }: { title: string; tokens: TokenEntry[]; values: Record<string, string> }) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="font-heading text-title-m text-text-action">{title}</h3>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tokens.map((token) => (
          <li key={token.name}>
            <Sample label={token.utility} provisional={token.status === 'provisional'}>
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className={cn('size-12 shrink-0 rounded-sm border border-border-secondary', token.utility)}
                />
                <TokenMeta token={token} value={values[token.name]} />
              </div>
            </Sample>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Shows every design token from src/index.css with its live value and Figma source. */
export function TokenCatalog() {
  const values = useTokenValues(allNames)

  return (
    <div className="flex flex-col gap-8">
      <ColorGroup title="Colors: palette" tokens={paletteColors} values={values} />
      <ColorGroup title="Colors: semantic" tokens={semanticColors} values={values} />

      <div className="flex flex-col gap-3">
        <h3 className="font-heading text-title-m text-text-action">Fonts</h3>
        <ul className="flex flex-col gap-3">
          {fonts.map((token) => (
            <li key={token.name}>
              <Sample label={token.utility} provisional={token.status === 'provisional'}>
                <p className={cn('text-body-l', token.sampleClass)}>Join our community 0123</p>
                <TokenMeta token={token} value={values[token.name]} />
              </Sample>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="font-heading text-title-m text-text-action">Text styles</h3>
        <ul className="flex flex-col gap-4">
          {textStyles.map((token) => (
            <li key={token.name}>
              <Sample label={token.utility}>
                <p className={token.sampleClass}>{token.sample}</p>
                <TokenMeta token={token} value={values[token.name]} />
              </Sample>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="font-heading text-title-m text-text-action">Spacing (4px grid)</h3>
        <ul className="flex flex-col gap-2">
          {spacingScale.map((item) => (
            <li key={item.step} className="flex items-center gap-3 text-body-s text-text-secondary">
              <span className="w-12 shrink-0 font-semibold text-text-primary">step {item.step}</span>
              <span aria-hidden="true" className={cn('h-4 bg-lavender-400', item.sampleClass)} />
              <span>{item.figmaSource}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="font-heading text-title-m text-text-action">Radius</h3>
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {radii.map((token) => (
            <li key={token.name}>
              <Sample label={token.utility}>
                <span aria-hidden="true" className={cn('block size-16 bg-seablue-300', token.sampleClass)} />
                <TokenMeta token={token} value={values[token.name]} />
              </Sample>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="font-heading text-title-m text-text-action">Effects</h3>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {effects.map((token) => (
            <li key={token.name}>
              <Sample label={token.utility}>
                <div className="rounded-md bg-seablue-300 p-4">
                  <span aria-hidden="true" className={cn('block h-14 rounded-sm', token.sampleClass)} />
                </div>
                <TokenMeta token={token} value={values[token.name]} />
              </Sample>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
