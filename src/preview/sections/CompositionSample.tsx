import { useState } from 'react'
import { Button, IconButton, InputField, SegmentedControl, StepProgress, TopBar } from '../../components/ui'
import {
  AppleIcon,
  ArrowDownIcon,
  ArrowLeftIcon,
  CloseIcon,
  EmailIcon,
  FlagSaIcon,
  GoogleIcon,
  LoginIcon,
  PhoneIcon,
} from '../../components/icons'
import { PreviewSection } from '../PreviewSection'

type Method = 'email' | 'phone'

/**
 * The visible parts of the Figma frame "Create an account" (2341:12062), assembled only from
 * shared components and tokens (SC-007). A sample for visual comparison, not the real screen:
 * nothing is submitted.
 */
export function CompositionSample() {
  const [method, setMethod] = useState<Method>('phone')

  return (
    <PreviewSection
      id="composition"
      title="Sample: Create an account"
      description="Compare this block with the Figma frame at 375px. Built only from the components above."
    >
      {/* Full 375px width on mobile (cancels page padding); framed like a phone on larger screens. */}
      <div className="-mx-4 flex flex-col gap-6 bg-surface-primary pb-6 md:mx-auto md:w-full md:max-w-sm md:rounded-md md:border md:border-border-secondary">
        <div className="flex flex-col gap-2">
          <TopBar
            title="Create an account"
            leftAction={<IconButton icon={<ArrowLeftIcon />} label="Go back" />}
            rightAction={<IconButton icon={<CloseIcon />} label="Close" />}
          />
          <div className="px-4 py-0.5">
            <StepProgress total={4} current={1} label="Sign-up progress" />
          </div>
        </div>

        <div className="flex flex-col gap-3 px-4 text-center">
          <h2 className="font-heading text-heading-l text-text-action">Join our community</h2>
          <p className="text-body-l text-neutral-600">
            Create your account to access all features and start your journey.
          </p>
        </div>

        <div className="flex flex-col gap-18 px-4 pt-2">
          <div className="flex flex-col gap-6">
            <SegmentedControl<Method>
              label="Sign-up method"
              value={method}
              onChange={setMethod}
              options={[
                { value: 'email', label: 'Email', icon: <EmailIcon /> },
                { value: 'phone', label: 'Phone', icon: <PhoneIcon /> },
              ]}
            />

            {method === 'phone' ? (
              <div className="flex gap-2">
                <InputField
                  className="w-34 shrink-0"
                  label="Prefix"
                  defaultValue="+966"
                  readOnly
                  startSlot={<FlagSaIcon />}
                  endSlot={<ArrowDownIcon />}
                />
                <InputField
                  className="min-w-0 flex-1"
                  aria-label="Phone number"
                  placeholder="Phone number"
                  inputMode="tel"
                  autoComplete="tel-national"
                />
              </div>
            ) : (
              <InputField aria-label="Email" placeholder="Email" type="email" autoComplete="email" />
            )}

            <Button fullWidth>Confirm and send a code</Button>
          </div>

          <div className="flex flex-col items-center gap-6">
            <p className="text-body-m text-text-secondary">or continue with</p>
            <div className="flex w-full gap-2">
              <Button variant="outline" fullWidth leadingIcon={<AppleIcon />}>
                Apple
              </Button>
              <Button variant="outline" fullWidth leadingIcon={<GoogleIcon />}>
                Google
              </Button>
            </div>
            <div className="flex flex-col items-center">
              <p className="text-body-m text-text-secondary">Already have an account?</p>
              <Button variant="text-link" leadingIcon={<LoginIcon />}>
                Log in
              </Button>
            </div>
          </div>
        </div>
      </div>
    </PreviewSection>
  )
}
