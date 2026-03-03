"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import Link from "next/link";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import FeatureCardNineteen from "@/components/sections/feature/FeatureCardNineteen";
import ProductCardOne from "@/components/sections/product/ProductCardOne";
import SocialProofOne from "@/components/sections/socialProof/SocialProofOne";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";

const navItems = [
  { name: "Features", id: "features" },
  { name: "Pricing", id: "pricing" },
  { name: "How It Works", id: "how-it-works" },
  { name: "Blog", id: "blog" },
  { name: "Contact", id: "contact" },
];

export default function FeaturesPage() {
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

      <div id="features" data-section="features">
        <FeatureCardNineteen
          title="Our Core Features in Detail"
          description="Discover the powerful tools that make LinkBase the ultimate creator platform."
          tag="Deep Dive"
          features={[
            {
              id: 1,
              tag: "Smart Links",
              title: "Auto-Content Sync",
              subtitle: "Your latest content automatically updates",
              description:
                "Connect YouTube, Instagram, TikTok, Spotify, or blogs. Your bio link stays fresh with the latest content. No manual updates needed. Just set it once and forget it. Our AI keeps your profile current 24/7.",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUyh1ASeUb7s2EmMrRoOeGAvW/illustration-showing-automated-workflow--1772524689954-b2b38655.png?_wi=2",
            },
            {
              id: 2,
              tag: "E-Commerce",
              title: "Built-In Store",
              subtitle: "Sell digital products, courses, and services directly",
              description:
                "No need for separate platforms. Sell presets, ebooks, courses, physical products, or offer coaching sessions. Accept payments via UPI, cards, and net banking. Get paid instantly with secure transactions.",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUyh1ASeUb7s2EmMrRoOeGAvW/e-commerce-store-builder-interface-showi-1772524690086-2ee4dfa5.png?_wi=2",
            },
            {
              id: 3,
              tag: "Analytics",
              title: "Deep Insights",
              subtitle: "Know exactly what's working",
              description:
                "See which links get the most clicks, which visitors convert to buyers, traffic source breakdown, and revenue per link. Make data-driven decisions to grow faster and optimize your strategy.",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUyh1ASeUb7s2EmMrRoOeGAvW/analytics-dashboard-showing-charts-metri-1772524690045-8eb97785.png?_wi=2",
            },
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          buttonAnimation="opacity"
          mediaAnimation="blur-reveal"
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardOne
          title="Feature Highlights"
          description="Explore what you can accomplish with LinkBase's comprehensive feature set."
          tag="Capabilities"
          products={[
            {
              id: "1",
              name: "Lightroom Presets",
              price: "₹299",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUyh1ASeUb7s2EmMrRoOeGAvW/professional-preview-of-a-lightroom-phot-1772524690075-dc770ea2.png?_wi=2",
            },
            {
              id: "2",
              name: "Online Course",
              price: "₹1,999",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUyh1ASeUb7s2EmMrRoOeGAvW/online-course-thumbnail-showing-video-pl-1772524689994-fe699ca0.png?_wi=2",
            },
            {
              id: "3",
              name: "1:1 Coaching",
              price: "₹5,000",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUyh1ASeUb7s2EmMrRoOeGAvW/1-1-coaching-or-consultation-service-int-1772524690008-ca2b8e32.png?_wi=2",
            },
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="integrations" data-section="integrations">
        <SocialProofOne
          title="Integrated with Platforms You Love"
          description="LinkBase seamlessly works with all major creator platforms and tools."
          tag="Integrations"
          textboxLayout="default"
          useInvertedBackground={false}
          names={[
            "Instagram",
            "YouTube",
            "TikTok",
            "Twitter",
            "LinkedIn",
            "Spotify",
            "Substack",
            "Twitch",
          ]}
          logos={[
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUyh1ASeUb7s2EmMrRoOeGAvW/instagram-logo-icon-modern-clean-design--1772524689446-69b3ce6e.png",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUyh1ASeUb7s2EmMrRoOeGAvW/youtube-logo-icon-modern-professional-de-1772524689487-26e219f2.png",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUyh1ASeUb7s2EmMrRoOeGAvW/tiktok-logo-icon-modern-trendy-design-su-1772524689751-f5a356eb.png",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUyh1ASeUb7s2EmMrRoOeGAvW/twitter-x-logo-icon-modern-clean-design--1772524689725-ed3a0d05.png",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUyh1ASeUb7s2EmMrRoOeGAvW/linkedin-logo-icon-professional-design-s-1772524689763-96878fa4.png",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUyh1ASeUb7s2EmMrRoOeGAvW/notion-logo-icon-modern-minimalist-desig-1772524689794-4b9bf07b.png",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUyh1ASeUb7s2EmMrRoOeGAvW/figma-logo-icon-modern-design-tool-icon--1772524689841-06e0ee5d.png",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AQUyh1ASeUb7s2EmMrRoOeGAvW/stripe-logo-icon-payment-platform-icon-s-1772524689557-53cb883a.png",
          ]}
          speed={40}
          showCard={true}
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