export const email = 'hussainramla1@gmail.com';
export const github = 'https://github.com/RamlaHussain458';
export const linkedin = 'https://www.linkedin.com/in/ramla-hussain-86a562262';
export const awsBuilder = 'https://builder.aws.com/community/@ramlahussain';

// Card colours. Each project's colour must be one of these (styles.css defines them as [data-c]).
export const palette = ['#5b2bb5', '#41308f', '#8a3a9e', '#6d45c4', '#33245e', '#70327d', '#4f46a8'];

export const projects = [
  {
    name: "URL Shortener on AWS",
    repo: "url-shortener-aws",
    color: "#5b2bb5",
    tech: ["Java", "Spring Boot", "React", "MySQL", "Docker", "Terraform", "AWS"],
    about: "A full-stack URL shortener with rate limiting, caching and automated tests, provisioned with Terraform, deployed through GitHub Actions and monitored with CloudWatch.",
  },
  {
    name: "Supply Chain System",
    repo: "Global-Supply-Chain-Management-System",
    color: "#41308f",
    tech: ["Java", "Jakarta EE", "MySQL"],
    about: "A modular Payara REST API for shipments, inventory, vendors and orders, with JWT security, audit logging, 68 tests and JMeter load testing.",
  },
  {
    name: "PowerLink",
    repo: "powerlink",
    color: "#8a3a9e",
    tech: ["Java", "Android", "Firebase", "React"],
    about: "Equipment rental with an Android app, a Firebase backend with role-based security, a React admin panel and sandbox payments.",
  },
  {
    name: "HeyChat",
    repo: "HeyChat-Chat-Application",
    color: "#6d45c4",
    tech: ["React Native", "Java", "MySQL"],
    about: "A React Native chat app with a Java EE backend, real-time WebSocket messaging, media sharing and status stories.",
  },
  {
    name: "My own container",
    repo: "build-your-own-container",
    color: "#33245e",
    tech: ["Go", "Linux"],
    about: "A small Linux container runtime in Go using namespaces, pivot_root and cgroups v2.",
  },
  {
    name: "SmartCity360",
    repo: "SmartCity360-DesignPatterns",
    color: "#70327d",
    tech: ["Java", "Spring Boot"],
    about: "A smart-city management platform applying five design patterns, each to a problem it fits.",
  },
  {
    name: "StudyBuddy",
    repo: "studybuddy-ai",
    color: "#4f46a8",
    tech: ["JavaScript", "Node.js"],
    about: "An AI study assistant that writes lecture summaries and quizzes and answers questions using Ollama.",
  },
];

export const skills = ["Java", "JavaScript", "TypeScript", "Python", "SQL", "Spring Boot", "Jakarta EE", "Hibernate", "Node.js", "React", "React Native", "Android", "MySQL", "Firebase", "DynamoDB", "AWS", "Docker", "Terraform", "GitHub Actions", "Linux", "JUnit", "Mockito", "JMeter"];

// Your Medium username without the @. Leave empty to hide Medium.
export const mediumUser = 'hussainramla1';
export const medium = mediumUser && `https://medium.com/@${mediumUser}`;
