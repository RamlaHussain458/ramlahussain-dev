import { FaDatabase, FaVial } from 'react-icons/fa6';
import { SiApachejmeter } from 'react-icons/si';
import amazonwebservices from 'devicon/icons/amazonwebservices/amazonwebservices-original.svg';
import android from 'devicon/icons/android/android-original.svg';
import docker from 'devicon/icons/docker/docker-original.svg';
import dynamodb from 'devicon/icons/dynamodb/dynamodb-original.svg';
import firebase from 'devicon/icons/firebase/firebase-original.svg';
import githubactions from 'devicon/icons/githubactions/githubactions-original.svg';
import hibernate from 'devicon/icons/hibernate/hibernate-original.svg';
import java from 'devicon/icons/java/java-original.svg';
import javascript from 'devicon/icons/javascript/javascript-original.svg';
import junit from 'devicon/icons/junit/junit-original.svg';
import linux from 'devicon/icons/linux/linux-original.svg';
import mysql from 'devicon/icons/mysql/mysql-original.svg';
import nodejs from 'devicon/icons/nodejs/nodejs-original.svg';
import python from 'devicon/icons/python/python-original.svg';
import react from 'devicon/icons/react/react-original.svg';
import spring from 'devicon/icons/spring/spring-original.svg';
import terraform from 'devicon/icons/terraform/terraform-original.svg';
import typescript from 'devicon/icons/typescript/typescript-original.svg';
import { skills } from '../data.js';

const logos = { 'Java': java, 'JavaScript': javascript, 'TypeScript': typescript, 'Python': python, 'Spring Boot': spring, 'Jakarta EE': java, 'Hibernate': hibernate, 'Node.js': nodejs, 'React': react, 'React Native': react, 'Android': android, 'MySQL': mysql, 'Firebase': firebase, 'DynamoDB': dynamodb, 'AWS': amazonwebservices, 'Docker': docker, 'Terraform': terraform, 'GitHub Actions': githubactions, 'Linux': linux, 'JUnit': junit };
// No colour logo file for these, so an icon is tinted instead.
const others = { JMeter: [SiApachejmeter, '#d22128'], Mockito: [FaVial, '#6ba23a'], SQL: [FaDatabase, '#336791'] };

export default function Skills() {
  return (
    <section id="skills">
      <h2>Skills</h2>
      <ul className="skills">
        {skills.map((s) => {
          const [Icon, color] = others[s] ?? [FaDatabase, '#336791'];
          return (
            <li key={s}>
              <span>{logos[s] ? <img src={logos[s]} alt="" /> : <Icon color={color} aria-hidden="true" />}</span>
              {s}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
