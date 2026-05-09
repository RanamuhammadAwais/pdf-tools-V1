import { Shield, LucideIcon } from 'lucide-react';

interface ToolLayoutProps {
  title: string;
  description: string;
  icon: LucideIcon;
  gradient: string;
  children: React.ReactNode;
}

export default function ToolLayout({ title, description, icon: Icon, gradient, children }: ToolLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100 py-10 md:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} shadow-lg`}>
            <Icon className="h-8 w-8 text-white" />
          </div>
          <h1 className="font-display text-3xl font-normal text-neutral-900 md:text-4xl">{title}</h1>
          <p className="mt-2 text-neutral-500 md:text-lg">{description}</p>
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
            <Shield className="h-3 w-3" />
            Files processed locally — never uploaded
          </div>
        </div>

        {/* Content */}
        <div className="rounded-2xl border border-neutral-100 bg-white p-6 shadow-sm md:p-8">
          {children}
        </div>
      </div>
    </div>
  );
}
