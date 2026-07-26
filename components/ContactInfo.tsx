import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope } from '@fortawesome/free-regular-svg-icons'
import { faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons'

const ContactInfo: React.FC = () => {
  const links = [
    {
      href: 'mailto:isaacmosesbell@gmail.com',
      label: 'isaacmosesbell@gmail.com',
      icon: faEnvelope,
    },
    {
      href: 'https://linkedin.com/in/isaac-m-bell/',
      label: 'LinkedIn',
      icon: faLinkedin,
    },
    {
      href: 'https://github.com/Isaac-Bell',
      label: 'GitHub',
      icon: faGithub,
    },
  ]

  return (
    <aside className="contact-info">
      <div>
        <span className="contact-label">DIRECT CONTACT</span>
        <div className="contact-links">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
            >
              <FontAwesomeIcon icon={link.icon} />
              <span>{link.label}</span>
              <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden />
            </a>
          ))}
        </div>
      </div>

      <div className="location-card">
        <span>BASE / AVAILABILITY</span>
        <h3>Hamilton, New Zealand</h3>
        <p>Remote roles across New Zealand and Australia</p>
      </div>
    </aside>
  )
}

export default ContactInfo
