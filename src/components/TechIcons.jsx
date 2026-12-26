import {
  Braces,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Figma,
  FolderGit2,
  Globe,
  Layers,
  Server,
  Terminal,
  Triangle,
  Zap,
} from 'lucide-react';

const ICON_MAP = {
  Java: Cpu,
  'HTML / CSS / JavaScript': FileCode2,
  'C#': Braces,
  'C++': Code2,
  SQL: Database,
  JavaScript: Zap,
  React: Layers,
  Vite: Zap,
  'Tailwind CSS': Globe,
  'Node.js': Server,
  Supabase: Database,
  Neon: Database,
  MySQL: Database,
  GitHub: FolderGit2,
  Figma: Figma,
  Vercel: Triangle,
  Render: Server,
  'VS Code': Terminal,
  'Visual Studio': Code2,
  'MySQL Workbench': Database,
  'Apache NetBeans': Cpu,
};

export default function TechIcon({ name, className = 'h-4 w-4' }) {
  const Icon = ICON_MAP[name] || Code2;
  return <Icon className={className} aria-hidden="true" />;
}
