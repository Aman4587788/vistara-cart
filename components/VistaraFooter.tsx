"use client";
import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Dribbble,
  Globe,
  Heart
} from "lucide-react";
import { FooterBackgroundGradient, TextHoverEffect } from "@/components/ui/hover-footer";

export default function VistaraFooter() {
  const footerLinks = [
    {
      title: "About Us",
      links: [
        { label: "Company History", href: "#" },
        { label: "Meet the Team", href: "#" },
        { label: "Employee Handbook", href: "#" },
        { label: "Careers", href: "#" },
      ],
    },
    {
      title: "Helpful Links",
      links: [
        { label: "FAQs", href: "#" },
        { label: "Support", href: "#" },
        {
          label: "Live Chat",
          href: "#",
          pulse: true,
        },
      ],
    },
  ];

  const contactInfo = [
    {
      icon: <Mail size={16} className="text-[#3ca2fa]" />,
      text: "vistaracartshopping@gmail.com",
      href: "mailto:vistaracartshopping@gmail.com",
    },
    {
      icon: <Phone size={16} className="text-[#3ca2fa]" />,
      text: "+91 89869 32408",
      href: "tel:+918986932408",
    },
    {
      icon: <MapPin size={16} className="text-[#3ca2fa]" />,
      text: "Rajkot, Gujarat, India",
    },
  ];

  const socialLinks = [
    { icon: <Facebook size={18} />, label: "Facebook", href: "#" },
    { icon: <Instagram size={18} />, label: "Instagram", href: "#" },
    { icon: <Twitter size={18} />, label: "Twitter", href: "#" },
    { icon: <Dribbble size={18} />, label: "Dribbble", href: "#" },
    { icon: <Globe size={18} />, label: "Globe", href: "#" },
  ];

  return (
    <footer className="bg-[#0F0F11] relative h-fit rounded-3xl overflow-hidden m-4 md:m-8 font-[helvetica] font-sans">
      <div className="max-w-7xl mx-auto p-10 md:p-14 z-40 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8 lg:gap-16 pb-12">
          {/* Brand section */}
          <div className="flex flex-col space-y-4">
            <div className="flex items-center space-x-2">
              <Heart size={24} className="text-[#3ca2fa] fill-[#3ca2fa]" />
              <span className="text-white text-[1.75rem] font-bold">Vistara</span>
            </div>
            <p className="text-[14px] text-gray-200 leading-relaxed font-sans mt-2 pr-4">
              Vistara is a modern React and Next.js based UI component library.
            </p>
          </div>

          {/* Footer link sections */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="text-white text-[16px] font-semibold mb-6">
                {section.title}
              </h4>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link.label} className="relative w-fit">
                    <a
                      href={link.href}
                      className="text-gray-200 hover:text-[#3ca2fa] text-[15px] font-medium transition-colors"
                    >
                      {link.label}
                    </a>
                    {link.pulse && (
                      <span className="absolute top-[6px] right-[-14px] w-1.5 h-1.5 rounded-full bg-[#3ca2fa] animate-pulse"></span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact section */}
          <div>
            <h4 className="text-white text-[16px] font-semibold mb-6">
              Contact Us
            </h4>
            <ul className="space-y-5">
              {contactInfo.map((item, i) => (
                <li key={i} className="flex items-center space-x-4">
                  {item.icon}
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-gray-200 hover:text-[#3ca2fa] text-[15px] font-medium transition-colors"
                    >
                      {item.text}
                    </a>
                  ) : (
                    <span className="text-gray-200 text-[15px] font-medium">
                      {item.text}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <hr className="border-t border-gray-800/80 my-2" />

        {/* Footer bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center text-[13px] text-gray-300 space-y-4 md:space-y-0 relative z-50 pt-6">
          {/* Social icons */}
          <div className="flex space-x-6">
            {socialLinks.map(({ icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="hover:text-white transition-colors text-gray-400"
              >
                {icon}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-center md:text-left text-gray-200 font-medium">
            &copy; {new Date().getFullYear()} Vistara. All rights reserved.
          </p>
        </div>
      </div>

      {/* Text hover effect */}
      <div className="hidden lg:flex h-[24rem] -mt-36 -mb-28 pointer-events-auto overflow-hidden opacity-90">
        <TextHoverEffect text="VISTARA" className="z-50" />
      </div>

      <FooterBackgroundGradient />
    </footer>
  );
}
