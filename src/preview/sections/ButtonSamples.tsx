import { Button } from '../../components/ui'
import { AppleIcon, GoogleIcon, LoginIcon } from '../../components/icons'
import { PreviewSection, Sample } from '../PreviewSection'

export function ButtonSamples() {
  return (
    <PreviewSection
      id="button"
      title="Button"
      description="Figma 2341:12253, 2341:12261, 2341:12268. Hover and pressed: try it with the mouse."
    >
      <Sample label="Button / primary / default / full width">
        <Button fullWidth>Confirm and send a code</Button>
      </Sample>
      <Sample label="Button / primary / content width">
        <Button>Continue</Button>
      </Sample>
      <Sample label="Button / primary / disabled" provisional>
        <Button fullWidth disabled>
          Confirm and send a code
        </Button>
      </Sample>
      <Sample label="Button / primary / loading" provisional>
        <Button fullWidth loading>
          Confirm and send a code
        </Button>
      </Sample>

      <Sample label="Button / outline / with leading icon">
        <div className="flex gap-2">
          <Button variant="outline" fullWidth leadingIcon={<AppleIcon />}>
            Apple
          </Button>
          <Button variant="outline" fullWidth leadingIcon={<GoogleIcon />}>
            Google
          </Button>
        </div>
      </Sample>
      <Sample label="Button / outline / disabled" provisional>
        <Button variant="outline" fullWidth disabled leadingIcon={<AppleIcon />}>
          Apple
        </Button>
      </Sample>
      <Sample label="Button / outline / loading" provisional>
        <Button variant="outline" fullWidth loading leadingIcon={<GoogleIcon />}>
          Google
        </Button>
      </Sample>

      <Sample label="Button / text-link / with leading icon">
        <div>
          <Button variant="text-link" leadingIcon={<LoginIcon />}>
            Log in
          </Button>
        </div>
      </Sample>
      <Sample label="Button / text-link / disabled" provisional>
        <div>
          <Button variant="text-link" disabled leadingIcon={<LoginIcon />}>
            Log in
          </Button>
        </div>
      </Sample>
      <Sample label="Button / text-link / loading" provisional>
        <div>
          <Button variant="text-link" loading leadingIcon={<LoginIcon />}>
            Log in
          </Button>
        </div>
      </Sample>
    </PreviewSection>
  )
}
