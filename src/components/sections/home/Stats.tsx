'use client';

import { TrendingUp, Users, Award, Zap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const DEFAULT_STATS = {
  badge: 'Trusted by Marketing Teams',
  title: 'Proven results that drive growth',
  description:
    "Join thousands of marketing teams who have transformed their workflows and boosted ROI with FlowAI's intelligent automation platform.",
  stats: [
    {
      icon: 'Users',
      value: '25K+',
      label: 'Marketing Teams',
      description: 'Automating workflows daily',
    },
    {
      icon: 'TrendingUp',
      value: '4.8/5',
      label: 'Platform Rating',
      description: 'Across all review platforms',
    },
    {
      icon: 'Award',
      value: '500+',
      label: 'Integrations',
      description: 'Connect your entire stack',
    },
    {
      icon: 'Zap',
      value: '3x',
      label: 'Faster Setup',
      description: 'No-code automation builder',
    },
  ],
} as const;

type StatsProps = Partial<typeof DEFAULT_STATS>;

const iconMap = {
  TrendingUp,
  Users,
  Award,
  Zap,
};

export default function Stats(props: StatsProps) {
  const config = { ...DEFAULT_STATS, ...props };

  return (
    <section id="stats" className="relative overflow-hidden bg-muted/30 py-20 sm:py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">
            <TrendingUp className="size-4" />
            <span data-editable="badge">{config.badge}</span>
          </div>

          <h2
            className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
            data-editable="title"
          >
            {config.title}
          </h2>

          <p className="mt-4 text-lg text-muted-foreground" data-editable="description">
            {config.description}
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {config.stats.map((stat, idx) => {
            const Icon = iconMap[stat.icon as keyof typeof iconMap];

            return (
              <Card key={idx} className="group transition-all hover:shadow-md">
                <CardContent className="p-6 text-center">
                  <div className="mb-4 inline-flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-6" />
                  </div>

                  <div
                    className="text-4xl font-bold sm:text-5xl"
                    data-editable={`stats[${idx}].value`}
                  >
                    {stat.value}
                  </div>

                  <div className="mt-2 text-lg font-semibold" data-editable={`stats[${idx}].label`}>
                    {stat.label}
                  </div>

                  <p
                    className="mt-1 text-sm text-muted-foreground"
                    data-editable={`stats[${idx}].description`}
                  >
                    {stat.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
