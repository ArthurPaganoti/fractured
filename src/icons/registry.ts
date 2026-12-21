import AmazonSqsIcon from "@/icons/generated/AmazonSqsIcon";
import CeleryIcon from "@/icons/generated/CeleryIcon";
import CiscoIcon from "@/icons/generated/CiscoIcon";
import DockerIcon from "@/icons/generated/DockerIcon";
import FastapiIcon from "@/icons/generated/FastapiIcon";
import FlywayIcon from "@/icons/generated/FlywayIcon";
import GitIcon from "@/icons/generated/GitIcon";
import GithubIcon from "@/icons/generated/GithubIcon";
import GrafanaIcon from "@/icons/generated/GrafanaIcon";
import JavaIcon from "@/icons/generated/JavaIcon";
import KafkaIcon from "@/icons/generated/KafkaIcon";
import KubernetesIcon from "@/icons/generated/KubernetesIcon";
import LinkedinIcon from "@/icons/generated/LinkedinIcon";
import LinuxIcon from "@/icons/generated/LinuxIcon";
import MailIcon from "@/icons/generated/MailIcon";
import MikrotikIcon from "@/icons/generated/MikrotikIcon";
import MinioIcon from "@/icons/generated/MinioIcon";
import MongodbIcon from "@/icons/generated/MongodbIcon";
import NestjsIcon from "@/icons/generated/NestjsIcon";
import NextJsIcon from "@/icons/generated/NextJsIcon";
import PostgresqlIcon from "@/icons/generated/PostgresqlIcon";
import PydanticIcon from "@/icons/generated/PydanticIcon";
import PythonIcon from "@/icons/generated/PythonIcon";
import RabbitmqIcon from "@/icons/generated/RabbitmqIcon";
import ReactIcon from "@/icons/generated/ReactIcon";
import RedisIcon from "@/icons/generated/RedisIcon";
import RustIcon from "@/icons/generated/RustIcon";
import SpringBootIcon from "@/icons/generated/SpringBootIcon";
import SpringIcon from "@/icons/generated/SpringIcon";
import TailwindCssIcon from "@/icons/generated/TailwindCssIcon";
import TypescriptIcon from "@/icons/generated/TypescriptIcon";
import ValkeyIcon from "@/icons/generated/ValkeyIcon";
import ZabbixIcon from "@/icons/generated/ZabbixIcon";
import type { ComponentType, SVGProps } from "react";

export const iconCategories = [
  "backend",
  "messaging",
  "data",
  "infrastructure",
  "frontend",
  "security",
  "tools",
  "social",
] as const;

export type IconCategory = (typeof iconCategories)[number];

export type IconMetadata = {
  title: string;
  component: ComponentType<SVGProps<SVGSVGElement>>;
  category: IconCategory;
  color: `#${string}`;
  link: `https://${string}`;
};

