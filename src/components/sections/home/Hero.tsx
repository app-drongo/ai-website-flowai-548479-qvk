'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  ArrowRight,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
  Shield,
  Award,
  Globe,
  Activity,
  Play,
  Pause,
} from 'lucide-react';
import { useEffect, useState, useRef } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  badge: 'Trusted by 10,000+ marketing teams worldwide',
  preTitle: 'AI-Powered Workflow Automation',
  title: 'Automate Your Marketing Workflows with',
  titleHighlight: 'FlowAI Intelligence',
  description:
    'FlowAI empowers marketing teams to save 10+ hours per week with intelligent workflow automation. No-code setup, 500+ integrations, and AI-powered suggestions that deliver measurable ROI.',
  primaryCTA: 'Start Free 14-Day Trial',
  secondaryCTA: 'View Demo',
  tertiaryLink: 'Watch Product Tour',
  primaryCTAHref: '/trial',
  secondaryCTAHref: '/demo',
  tertiaryLinkHref: '/tour',
  showMetricCards: true,
  showTrustBadges: true,
  showSpotlightEffect: true,
  animateOnLoad: true,
  showVideoBackground: true,
  videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  videoPoster: '',
  metricsData: [
    {
      icon: 'trending-up',
      label: 'Time Saved',
      value: '10+ hrs',
      subtext: 'Per week/team',
      color: 'emerald',
    },
    {
      icon: 'users',
      label: 'Active Teams',
      value: '10K+',
      subtext: 'Marketing pros',
      color: 'green',
    },
    {
      icon: 'zap',
      label: 'Integrations',
      value: '500+',
      subtext: 'Native connectors',
      color: 'emerald',
    },
    {
      icon: 'shield',
      label: 'Rating',
      value: '4.8/5',
      subtext: 'Across platforms',
      color: 'green',
    },
  ],
  trustBadges: [
    { text: 'No-Code Setup', icon: 'zap' },
    { text: '500+ Integrations', icon: 'globe' },
    { text: 'AI-Powered', icon: 'sparkles' },
    { text: '4.8/5 Rating', icon: 'award' },
  ],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isAnimated, setIsAnimated] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (config.animateOnLoad) {
      setTimeout(() => setIsAnimated(true), 100);
    }

    if (config.showSpotlightEffect) {
      const handleMouseMove = (e: MouseEvent) => {
        setMousePosition({ x: e.clientX, y: e.clientY });
      };
      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }
  }, [config.animateOnLoad, config.showSpotlightEffect]);

  const toggleVideo = () => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsVideoPlaying(!isVideoPlaying);
    }
  };

  const getIcon = (iconName: string) => {
    const icons: Record<string, any> = {
      'trending-up': TrendingUp,
      users: Users,
      zap: Zap,
      shield: Shield,
      award: Award,
      activity: Activity,
      globe: Globe,
      sparkles: Sparkles,
    };
    return icons[iconName] || Sparkles;
  };

  const getColorClasses = (color: string) => {
    const colors: Record<string, string> = {
      emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      green: 'bg-green-500/10 text-green-400 border-green-500/20',
    };
    return colors[color] || colors.green;
  };

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden bg-black">
      {/* Video Background */}
      {config.showVideoBackground && (
        <div className="absolute inset-0 z-0">
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            poster={config.videoPoster}
            className="h-full w-full object-cover opacity-30"
          >
            <source src={config.videoUrl} type="video/mp4" />
          </video>

          {/* Video Controls */}
          <button
            onClick={toggleVideo}
            className="absolute bottom-4 right-4 z-10 rounded-full bg-black/50 p-2 text-white backdrop-blur-sm transition-all hover:bg-black/70"
            aria-label={isVideoPlaying ? 'Pause video' : 'Play video'}
          >
            {isVideoPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
        </div>
      )}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60 z-10" />

      {/* Green Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-emerald-500/5 to-black z-20" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,theme(colors.green.500)_0%,transparent_50%)] opacity-20 z-20" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,theme(colors.emerald.500)_0%,transparent_50%)] opacity-20 z-20" />

      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,theme(colors.green.500/0.1)_1px,transparent_1px),linear-gradient(to_bottom,theme(colors.green.500/0.1)_1px,transparent_1px)] [background-size:4rem_4rem] [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black_70%)] z-20" />

      {/* Spotlight Effect */}
      {config.showSpotlightEffect && (
        <div
          className="pointer-events-none absolute inset-0 opacity-30 transition-opacity duration-300 z-30"
          style={{
            background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(34, 197, 94, 0.15), transparent 40%)`,
          }}
        />
      )}

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 z-40">
        <div className="flex min-h-screen flex-col items-center justify-center py-20 text-center">
          {/* Badge */}
          <div
            className={`mb-8 inline-flex transition-all duration-700 ${
              isAnimated ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            <div className="group flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2 backdrop-blur-sm transition-all hover:border-green-500/30 hover:bg-green-500/20">
              <Sparkles className="h-4 w-4 text-green-400 animate-pulse" />
              <span data-editable="badge" className="text-sm font-medium text-white">
                {config.badge}
              </span>
            </div>
          </div>

          {/* Pre-title */}
          <div
            className={`mb-4 transition-all duration-700 delay-100 ${
              isAnimated ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            <span
              data-editable="preTitle"
              className="text-sm font-semibold uppercase tracking-wider text-green-400"
            >
              {config.preTitle}
            </span>
          </div>

          {/* Main Title */}
          <h1
            className={`max-w-5xl text-5xl font-bold tracking-tight transition-all duration-700 delay-200 sm:text-6xl lg:text-7xl ${
              isAnimated ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            <span data-editable="title" className="text-white">
              {config.title}{' '}
            </span>
            <span className="relative inline-block">
              <span
                data-editable="titleHighlight"
                className="bg-gradient-to-r from-green-400 via-emerald-400 to-green-300 bg-clip-text text-transparent"
              >
                {config.titleHighlight}
              </span>
              {/* Animated underline */}
              <span className="absolute -bottom-2 left-0 h-1 w-full bg-gradient-to-r from-green-400 to-emerald-400 opacity-50 blur-sm" />
            </span>
          </h1>

          {/* Description */}
          <p
            data-editable="description"
            className={`mt-6 max-w-3xl text-lg leading-relaxed text-gray-300 transition-all duration-700 delay-300 sm:text-xl ${
              isAnimated ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            {config.description}
          </p>

          {/* CTA Buttons */}
          <div
            className={`mt-10 flex flex-col items-center gap-4 transition-all duration-700 delay-400 sm:flex-row ${
              isAnimated ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            <Button
              size="lg"
              className="group relative overflow-hidden bg-green-600 px-8 text-base font-semibold text-white shadow-lg shadow-green-600/25 transition-all hover:bg-green-500 hover:shadow-xl hover:shadow-green-600/30"
              onClick={() => navigate(config.primaryCTAHref)}
              data-editable-href="primaryCTAHref"
              data-href={config.primaryCTAHref}
            >
              <span className="relative z-10 flex items-center">
                <span data-editable="primaryCTA">{config.primaryCTA}</span>
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </span>
              {/* Button shine effect */}
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-green-500/50 bg-black/50 px-8 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-black/70 hover:border-green-400"
              onClick={() => navigate(config.secondaryCTAHref)}
              data-editable-href="secondaryCTAHref"
              data-href={config.secondaryCTAHref}
            >
              <span data-editable="secondaryCTA">{config.secondaryCTA}</span>
            </Button>

            <button
              onClick={() => navigate(config.tertiaryLinkHref)}
              className="text-sm font-medium text-green-400 underline-offset-4 hover:underline"
              data-editable-href="tertiaryLinkHref"
              data-href={config.tertiaryLinkHref}
            >
              <span data-editable="tertiaryLink">{config.tertiaryLink}</span>
            </button>
          </div>

          {/* Trust Badges */}
          {config.showTrustBadges && (
            <div
              className={`mt-12 flex flex-wrap items-center justify-center gap-4 transition-all duration-700 delay-500 ${
                isAnimated ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            >
              {config.trustBadges.map((badge, idx) => {
                const Icon = getIcon(badge.icon);
                return (
                  <Badge
                    key={idx}
                    variant="outline"
                    className="flex items-center gap-2 border-green-500/50 bg-black/50 px-3 py-1.5 text-white backdrop-blur-sm"
                  >
                    <Icon className="h-3 w-3 text-green-400" />
                    <span className="text-xs font-medium">{badge.text}</span>
                  </Badge>
                );
              })}
            </div>
          )}

          {/* Floating Metric Cards */}
          {config.showMetricCards && (
            <div className="mt-20 grid w-full max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {config.metricsData.map((metric, idx) => {
                const Icon = getIcon(metric.icon);
                const colorClass = getColorClasses(metric.color);
                return (
                  <Card
                    key={idx}
                    className={`group relative overflow-hidden border border-green-500/20 bg-black/50 p-6 backdrop-blur-sm transition-all duration-700 hover:scale-105 hover:shadow-xl hover:shadow-green-500/20 ${
                      isAnimated ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                    }`}
                    style={{ transitionDelay: `${600 + idx * 100}ms` }}
                  >
                    {/* Card shimmer effect */}
                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-green-500/5 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />

                    <div className="relative">
                      <div className={`mb-3 inline-flex rounded-lg border p-2 ${colorClass}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="mb-1 text-xs font-medium uppercase tracking-wider text-gray-400">
                        {metric.label}
                      </div>
                      <div className="mb-1 text-3xl font-bold text-white">{metric.value}</div>
                      <div className="text-sm text-gray-300">{metric.subtext}</div>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
