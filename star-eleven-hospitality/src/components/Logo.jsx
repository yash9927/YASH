import { Link } from 'react-router-dom'

export default function Logo() {
  return <Link to="/" aria-label="Star Eleven Hospitality home" className="inline-flex shrink-0 items-center rounded-lg">
    <img src="/images/Logo.png" alt="Star Eleven Hospitality Private Limited" className="h-auto w-[190px] object-contain sm:w-[250px]" />
  </Link>
}
