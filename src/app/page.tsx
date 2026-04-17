"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import { Moon, RotateCw, Smartphone, Sparkles, Timer, Video, Volume2 } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="small"
        sizing="largeSmall"
        background="noise"
        cardStyle="soft-shadow"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Shop",
          id: "product-variants",
        },
        {
          name: "Features",
          id: "benefits",
        },
        {
          name: "Reviews",
          id: "reviews",
        },
      ]}
      brandName="Astronova"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "sparkles-gradient",
      }}
      title="Astronova™ – Transform Your Room Into a Galaxy 🌌"
      description="Turn any space into a relaxing starry sky in seconds. Now only €25,99 instead of €35,99."
      kpis={[
        {
          value: "15,000+",
          label: "Happy Sleepers",
        },
        {
          value: "4.9/5",
          label: "Rating",
        },
        {
          value: "Free",
          label: "Shipping",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "Get Yours Now",
          href: "#offer",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/splashing-color-powder_1252-686.jpg"
      imageAlt="galaxy projector room night"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/abstract-colorful-lights_23-2147960133.jpg",
          alt: "Abstract colorful lights",
        },
        {
          src: "http://img.b2bpic.net/free-photo/3d-render-tree-island-against-northern-lights-sky_1048-5963.jpg",
          alt: "3d render of a tree on island against northern lights sky",
        },
        {
          src: "http://img.b2bpic.net/free-photo/aesthetic-background-with-light-sunset-projector-lamp_53876-103680.jpg",
          alt: "Aesthetic background with light sunset projector lamp",
        },
        {
          src: "http://img.b2bpic.net/free-photo/aesthetic-background-with-abstract-sunset-projector-lamp_53876-108146.jpg",
          alt: "Aesthetic background with abstract sunset projector lamp",
        },
        {
          src: "http://img.b2bpic.net/free-photo/full-shot-mother-kid-with-book_23-2149212344.jpg",
          alt: "Full shot mother and kid with book",
        },
      ]}
      avatarText="Trusted by thousands"
      marqueeItems={[
        {
          type: "text-icon",
          text: "Ultra HD Nebula",
          icon: Sparkles,
        },
        {
          type: "text-icon",
          text: "Silent Motor",
          icon: Volume2,
        },
        {
          type: "text-icon",
          text: "Remote Control",
          icon: Smartphone,
        },
        {
          type: "text-icon",
          text: "360° Rotation",
          icon: RotateCw,
        },
        {
          type: "text-icon",
          text: "Timer Function",
          icon: Timer,
        },
      ]}
    />
  </div>

  <div id="problem" data-section="problem">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="The Issue"
      title="Your Nights Feel Boring?"
      description="After long days, your room feels dull and your mind won’t relax. You scroll endlessly, but nothing truly helps you unwind."
      subdescription="It's time to reclaim your rest."
      icon={Moon}
      imageSrc="http://img.b2bpic.net/free-photo/people-christmas-decorations-man-woman-red-sweater_1157-45288.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="solution" data-section="solution">
      <FeatureCardSix
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          title: "Relax instantly",
          description: "Fade away stress.",
          imageSrc: "http://img.b2bpic.net/free-photo/astral-wallpapers-composition-with-planet_23-2149687886.jpg",
        },
        {
          title: "Night ambiance",
          description: "Set the perfect mood.",
          imageSrc: "http://img.b2bpic.net/free-photo/bright-spots-turquoise-light_23-2147786105.jpg",
        },
        {
          title: "Magical stars",
          description: "Transform your reality.",
          imageSrc: "http://img.b2bpic.net/free-photo/desk-lamp-with-minimalist-monochrome-background_23-2150763364.jpg",
        },
      ]}
      title="Escape Into Your Own Galaxy ✨"
      description="Astronova projects a stunning starry sky directly into your room. Create a peaceful atmosphere that helps you relax, sleep, and enjoy your space."
    />
  </div>

  <div id="product-variants" data-section="product-variants">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "v1",
          name: "Galaxy Pattern",
          price: "€25,99",
          imageSrc: "http://img.b2bpic.net/free-photo/blurred-prism-lights-top-view_23-2148771723.jpg",
        },
        {
          id: "v2",
          name: "Starry Sky",
          price: "€25,99",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-standing-universe-texture-projection_23-2149512110.jpg",
        },
        {
          id: "v3",
          name: "Saturn Pattern",
          price: "€25,99",
          imageSrc: "http://img.b2bpic.net/free-photo/solar-system-planet-collage_23-2150188968.jpg",
        },
      ]}
      title="Choose Your Galaxy 🌠"
      description="Pick the universe that fits your vibe."
    />
  </div>

  <div id="benefits" data-section="benefits">
      <MetricCardTwo
      textboxLayout="split"
      gridVariant="bento-grid"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "100%",
          description: "Instant Room Transformation",
        },
        {
          id: "m2",
          value: "95%",
          description: "Reduces Stress & Anxiety",
        },
        {
          id: "m3",
          value: "Fast",
          description: "Plug & Play Setup",
        },
      ]}
      title="Why Astronova Is Different"
      description="Key benefits that make your night magical."
    />
  </div>

  <div id="demo" data-section="demo">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="Transformation"
      title="Watch The Transformation"
      description="See how your space changes from boring to breathtaking."
      subdescription="Before vs After impact."
      icon={Video}
      imageSrc="http://img.b2bpic.net/free-photo/woman-using-vr-glasses-bed_23-2147790402.jpg"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="offer" data-section="offer">
      <PricingCardOne
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      plans={[
        {
          id: "p1",
          badge: "Single",
          price: "€25,99",
          subtitle: "1x Projector",
          features: [
            "1 Galaxy Mode",
            "Free Shipping",
          ],
        },
        {
          id: "p2",
          badge: "Save 20%",
          price: "€44,99",
          subtitle: "2x Projectors",
          features: [
            "2 Galaxy Modes",
            "Free Shipping",
          ],
        },
        {
          id: "p3",
          badge: "Best Deal",
          price: "€59,99",
          subtitle: "3x Projectors",
          features: [
            "All Galaxy Modes",
            "Free Shipping",
          ],
        },
      ]}
      title="Limited Time Offer 🚀"
      description="Grab your deal today. Free shipping included."
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Lucas D.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-young-blond-woman-sitting-bedroom-with-notebook-pen-laughing-smiling_1258-281675.jpg",
        },
        {
          id: "2",
          name: "Sarah M.",
          imageSrc: "http://img.b2bpic.net/free-photo/pretty-student-girl-with-gathered-hair-make-up-relaxing-home-after-lectures-university-attractive-cheerful-young-woman-blue-dress-sitting-comfortable-couch-with-joyful-relaxed-smile_343059-2102.jpg",
        },
        {
          id: "3",
          name: "Enzo R.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-winter-morning_285396-1921.jpg",
        },
        {
          id: "4",
          name: "Alice T.",
          imageSrc: "http://img.b2bpic.net/free-photo/romantic-female-portrait-with-city-lights_158595-4516.jpg",
        },
        {
          id: "5",
          name: "Bob B.",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-woman-massaging-face-home_23-2150180373.jpg",
        },
      ]}
      cardTitle="Customers Love Astronova ⭐⭐⭐⭐⭐"
      cardTag="Reviews"
      cardAnimation="blur-reveal"
    />
  </div>

  <div id="guarantee" data-section="guarantee">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Full Refund",
        "Money Back",
        "30 Days Trial",
        "Risk Free",
        "Customer First",
        "Certified",
        "Quality Assured",
      ]}
      title="30-Day Risk-Free Guarantee"
      description="Try Astronova for 30 days. If you’re not satisfied, get a full refund."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "How long is shipping?",
          content: "5–10 business days.",
        },
        {
          id: "f2",
          title: "Is it easy to use?",
          content: "Yes, just plug it in and enjoy.",
        },
        {
          id: "f3",
          title: "Is it safe?",
          content: "100% safe and certified.",
        },
        {
          id: "f4",
          title: "Can I choose the projection style?",
          content: "Yes, choose between 3 galaxy modes.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Everything you need to know."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="final-cta" data-section="final-cta">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Bring The Galaxy To Your Room 🌌"
      description="Selling fast, limited stock. Grab yours today."
      inputs={[
        {
          name: "email",
          type: "email",
          placeholder: "Enter your email",
          required: true,
        },
        {
          name: "address",
          type: "text",
          placeholder: "Shipping address",
          required: true,
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/abstract-smoke-soundwaves_23-2148227227.jpg"
      buttonText="Buy Now"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Customer Support",
          items: [
            {
              label: "Contact Us",
              href: "mailto:support@astronova.com",
            },
            {
              label: "Shipping Policy",
              href: "#shipping",
            },
            {
              label: "Refund Policy",
              href: "#refund",
            },
          ],
        },
      ]}
      logoText="Astronova"
      copyrightText="© 2025 Astronova"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
