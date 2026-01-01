'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Clock, CreditCard, Zap } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { useState } from 'react';

const DEFAULT_CALLTOACTION = {
  headline: 'Ready to Transform Your Invoicing?',
  subheadline: "Join thousands of businesses who've streamlined their billing with InvoiceFlow",
  description:
    'Stop wasting time on manual invoicing. Start getting paid faster with professional invoices, automated reminders, and powerful analytics.',
  primaryCtaText: 'Start Free Trial',
  primaryCtaHref: '/signup',
  secondaryCtaText: 'Watch Demo',
  secondaryCtaHref: '/demo',
  trialBadgeText: '14-Day Free Trial',
  noCreditCardText: 'No Credit Card Required',
  benefits: ['Setup in 5 minutes', 'Get paid 3x faster', 'Cancel anytime'],
  urgencyText: 'Join 10,000+ businesses already using InvoiceFlow',
  guaranteeText: '30-day money-back guarantee',
} as const;

type CallToActionProps = Partial<typeof DEFAULT_CALLTOACTION>;

export default function CallToAction(props: CallToActionProps) {
  const config = { ...DEFAULT_CALLTOACTION, ...props };
  const navigate = useSmartNavigation();
  const [isHovered, setIsHovered] = useState(false);

  const handlePrimaryClick = () => {
    navigate(config.primaryCtaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section
      id="calltoaction"
      className="relative bg-gradient-to-br from-primary/5 via-accent/10 to-primary/5 py-24 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <Card className="max-w-4xl mx-auto bg-card/80 backdrop-blur-sm border-border/50 shadow-2xl">
          <CardContent className="p-8 sm:p-12 lg:p-16 text-center">
            {/* Trial Badge */}
            <div className="flex justify-center mb-6">
              <Badge
                variant="secondary"
                className="bg-primary/10 text-primary border-primary/20 px-4 py-2 text-sm font-medium"
              >
                <Clock className="h-4 w-4 mr-2" />
                <span data-editable="trialBadgeText">{config.trialBadgeText}</span>
              </Badge>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 leading-tight">
              <span data-editable="headline">{config.headline}</span>
            </h2>

            {/* Subheadline */}
            <p className="text-xl sm:text-2xl text-muted-foreground mb-6 font-medium">
              <span data-editable="subheadline">{config.subheadline}</span>
            </p>

            {/* Description */}
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              <span data-editable="description">{config.description}</span>
            </p>

            {/* Benefits */}
            <div className="flex flex-wrap justify-center gap-6 mb-10">
              {config.benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-center text-foreground">
                  <Zap className="h-5 w-5 text-primary mr-2 flex-shrink-0" />
                  <span
                    className="text-sm sm:text-base font-medium"
                    data-editable={`benefits[${idx}]`}
                  >
                    {benefit}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl group"
                onClick={handlePrimaryClick}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                data-editable-href="primaryCtaHref"
                data-href={config.primaryCtaHref}
              >
                <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
                <ArrowRight
                  className={`ml-2 h-5 w-5 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`}
                />
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="border-border hover:bg-accent hover:text-accent-foreground px-8 py-4 text-lg font-medium transition-all duration-300"
                onClick={handleSecondaryClick}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
              >
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center justify-center">
                <CreditCard className="h-4 w-4 mr-2 text-muted-foreground" />
                <span data-editable="noCreditCardText">{config.noCreditCardText}</span>
              </div>

              <p className="font-medium text-foreground">
                <span data-editable="urgencyText">{config.urgencyText}</span>
              </p>

              <p className="text-xs">
                <span data-editable="guaranteeText">{config.guaranteeText}</span>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl" />
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-accent/10 rounded-full blur-xl" />
    </section>
  );
}
