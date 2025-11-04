"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBase from '@/components/sections/footer/FooterBase';
import { HelpCircle, Rocket, Settings, Star, Zap } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="background-highlight"
      borderRadius="pill"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          brandName="TechSolutions"
          button={{
            text: "Get Started",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplit
          title="Transform Your Business with Innovative IT Solutions"
          description="We deliver cutting-edge technology solutions that drive growth, enhance efficiency, and secure your digital future. Partner with experts who understand your business needs."
          tag="Enterprise IT Services"
          tagIcon={Zap}
          buttons={[
            {
              text: "Start Your Project",
              href: "contact"
            },
            {
              text: "View Our Services",
              href: "feature"
            }
          ]}
          imageSrc="https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Modern technology workspace"
          imagePosition="right"
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="About TechSolutions"
          description={[
            "We are a leading IT company with over a decade of experience in delivering innovative technology solutions to businesses of all sizes.",
            "Our team of expert developers, architects, and consultants work collaboratively to transform your digital infrastructure and accelerate your business growth through strategic technology implementation."
          ]}
          buttons={[
            {
              text: "Learn More",
              href: "contact"
            }
          ]}
          showBorder={true}
        />
      </div>

      <div id="feature" data-section="feature">
        <FeatureCardOne
          title="Our Core Services"
          description="Comprehensive IT solutions designed to meet your business objectives and drive digital transformation"
          tag="Services"
          tagIcon={Settings}
          features={[
            {
              title: "Custom Software Development",
              description: "Build scalable, secure applications tailored to your specific business requirements with our expert development team",
              imageSrc: "https://images.pexels.com/photos/577195/pexels-photo-577195.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Custom software development"
            },
            {
              title: "Cloud Infrastructure",
              description: "Migrate and optimize your systems with robust cloud solutions that ensure scalability, reliability, and cost-effectiveness",
              imageSrc: "https://images.pexels.com/photos/17489163/pexels-photo-17489163.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Cloud infrastructure services"
            },
            {
              title: "Cybersecurity Solutions",
              description: "Protect your digital assets with comprehensive security frameworks and proactive threat monitoring systems",
              imageSrc: "https://images.pexels.com/photos/5475786/pexels-photo-5475786.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Cybersecurity protection"
            }
          ]}
          carouselMode="buttons"
        />
      </div>

      <div id="testimonial" data-section="testimonial">
        <TestimonialCardTwo
          title="What Our Clients Say"
          description="Trusted by companies worldwide for exceptional IT solutions and outstanding service"
          tag="Client Success"
          tagIcon={Star}
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson",
              role: "Chief Technology Officer",
              testimonial: "TechSolutions transformed our entire infrastructure. Their expertise in cloud migration saved us 40% in operational costs while improving our system reliability.",
              imageSrc: "https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Sarah Johnson portrait"
            },
            {
              id: "2",
              name: "Michael Chen",
              role: "IT Director",
              testimonial: "The custom software they developed perfectly fits our workflow. The team's attention to detail and proactive communication made the project seamless.",
              imageSrc: "https://images.pexels.com/photos/450214/pexels-photo-450214.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Michael Chen portrait"
            },
            {
              id: "3",
              name: "Emma Rodriguez",
              role: "CEO & Founder",
              testimonial: "Outstanding cybersecurity implementation. We now have complete confidence in our data protection, and their ongoing support is exceptional.",
              imageSrc: "https://images.pexels.com/photos/7971754/pexels-photo-7971754.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Emma Rodriguez portrait"
            },
            {
              id: "4",
              name: "David Kim",
              role: "Operations Manager",
              testimonial: "Their cloud infrastructure solution scaled perfectly with our growth. We've experienced zero downtime since the implementation six months ago.",
              imageSrc: "https://images.pexels.com/photos/5716037/pexels-photo-5716037.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "David Kim portrait"
            },
            {
              id: "5",
              name: "Lisa Thompson",
              role: "VP of Technology",
              testimonial: "The most professional IT team we've worked with. They delivered our project on time, within budget, and exceeded our performance expectations.",
              imageSrc: "https://images.pexels.com/photos/7971754/pexels-photo-7971754.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Lisa Thompson portrait"
            },
            {
              id: "6",
              name: "James Wilson",
              role: "Software Engineering Lead",
              testimonial: "Incredible technical expertise and innovative solutions. They helped us modernize our legacy systems without disrupting our daily operations.",
              imageSrc: "https://images.pexels.com/photos/7606019/pexels-photo-7606019.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "James Wilson portrait"
            }
          ]}
          carouselMode="buttons"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqDouble
          title="Frequently Asked Questions"
          description="Find answers to common questions about our IT services and solutions"
          tag="FAQ"
          tagIcon={HelpCircle}
          faqs={[
            {
              id: "1",
              title: "What types of IT services do you offer?",
              content: "We provide comprehensive IT services including custom software development, cloud infrastructure setup and migration, cybersecurity solutions, system integration, IT consulting, and ongoing technical support for businesses of all sizes."
            },
            {
              id: "2",
              title: "How long does a typical project take?",
              content: "Project timelines vary depending on complexity and scope. Simple integrations may take 2-4 weeks, while custom software development projects typically range from 3-6 months. We provide detailed timelines during our initial consultation."
            },
            {
              id: "3",
              title: "Do you provide ongoing support after project completion?",
              content: "Yes, we offer comprehensive post-project support including system monitoring, regular updates, security patches, technical assistance, and maintenance services. We have flexible support packages to meet your specific needs."
            },
            {
              id: "4",
              title: "What industries do you work with?",
              content: "We serve clients across various industries including healthcare, finance, retail, manufacturing, education, and professional services. Our solutions are customized to meet industry-specific requirements and compliance standards."
            },
            {
              id: "5",
              title: "How do you ensure data security and compliance?",
              content: "We implement industry-leading security practices including encryption, secure coding standards, regular security audits, and compliance with regulations such as GDPR, HIPAA, and SOC 2. Security is integrated into every aspect of our development process."
            },
            {
              id: "6",
              title: "What is your development methodology?",
              content: "We follow Agile development methodologies with regular sprint reviews, continuous integration, and client feedback loops. This ensures transparent communication, faster delivery, and solutions that perfectly align with your business needs."
            }
          ]}
          animationType="smooth"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Get Started"
          title="Ready to Transform Your IT Infrastructure?"
          description="Contact us today to discuss your project requirements and discover how we can help accelerate your digital transformation with innovative technology solutions."
          tagIcon={Rocket}
          inputPlaceholder="Enter your email address"
          buttonText="Start Consultation"
          termsText="By signing up, you agree to receive updates about our services and solutions. You can unsubscribe at any time."
          imageSrc="https://images.pexels.com/photos/6805152/pexels-photo-6805152.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Modern IT office workspace"
          mediaPosition="right"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          columns={[
            {
              title: "Services",
              items: [
                {
                  label: "Software Development",
                  href: "feature"
                },
                {
                  label: "Cloud Infrastructure",
                  href: "feature"
                },
                {
                  label: "Cybersecurity",
                  href: "feature"
                },
                {
                  label: "IT Consulting",
                  href: "contact"
                }
              ]
            },
            {
              title: "Company",
              items: [
                {
                  label: "About Us",
                  href: "about"
                },
                {
                  label: "Our Process",
                  href: "faq"
                },
                {
                  label: "Case Studies",
                  href: "testimonial"
                },
                {
                  label: "Contact",
                  href: "contact"
                }
              ]
            },
            {
              title: "Resources",
              items: [
                {
                  label: "FAQ",
                  href: "faq"
                },
                {
                  label: "Support Center",
                  href: "contact"
                },
                {
                  label: "Documentation",
                  href: "https://docs.techsolutions.com"
                },
                {
                  label: "System Status",
                  href: "https://status.techsolutions.com"
                }
              ]
            }
          ]}
          copyrightText="© 2025 | TechSolutions"
        />
      </div>
    </ThemeProvider>
  );
}