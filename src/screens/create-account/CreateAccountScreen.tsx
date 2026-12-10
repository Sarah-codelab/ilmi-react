import { useEffect, useRef, useState, type FormEvent } from 'react'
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
import { Button, IconButton, InputField, SegmentedControl, StepProgress, TopBar } from '../../components/ui'
import { useCreateAccountForm } from './useCreateAccountForm'
import type { SignUpMethod } from './validation'

/**
 * Sign-up step 1 of 4 (Figma 2341:12062). Built only from shared components and tokens.
 * Back, close, Apple, Google and Log in are placeholders until routing and auth exist.
 */
export function CreateAccountScreen() {
  const form = useCreateAccountForm()
  // Only one contact field is shown at a time, so one ref serves both.
  const fieldRef = useRef<HTMLInputElement>(null)
  // Focus after the error has rendered, so screen readers read it with the field.
  const [focusRequest, setFocusRequest] = useState(0)

  useEffect(() => {
    if (focusRequest > 0) fieldRef.current?.focus()
  }, [focusRequest])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!form.submit()) setFocusRequest((n) => n + 1)
  }

  return (
    // From md: up the screen sits in a card on a tinted page. PROVISIONAL: no Figma frame for
    // tablet/desktop; awaits designer confirmation (specs/003-create-account-web-layout).
    // Below md: the wrapper is unstyled and the mobile layout matches Figma unchanged.
    <div className="md:min-h-dvh md:bg-overlay-action md:px-6 md:py-12">
      <div className="mx-auto flex min-h-dvh w-full flex-col gap-6 bg-surface-primary pb-6 md:min-h-0 md:max-w-120 md:rounded-md md:border md:border-border-secondary md:shadow-segment">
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
  
        <main className="flex flex-col gap-6">
          <div className="flex flex-col gap-3 px-4 text-center">
            <h2 className="font-heading text-heading-l text-text-action">Join our community</h2>
            <p className="text-body-l text-neutral-600">
              Create your account to access all features and start your journey.
            </p>
          </div>
  
          <div className="flex flex-col gap-18 px-4 pt-2">
            <form noValidate className="flex flex-col gap-6" aria-label="Create an account" onSubmit={handleSubmit}>
              <SegmentedControl<SignUpMethod>
                label="Sign-up method"
                value={form.method}
                onChange={form.setMethod}
                options={[
                  { value: 'email', label: 'Email', icon: <EmailIcon /> },
                  { value: 'phone', label: 'Phone', icon: <PhoneIcon /> },
                ]}
              />
  
              {form.method === 'email' ? (
                // Email mode is not in the Figma frame: mirrors the phone field (provisional, research R10).
                <InputField
                  ref={fieldRef}
                  aria-label="Email address"
                  placeholder="Email address"
                  type="email"
                  autoComplete="email"
                  value={form.value}
                  onChange={(event) => form.setValue(event.target.value)}
                  error={form.error ?? undefined}
                />
              ) : (
                <div className="flex items-start gap-2">
                  <InputField
                    className="w-34 shrink-0"
                    label="Prefix"
                    value="+966"
                    readOnly
                    startSlot={<FlagSaIcon />}
                    endSlot={<ArrowDownIcon />}
                  />
                  <InputField
                    ref={fieldRef}
                    className="min-w-0 flex-1"
                    aria-label="Phone number"
                    placeholder="Phone number"
                    inputMode="tel"
                    autoComplete="tel-national"
                    value={form.value}
                    onChange={(event) => form.setValue(event.target.value)}
                    error={form.error ?? undefined}
                  />
                </div>
              )}
  
              <div className="flex flex-col">
                <Button type="submit" fullWidth loading={form.status === 'submitting'}>
                  Confirm and send a code
                </Button>
                {/* Always present so the confirmation is announced when it appears. */}
                <div role="status">
                  {form.status === 'success' && form.request && (
                    <p className="mt-4 rounded-sm bg-overlay-action p-4 text-body-m text-text-primary">
                      We've sent a verification code to {form.request.value}.
                    </p>
                  )}
                </div>
              </div>
            </form>
  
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
        </main>
      </div>
    </div>
  )
}
