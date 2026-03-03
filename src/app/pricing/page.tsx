"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import Link from "next/link";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import PricingCardEight from "@/components/sections/pricing/PricingCardEight";
import AboutMetric from "@/components/sections/about/AboutMetric";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import { TrendingUp, ShoppingCart, Users, Mail } from "lucide-react";

const navItems = [
  { name: "Features", id: "features" },
  { name: "Pricing", id: "pricing" },
  { name: "How It Works", id: "how-it-works" },
  { name: "Blog", id: "blog" },
  { name: "Contact", id: "contact" },
];

export default function PricingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="largeSmallSizeMediumTitles"
      background="blurBottom"
      cardStyle="layered-gradient"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="solid"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="LinkBase"
          navItems={navItems}
          button={{ text: "Get Started Free", href: "/signup" }}
          className="rounded-full backdrop-blur-md"
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardEight
          title="Simple, Transparent Pricing"
          description="No hidden fees. Pay only for what you use. Cancel anytime and upgrade whenever you're ready."
          tag="Plans"
          plans={[
            {
              id: "free",
              badge: "Great to Start",
              badgeIcon: undefined,
              price: "Free",
              subtitle: "Perfect for testing",
              buttons: [{ text: "Get Started", href: "/signup" }],
              features: [
                "Unlimited links",
                "1 product",
                "100 contacts",
                "Basic analytics",
                "Powered by LinkBase branding",
              ],
            },
            {
              id: "pro",
              badge: "Most Popular",
              badgeIcon: undefined,
              price: "₹199/mo",
              subtitle: "For growing creators",
              buttons: [{ text: "Start Free Trial", href: "/signup" }],
              features: [
                "Unlimited links & products",
                "5,000 contacts",
                "90-day analytics",
                "All block types",
                "Custom domain",
                "Remove LinkBase branding",
              ],
            },
            {
              id: "business",
              badge: "For Teams",
              badgeIcon: undefined,
              price: "₹499/mo",
              subtitle: "For teams and agencies",
              buttons: [{ text: "Contact Sales", href: "/contact" }],
              features: [
                "Everything in Pro",
                "50,000 contacts",
                "Unlimited analytics",
                "Priority support",
                "Team collaboration",
                "White label option",
              ],
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <AboutMetric
          title="Why LinkBase Offers the Best Value for Creators"
          useInvertedBackground={false}
          metrics={[
            {
              icon: Users,
              label: "Active Creators",
              value: "50K+",
            },
            {
              icon: TrendingUp,
              label: "Average Revenue Increase",
              value: "3.5x",
            },
            {
              icon: ShoppingCart,
              label: "Products Sold",
              value: "2M+",
            },
            {
              icon: Mail,
              label: "Emails Sent",
              value: "100M+",
            },
          ]}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="LinkBase"
          leftLink={{ text: "Privacy Policy", href: "/privacy" }}
          rightLink={{ text: "Terms of Service", href: "/terms" }}
        />
      </div>
    </ThemeProvider>
  );
}