export const iconRegistry = {
  java: {
    title: "Java",
    component: JavaIcon,
    category: "backend",
    color: "#ED8B00",
    link: "https://openjdk.org",
  },
  python: {
    title: "Python",
    component: PythonIcon,
    category: "backend",
    color: "#3776AB",
    link: "https://www.python.org",
  },
  spring: {
    title: "Spring",
    component: SpringIcon,
    category: "backend",
    color: "#6DB33F",
    link: "https://spring.io",
  },
  rust: {
    title: "Rust",
    component: RustIcon,
    category: "backend",
    color: "#000000",
    link: "https://www.rust-lang.org",
  },
  "spring-boot": {
    title: "Spring Boot",
    component: SpringBootIcon,
    category: "backend",
    color: "#6DB33F",
    link: "https://spring.io/projects/spring-boot",
  },
  fastapi: {
    title: "FastAPI",
    component: FastapiIcon,
    category: "backend",
    color: "#009688",
    link: "https://fastapi.tiangolo.com",
  },
  nestjs: {
    title: "NestJS",
    component: NestjsIcon,
    category: "backend",
    color: "#E0234E",
    link: "https://nestjs.com",
  },
  pydantic: {
    title: "Pydantic",
    component: PydanticIcon,
    category: "backend",
    color: "#E92063",
    link: "https://docs.pydantic.dev",
  },
  rabbitmq: {
    title: "RabbitMQ",
    component: RabbitmqIcon,
    category: "messaging",
    color: "#FF6600",
    link: "https://www.rabbitmq.com",
  },
  kafka: {
    title: "Apache Kafka",
    component: KafkaIcon,
    category: "messaging",
    color: "#231F20",
    link: "https://kafka.apache.org",
  },
  celery: {
    title: "Celery",
    component: CeleryIcon,
    category: "messaging",
    color: "#37814A",
    link: "https://docs.celeryq.dev",
  },
  postgresql: {
    title: "PostgreSQL",
    component: PostgresqlIcon,
    category: "data",
    color: "#4169E1",
    link: "https://www.postgresql.org",
  },
  redis: {
    title: "Redis",
    component: RedisIcon,
    category: "data",
    color: "#FF4438",
    link: "https://redis.io",
  },
  mongodb: {
    title: "MongoDB",
    component: MongodbIcon,
    category: "data",
    color: "#47A248",
    link: "https://www.mongodb.com",
  },
  flyway: {
    title: "Flyway",
    component: FlywayIcon,
    category: "data",
    color: "#CC0200",
    link: "https://www.red-gate.com/products/flyway",
  },
  minio: {
    title: "MinIO",
    component: MinioIcon,
    category: "data",
    color: "#C72E49",
    link: "https://min.io",
  },
  docker: {
    title: "Docker",
    component: DockerIcon,
    category: "infrastructure",
    color: "#6172FF",
    link: "https://www.docker.com",
  },
  linux: {
    title: "Linux",
    component: LinuxIcon,
    category: "infrastructure",
    color: "#FCC624",
    link: "https://www.kernel.org",
  },
  kubernetes: {
    title: "Kubernetes",
    component: KubernetesIcon,
    category: "infrastructure",
    color: "#326CE5",
    link: "https://kubernetes.io",
  },
  grafana: {
    title: "Grafana",
    component: GrafanaIcon,
    category: "infrastructure",
    color: "#F46800",
    link: "https://grafana.com",
  },
  react: {
    title: "React",
    component: ReactIcon,
    category: "frontend",
    color: "#61DAFB",
    link: "https://react.dev",
  },
  "next-js": {
    title: "Next.js",
    component: NextJsIcon,
    category: "frontend",
    color: "#000000",
    link: "https://nextjs.org",
  },
  typescript: {
    title: "TypeScript",
    component: TypescriptIcon,
    category: "frontend",
    color: "#3178C6",
    link: "https://www.typescriptlang.org",
  },
  "tailwind-css": {
    title: "Tailwind CSS",
    component: TailwindCssIcon,
    category: "frontend",
    color: "#06B6D4",
    link: "https://tailwindcss.com",
  },
  mikrotik: {
    title: "MikroTik",
    component: MikrotikIcon,
    category: "security",
    color: "#293239",
    link: "https://mikrotik.com",
  },
  cisco: {
    title: "Cisco",
    component: CiscoIcon,
    category: "security",
    color: "#1BA0D7",
    link: "https://www.cisco.com",
  },
  git: {
    title: "Git",
    component: GitIcon,
    category: "tools",
    color: "#F03C2E",
    link: "https://git-scm.com",
  },
  github: {
    title: "GitHub",
    component: GithubIcon,
    category: "tools",
    color: "#181717",
    link: "https://github.com",
  },
  valkey: {
    title: "Valkey",
    component: ValkeyIcon,
    category: "data",
    color: "#6983FF",
    link: "https://valkey.io",
  },
  zabbix: {
    title: "Zabbix",
    component: ZabbixIcon,
    category: "infrastructure",
    color: "#D40000",
    link: "https://www.zabbix.com",
  },
  "amazon-sqs": {
    title: "Amazon SQS",
    component: AmazonSqsIcon,
    category: "messaging",
    color: "#FF4F8B",
    link: "https://aws.amazon.com/sqs",
  },
  mail: {
    title: "E-mail",
    component: MailIcon,
    category: "social",
    color: "#C0221E",
    link: "https://www.ietf.org/rfc/rfc5322.txt",
  },
  linkedin: {
    title: "LinkedIn",
    component: LinkedinIcon,
    category: "social",
    color: "#0A66C2",
    link: "https://www.linkedin.com",
  },
} as const satisfies Record<string, IconMetadata>;

export type IconName = keyof typeof iconRegistry;

export const iconNames = Object.keys(iconRegistry) as IconName[];

export function getIcon(name: IconName): IconMetadata {
  return iconRegistry[name];
}

export function getIconsByCategory(category: IconCategory): IconName[] {
  return iconNames.filter((name) => iconRegistry[name].category === category);
}
