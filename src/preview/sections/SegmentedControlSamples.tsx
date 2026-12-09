import { useState } from 'react'
import { SegmentedControl } from '../../components/ui'
import { EmailIcon, PhoneIcon } from '../../components/icons'
import { PreviewSection, Sample } from '../PreviewSection'

type Method = 'email' | 'phone'

export function SegmentedControlSamples() {
  const [method, setMethod] = useState<Method>('phone')

  return (
    <PreviewSection
      id="segmented-control"
      title="SegmentedControl"
      description="Figma 2341:12191. Live: click, or focus it and use the arrow keys."
    >
      <Sample label={`SegmentedControl / with icons / selected: ${method}`}>
        <SegmentedControl<Method>
          label="Sign-up method"
          value={method}
          onChange={setMethod}
          options={[
            { value: 'email', label: 'Email', icon: <EmailIcon /> },
            { value: 'phone', label: 'Phone', icon: <PhoneIcon /> },
          ]}
        />
      </Sample>
      <Sample label="SegmentedControl / three options / text only / uncontrolled">
        <SegmentedControl
          label="Event type"
          defaultValue="events"
          options={[
            { value: 'all', label: 'All' },
            { value: 'events', label: 'Events' },
            { value: 'workshops', label: 'Workshops' },
          ]}
        />
      </Sample>
    </PreviewSection>
  )
}
