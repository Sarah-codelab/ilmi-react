import apple from '../assets/icons/apple.svg'
import arrowDown from '../assets/icons/arrow-down.svg'
import arrowLeft from '../assets/icons/arrow-left.svg'
import close from '../assets/icons/close.svg'
import email from '../assets/icons/email.svg'
import flagSa from '../assets/icons/flag-sa.svg'
import google from '../assets/icons/google.svg'
import login from '../assets/icons/login.svg'
import phone from '../assets/icons/phone.svg'

/*
 * Figma icons as decorative images (alt=""): the surrounding control carries the accessible name.
 * Sizes follow the Figma frame; SVG files keep their own root width/height.
 */
export const ArrowLeftIcon = () => <img src={arrowLeft} alt="" className="size-6" />
export const CloseIcon = () => <img src={close} alt="" className="size-5" />
export const EmailIcon = () => <img src={email} alt="" className="size-6" />
export const PhoneIcon = () => <img src={phone} alt="" className="size-6" />
export const ArrowDownIcon = () => <img src={arrowDown} alt="" className="size-6" />
export const LoginIcon = () => <img src={login} alt="" className="size-4.5" />
export const AppleIcon = () => <img src={apple} alt="" className="size-6" />
export const GoogleIcon = () => <img src={google} alt="" className="size-5" />
export const FlagSaIcon = () => <img src={flagSa} alt="" className="size-5" />
