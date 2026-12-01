import { site } from '../data/site'

export function Footer() {
  return (
    <footer className="footer">
      <span>
        © {new Date().getFullYear()} {site.firstName} {site.lastName}
      </span>
      <span>{site.location}</span>
    </footer>
  )
}
