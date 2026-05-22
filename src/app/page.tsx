"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { Smartphone } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="mediumSizeLargeTitles"
        background="none"
        cardStyle="outline"
        primaryButtonStyle="flat"
        secondaryButtonStyle="glass"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Products",
          id: "products",
        },
        {
          name: "FAQ",
          id: "faq",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="TechShop"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlay
      title="Future of Online Shopping"
      description="Experience a seamless, secure, and intuitive e-commerce journey designed for the modern consumer."
      buttons={[
        {
          text: "Shop Now",
          href: "#products",
        },
        {
          text: "Learn More",
          href: "#about",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/high-angle-arrangement-with-vr-glasses_23-2148847752.jpg?_wi=1"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-smiling-girl-shows-okay-ok-signs-look-satisfied-recommend-good-company-perfect-quality-praise-good-job-well-done-standing-pleased-against-white-background_176420-54380.jpg",
          alt: "Customer 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/successful-young-man-stylish-hat-relaxing-alone-cozy-cafeteria-lunch-break-looking-with-happy-expression_273609-1935.jpg",
          alt: "Customer 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/very-good-smiling-brunette-woman-shows-ok-okay-hand-sign-looking-satisfied-recommend-great-deal-pleased-with-quality-standing-white-background_176420-46695.jpg",
          alt: "Customer 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/older-woman-with-thumb-up_1149-1162.jpg",
          alt: "Customer 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/african-american-guy-working-laptop-celebrating-achievement-neon-lights_482257-126480.jpg",
          alt: "Customer 5",
        },
      ]}
      avatarText="Trusted by 10,000+ shoppers"
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="About Us"
      title="Empowering Your Digital Lifestyle"
      description="We are dedicated to providing tech-savvy consumers with high-quality products that simplify and enhance their daily life."
      subdescription="Our platform combines advanced security, seamless navigation, and curated selections to ensure a premium shopping experience."
      imageSrc="http://img.b2bpic.net/free-photo/front-view-cute-girl-looking-away_23-2148436134.jpg"
      mediaAnimation="slide-up"
      icon={Smartphone}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSix
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          title: "Fast Shipping",
          description: "Global delivery logistics for your convenience.",
          imageSrc: "http://img.b2bpic.net/free-photo/logistics-means-transport-together-with-technological-futuristic-holograms_23-2151662932.jpg?_wi=1",
        },
        {
          title: "Secure Payments",
          description: "Industry-standard encryption for financial safety.",
          imageSrc: "http://img.b2bpic.net/free-photo/shattered-glass-fragments-with-glowing-orange-light_84443-94604.jpg?_wi=1",
        },
        {
          title: "Global Reach",
          description: "Serving customers across diverse geographical regions.",
          imageSrc: "http://img.b2bpic.net/free-photo/pointer-pin-location-earth-global-world-with-cardboard-boxes-transportation-logistics-concept-pink-background-icon-symbol-3d-rendering_56104-1283.jpg?_wi=1",
        },
      ]}
      title="Why Choose Us?"
      description="We prioritize your convenience and security at every touchpoint."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Wireless Headphones",
          price: "$199",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-silver-black-ear-headphones_9975-133599.jpg?_wi=1",
        },
        {
          id: "p2",
          name: "Smart Watch Series",
          price: "$299",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-smartwatch-with-gray-band-sleek-design_9975-133810.jpg",
        },
        {
          id: "p3",
          name: "Compact Smart Cam",
          price: "$499",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-security-camera-indoors_23-2151977094.jpg",
        },
        {
          id: "p4",
          name: "Mechanical Keyboard",
          price: "$149",
          imageSrc: "http://img.b2bpic.net/free-photo/workspace-with-keyboard-cup-stationary_23-2147830007.jpg",
        },
        {
          id: "p5",
          name: "Portable Power Bank",
          price: "$89",
          imageSrc: "http://img.b2bpic.net/free-photo/portable-power-bank-smartphone-small-white-power-bank-close-up_169016-16256.jpg",
        },
        {
          id: "p6",
          name: "Wireless Charger",
          price: "$59",
          imageSrc: "http://img.b2bpic.net/free-photo/minimalist-tech-setup-with-nvme-ssd_58702-17244.jpg",
        },
      ]}
      title="Our Featured Products"
      description="Browse our curated collection of high-tech devices."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "2%",
          title: "Conversion Rate",
          items: [
            "Exceeding targets",
            "Enhanced checkout",
            "User loyalty",
          ],
        },
        {
          id: "m2",
          value: "30%",
          title: "Retention Rate",
          items: [
            "Strong engagement",
            "Repeat customers",
            "Loyalty focused",
          ],
        },
        {
          id: "m3",
          value: "99.9%",
          title: "System Uptime",
          items: [
            "Consistent access",
            "Robust reliability",
            "Always available",
          ],
        },
      ]}
      title="Platform Impact"
      description="Measured by our growth and customer satisfaction."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah J.",
          date: "Oct 2023",
          title: "Marketing Pro",
          quote: "Seamless experience and high quality products.",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/businesswoman-with-laptop-street_23-2147787704.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-arrangement-with-vr-glasses_23-2148847752.jpg?_wi=2",
          imageAlt: "professional portrait blue background",
        },
        {
          id: "t2",
          name: "Mark D.",
          date: "Nov 2023",
          title: "Tech Enthusiast",
          quote: "Quick checkout and reliable delivery.",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/man-with-headphones-smiling_1149-581.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/logistics-means-transport-together-with-technological-futuristic-holograms_23-2151662932.jpg?_wi=2",
          imageAlt: "professional portrait blue background",
        },
        {
          id: "t3",
          name: "Emily R.",
          date: "Dec 2023",
          title: "Brand Fan",
          quote: "Love the exclusive content and updates.",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/teenager-light-movie-projector_23-2149489808.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/shattered-glass-fragments-with-glowing-orange-light_84443-94604.jpg?_wi=2",
          imageAlt: "professional portrait blue background",
        },
        {
          id: "t4",
          name: "David K.",
          date: "Jan 2024",
          title: "Product Manager",
          quote: "Great selection, even better prices.",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/pretty-attractive-young-mixed-race-model-with-large-afro-wearing-navy-jacket-her-naked-body-shorts_633478-1216.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/pointer-pin-location-earth-global-world-with-cardboard-boxes-transportation-logistics-concept-pink-background-icon-symbol-3d-rendering_56104-1283.jpg?_wi=2",
          imageAlt: "professional portrait blue background",
        },
        {
          id: "t5",
          name: "Anna P.",
          date: "Feb 2024",
          title: "Creative Designer",
          quote: "Excellent customer support and fast resolution.",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/young-woman-builder-worker-construction-uniform-safety-helmet-standing-with-arms-crossed-looking-up-orange-wall_141793-29123.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-silver-black-ear-headphones_9975-133599.jpg?_wi=2",
          imageAlt: "professional portrait blue background",
        },
      ]}
      title="What Our Customers Say"
      description="Trusted by tech enthusiasts worldwide."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "How do I track my order?",
          content: "You can track your order through the user dashboard once logged in.",
        },
        {
          id: "f2",
          title: "Do you offer guest checkout?",
          content: "Yes, we provide a streamlined guest checkout option for quick purchases.",
        },
        {
          id: "f3",
          title: "How secure is my payment?",
          content: "All transactions are secured with industry-standard SSL/TLS encryption.",
        },
      ]}
      title="Common Questions"
      description="Find answers to help your shopping journey."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "canvas-reveal",
      }}
      text="Need assistance or have feedback? Reach out to our support team any time."
      buttons={[
        {
          text: "Contact Support",
          href: "mailto:support@techshop.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      logoText="TechShop"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
