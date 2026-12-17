import { FaGithub, FaLinkedin, FaAws, FaMedium } from 'react-icons/fa6';
import { github, linkedin, awsBuilder, medium } from '../data.js';

const links = [
  { label: 'GitHub', href: github, Icon: FaGithub },
  { label: 'LinkedIn', href: linkedin, Icon: FaLinkedin },
  { label: 'AWS Builder Center', href: awsBuilder, Icon: FaAws },
  ...(medium ? [{ label: 'Medium', href: medium, Icon: FaMedium }] : []),
];

export default function SocialLinks() {
  return (
    <div className="socials">
      {links.map(({ label, href, Icon }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
          <Icon aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}
