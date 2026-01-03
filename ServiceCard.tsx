import { ReactNode } from 'react';

interface ServiceCardProps {
  title: string;
  description: string;
  icon?: ReactNode;
}

/**
 * Petit encart décrivant un service ou une spécialité. Un icône optionnel peut être passé.
 */
export default function ServiceCard({ title, description, icon }: ServiceCardProps) {
  return (
    <div className="flex items-start space-x-4 rounded-lg border border-accent-light bg-secondary p-4 shadow-sm hover:shadow-md transition-shadow">
      {icon && <div className="text-accent mt-1">{icon}</div>}
      <div>
        <h4 className="font-heading text-lg text-primary-dark mb-1">{title}</h4>
        <p className="text-sm text-muted leading-relaxed">{description}</p>
      </div>
    </div>
  );
}