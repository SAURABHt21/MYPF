import { ArrowRight, Database, Lock, Monitor, Server, Shield } from 'lucide-react';

export function EmsArchitectureDiagram() {
  const layers = [
    {
      title: 'Client Layer',
      subtitle: 'React.js SPA',
      details: 'Role-based UI dashboards for Super Admin, HR, Manager, and Employee',
      icon: Monitor,
    },
    {
      title: 'Security Gate',
      subtitle: 'Spring Security & JWT',
      details: 'Stateless token validation and role-based endpoint authorization',
      icon: Lock,
    },
    {
      title: 'API & Business Layer',
      subtitle: 'Spring Boot REST APIs',
      details: 'Controllers, DTO validation, services, and attendance/department logic',
      icon: Server,
    },
    {
      title: 'Persistence Layer',
      subtitle: 'Spring Data JPA & MySQL',
      details: 'Normalized tables, foreign key integrity, and Hibernate ORM mappings',
      icon: Database,
    },
  ];

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1119] p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            System Architecture Overview
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Layered request flow for the Employee Management System (in active development).
          </p>
        </div>
        <span className="text-xs text-slate-500 dark:text-slate-400 inline-flex items-center gap-1.5 whitespace-nowrap">
          <Shield className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
          Role-Based Access Control
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 pt-6">
        {layers.map((layer, index) => {
          const Icon = layer.icon;
          return (
            <div key={layer.title} className="relative flex flex-col">
              <div className="flex-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0A0E15] p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-9 h-9 rounded-lg bg-[#2563EB]/10 dark:bg-[#3B82F6]/15 flex items-center justify-center text-[#2563EB] dark:text-[#60A5FA]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    0{index + 1}
                  </span>
                </div>
                <p className="text-xs text-[#2563EB] dark:text-[#60A5FA] font-medium mb-1">
                  {layer.subtitle}
                </p>
                <h4 className="font-display text-base font-semibold text-slate-900 dark:text-white mb-2">
                  {layer.title}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {layer.details}
                </p>
              </div>
              {index < layers.length - 1 && (
                <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-white dark:bg-[#0D1119] border border-slate-200 dark:border-slate-700 items-center justify-center text-slate-400">
                  <ArrowRight className="w-3 h-3" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600 dark:text-slate-400">
        <span className="font-medium text-slate-900 dark:text-slate-200">Core Modules:</span>
        <span>Employees</span>
        <span aria-hidden="true">·</span>
        <span>Departments</span>
        <span aria-hidden="true">·</span>
        <span>Designations</span>
        <span aria-hidden="true">·</span>
        <span>Attendance</span>
        <span aria-hidden="true">·</span>
        <span>Role Permissions</span>
        <span aria-hidden="true">·</span>
        <span>Search & Filtering</span>
      </div>
    </div>
  );
}
