import {
  Building2,
  Cpu,
  Database,
  Layers,
  Layout as LayoutIcon,
  Server,
  Wrench,
} from 'lucide-react';

export function ServiceIcon({ iconKey, className = 'w-5 h-5' }: { iconKey: string; className?: string }) {
  switch (iconKey) {
    case 'server':
      return <Server className={className} />;
    case 'layout':
      return <LayoutIcon className={className} />;
    case 'building':
      return <Building2 className={className} />;
    case 'database':
      return <Database className={className} />;
    case 'wrench':
      return <Wrench className={className} />;
    case 'cpu':
      return <Cpu className={className} />;
    default:
      return <Layers className={className} />;
  }
}
