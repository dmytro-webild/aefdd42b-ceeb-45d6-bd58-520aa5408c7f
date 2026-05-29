"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import MediaAbout from '@/components/sections/about/MediaAbout';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import { BarChart, Bell, Instagram, Linkedin, Sparkles, Target, Twitter } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="large"
        background="circleGradient"
        cardStyle="solid"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Metrics",
          id: "#metrics",
        },
        {
          name: "Trust",
          id: "#social-proof",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      button={{
        text: "Download Now",
        href: "#download",
      }}
      brandName="HabitFlow"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCentered
      background={{
        variant: "sparkles-gradient",
      }}
      title="Master Your Habits, Transform Your Life."
      description="HabitFlow helps you build and maintain positive habits with an intuitive and powerful mobile app. Track your progress, stay motivated, and achieve your goals effortlessly."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/thoughtful-blond-business-woman-sitting-couch_23-2148095700.jpg",
          alt: "User 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-young-female-dentist-dentistry-concept-dental-treatment_169016-66975.jpg",
          alt: "User 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiley-tattoo-artist-indoors-side-view_23-2149445974.jpg",
          alt: "User 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-model-posing_23-2149154619.jpg",
          alt: "User 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-portrait-stylish-pretty-young-woman-look-professional-cross-hands-chest-smiling-confident-camera-wear-glasses-standing-near-reception-office-hall-discuss-business_197531-22165.jpg",
          alt: "New User Avatar",
        },
      ]}
      avatarText="Join 500,000+ habit builders!"
      buttons={[
        {
          text: "Download on the App Store",
          href: "#download",
        },
        {
          text: "Get it on Google Play",
          href: "#download",
        },
      ]}
      buttonAnimation="slide-up"
      marqueeItems={[
        {
          type: "text-icon",
          text: "Set Your Goals",
          icon: Target,
        },
        {
          type: "text",
          text: "Track Daily Progress",
        },
        {
          type: "text-icon",
          text: "Get Smart Reminders",
          icon: Bell,
        },
        {
          type: "text-icon",
          text: "Visualize Your Growth",
          icon: BarChart,
        },
        {
          type: "text-icon",
          text: "Celebrate Achievements",
          icon: Sparkles,
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      features={[
        {
          title: "Daily Tracking Simplified",
          description: "Effortlessly log your habits each day with a clean, intuitive interface. Stay on top of your streaks and progress.",
          imageSrc: "http://img.b2bpic.net/free-photo/mystical-numerology-scene_52683-107763.jpg",
          imageAlt: "Daily Tracking Icon",
        },
        {
          title: "Insightful Progress Visualization",
          description: "See your growth over time with beautiful charts and graphs. Understand your patterns and celebrate your achievements.",
          imageSrc: "http://img.b2bpic.net/free-photo/computer-dark-room-with-graphs-screen_169016-57447.jpg",
          imageAlt: "Progress Visualization Icon",
        },
        {
          title: "Personalized Reminder System",
          description: "Never miss a habit with smart, customizable reminders. Get prompts exactly when you need them to stay consistent.",
          imageSrc: "http://img.b2bpic.net/free-photo/red-lights-check-icon_53876-64698.jpg",
          imageAlt: "Personalized Reminders Icon",
        },
      ]}
      title="Core Features Designed for Your Success"
      description="HabitFlow combines powerful tools with a user-friendly interface to make habit building simple and effective."
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={false}
      title="Your Journey to Better Habits Starts Here"
      description="HabitFlow is more than just a tracker; it's your personal guide to sustainable self-improvement. Our app provides the structure and motivation you need to turn your aspirations into consistent actions."
      imageSrc="http://img.b2bpic.net/free-photo/luxurious-boardroom-space-within-multinational-company-used-meetings_482257-124520.jpg"
      imageAlt="HabitFlow mobile app screenshot"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "metric-1",
          value: "90%",
          title: "Habit Completion Rate",
          description: "Users who consistently achieve their daily goals.",
          imageSrc: "http://img.b2bpic.net/free-vector/hand-drawn-flat-design-gamification-illustration_23-2149279407.jpg",
          imageAlt: "Task Completion Illustration",
        },
        {
          id: "metric-2",
          value: "200+",
          title: "Days Streaked",
          description: "Average longest habit streak maintained by our users.",
          imageSrc: "http://img.b2bpic.net/free-photo/arrow-symbol-illustrated_23-2151909738.jpg",
          imageAlt: "Habit Growth Illustration",
        },
        {
          id: "metric-3",
          value: "4.8/5",
          title: "App Store Rating",
          description: "Rated excellent by our growing community of users.",
          imageSrc: "http://img.b2bpic.net/free-photo/door-leading-magical-world_23-2151038248.jpg",
          imageAlt: "App User Community Illustration",
        },
      ]}
      title="Real Results, Real Impact"
      description="See how HabitFlow is making a difference in the lives of thousands."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "TechCrunch",
        "Forbes",
        "Wired",
        "Lifehacker",
        "The Verge",
        "Gizmodo",
        "Mashable",
      ]}
      title="Trusted by Leading Publications"
      description="HabitFlow has been featured and recommended by top tech and lifestyle media."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "faq-1",
          title: "What makes HabitFlow different?",
          content: "HabitFlow focuses on a minimalist design and powerful analytics to provide a distraction-free environment for building and tracking habits effectively.",
        },
        {
          id: "faq-2",
          title: "Is HabitFlow free to use?",
          content: "HabitFlow offers a robust free version with core features. A premium subscription unlocks advanced analytics, unlimited habits, and custom themes.",
        },
        {
          id: "faq-3",
          title: "What platforms is HabitFlow available on?",
          content: "HabitFlow is available on both iOS and Android devices, ensuring you can track your habits no matter your smartphone.",
        },
        {
          id: "faq-4",
          title: "Can I sync HabitFlow across devices?",
          content: "Yes, your HabitFlow data automatically syncs across all your logged-in devices, so your progress is always up-to-date.",
        },
        {
          id: "faq-5",
          title: "How do I get started with HabitFlow?",
          content: "Simply download the app from your preferred app store, create an account, and start adding your first habits. Our onboarding guides you through the process.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find quick answers to the most common questions about HabitFlow."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Get in Touch"
      description="Have questions or need support? Fill out the form below and our team will get back to you."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Your Message",
        rows: 5,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/serious-businessman-headset-using-laptop_74855-3069.jpg"
      imageAlt="Digital communication network abstract"
      mediaAnimation="opacity"
      mediaPosition="right"
      buttonText="Send Message"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="HabitFlow"
      copyrightText="© 2024 HabitFlow. All rights reserved."
      socialLinks={[
        {
          icon: Twitter,
          href: "#",
          ariaLabel: "Twitter",
        },
        {
          icon: Instagram,
          href: "#",
          ariaLabel: "Instagram",
        },
        {
          icon: Linkedin,
          href: "#",
          ariaLabel: "LinkedIn",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
