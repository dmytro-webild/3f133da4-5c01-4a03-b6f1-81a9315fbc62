"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import Link from "next/link";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import ContactSplit from "@/components/sections/contact/ContactSplit";
import FaqSplitText from "@/components/sections/faq/FaqSplitText";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";

const navItems = [
  { name: "Features", id: "features" },
  { name: "Pricing", id: "pricing" },
  { name: "How It Works", id: "how-it-works" },
  { name: "Blog", id: "blog" },
  { name: "Contact", id: "contact" },
];

export default function ContactPage() {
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

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Newsletter"
          title="Stay Updated With Creator Tips"
          description="Get weekly insights on growing your audience, selling more, and making more money from your bio link. Join 10,000+ creators already on our newsletter."
          tagAnimation="opacity"
          background={{ variant: "sparkles-gradient" }}
          useInvertedBackground={false}
          mediaAnimation="blur-reveal"
          mediaPosition="right"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUyh1ASeUb7s2EmMrRoOeGAvW/a-modern-clean-creator-dashboard-interfa-1772524690173-8bfe8cde.png?_wi=2"
          inputPlaceholder="your@email.com"
          buttonText="Subscribe Free"
          termsText="We respect your inbox. Unsubscribe anytime. No spam, just helpful tips for creators."
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Got Questions? We've Got Answers."
          sideDescription="Everything you need to know about LinkBase, explained clearly."
          textPosition="left"
          useInvertedBackground={false}
          animationType="smooth"
          faqs={[
            {
              id: "1",
              title: "Can I import my existing links from Linktree or LinkPlease?",
              content:
                "Yes! LinkBase has a one-click import feature. Just enter your current Linktree or LinkPlease URL, and we'll automatically import all your links, bio, profile picture, and colors. Takes about 30 seconds. You can then make any tweaks you want.",
            },
            {
              id: "2",
              title: "How much can I earn selling products on LinkBase?",
              content:
                "There's no limit. LinkBase takes a 3-5% platform fee (depending on your plan) plus payment processor fees (2% for UPI/cards via Razorpay). Everything else is yours to keep. Creators are currently earning from ₹500 to ₹500,000+ per month.",
            },
            {
              id: "3",
              title: "Can I use my own domain?",
              content:
                "Yes! Pro and Business plans get custom domain support. You can use yourname.com or any domain you own. We'll handle SSL certificates and DNS setup for you automatically.",
            },
            {
              id: "4",
              title: "What if I'm on the free plan and want to upgrade?",
              content:
                "Upgrade anytime, no questions asked. All your data (links, products, contacts, analytics) transfers instantly to your new plan. If you're mid-month, we'll pro-rate the charges.",
            },
            {
              id: "5",
              title: "How does the auto-content sync work?",
              content:
                "Connect your YouTube channel, Instagram account, podcast RSS feed, or blog. LinkBase will automatically fetch your latest content and display it on your bio page. It refreshes every 6 hours, so your page always shows fresh content. Manual refresh is also available anytime.",
            },
            {
              id: "6",
              title: "Is my customer data safe?",
              content:
                "Yes. All data is encrypted, stored securely on enterprise-grade servers (Supabase), and backed up daily. We're GDPR compliant and comply with all Indian data protection laws. You maintain full ownership of all customer data. No selling or sharing data, ever.",
            },
          ]}
          faqsAnimation="blur-reveal"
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