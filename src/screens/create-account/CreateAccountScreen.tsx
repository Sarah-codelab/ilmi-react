import { AppleIcon, ArrowLeftIcon, CloseIcon, GoogleIcon, LoginIcon } from '../../components/icons'
import { Button, IconButton, StepProgress, TopBar } from '../../components/ui'

/**
 * Sign-up step 1 of 4 (Figma 2341:12062). Built only from shared components and tokens.
 * Back, close, Apple, Google and Log in are placeholders until routing and auth exist.
 */
export function CreateAccountScreen() {
  return (
    <div className="mx-auto flex min-h-dvh w-full flex-col gap-6 bg-surface-primary pb-6 md:max-w-sm">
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
          <form noValidate className="flex flex-col gap-6" aria-label="Create an account">
            {/* Method switch, fields, submit and confirmation are added in the user story phases. */}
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
  )
}
