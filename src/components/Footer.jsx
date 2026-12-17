import SocialLinks from './SocialLinks.jsx';

const pages = [['work', 'Projects'], ['skills', 'Skills'], ['writing', 'Writing'], ['contact', 'Contact']];

export default function Footer() {
  return (
    <footer>
      <div className="cols">
        <div>
          <p className="name">Ramla Hussain</p>
          <p>Backend and cloud developer in Sri Lanka.</p>
        </div>
        <nav aria-label="Footer">
          <h3>Explore</h3>
          {pages.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <div>
          <h3>Find me online</h3>
          <SocialLinks />
        </div>
      </div>
      <p className="copy" suppressHydrationWarning>© {new Date().getFullYear()} Ramla Hussain</p>
    </footer>
  );
}
