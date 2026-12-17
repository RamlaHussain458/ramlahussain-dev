import { FaJava, FaAws, FaDatabase } from 'react-icons/fa6';
import * as si from 'react-icons/si';
import { skills } from '../data.js';

const icons = {
  Java: FaJava, JavaScript: si.SiJavascript, TypeScript: si.SiTypescript, Python: si.SiPython,
  'Spring Boot': si.SiSpringboot, 'Jakarta EE': FaJava, Hibernate: si.SiHibernate,
  'Node.js': si.SiNodedotjs, React: si.SiReact, 'React Native': si.SiReact, Android: si.SiAndroid,
  MySQL: si.SiMysql, Firebase: si.SiFirebase, AWS: FaAws, Docker: si.SiDocker, Terraform: si.SiTerraform,
  'GitHub Actions': si.SiGithubactions, Linux: si.SiLinux, JUnit: si.SiJunit5,
  JMeter: si.SiApachejmeter,
};

export default function Skills() {
  return (
    <section id="skills">
      <h2>Skills</h2>
      <ul className="skills">
        {skills.map((s) => {
          const Icon = icons[s] ?? FaDatabase;
          return <li key={s}><Icon aria-hidden="true" />{s}</li>;
        })}
      </ul>
    </section>
  );
}
