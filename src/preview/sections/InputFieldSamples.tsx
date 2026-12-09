import { InputField } from '../../components/ui'
import { ArrowDownIcon, FlagSaIcon } from '../../components/icons'
import { PreviewSection, Sample } from '../PreviewSection'

export function InputFieldSamples() {
  return (
    <PreviewSection
      id="input-field"
      title="InputField"
      description="Figma 2341:12205, 2341:12223. All samples are live: click, type and tab through them."
    >
      <Sample label="InputField / selector look (Prefix): start + end slot, read-only">
        <InputField
          className="w-34"
          label="Prefix"
          defaultValue="+966"
          readOnly
          startSlot={<FlagSaIcon />}
          endSlot={<ArrowDownIcon />}
        />
      </Sample>
      <Sample label="InputField / no label (placeholder only)">
        <InputField aria-label="Phone number" placeholder="Phone number" inputMode="tel" />
      </Sample>
      <Sample label="InputField / label + helper text">
        <InputField label="Email" placeholder="name@example.com" helperText="We'll send a code to this address" />
      </Sample>
      <Sample label="InputField / counter">
        <InputField label="Display name" showCounter maxLength={20} />
      </Sample>
      <Sample label="InputField / required">
        <InputField label="Full name" required />
      </Sample>
      <Sample label="InputField / error" provisional>
        <InputField label="Email" defaultValue="name@" error="Enter a valid email address" />
      </Sample>
      <Sample label="InputField / disabled" provisional>
        <InputField label="Email" defaultValue="name@example.com" disabled />
      </Sample>
    </PreviewSection>
  )
}
