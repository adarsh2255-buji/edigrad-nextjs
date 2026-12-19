import React from "react";
import {
  Phone,
  Instagram,
  Facebook,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="bg-[#171717] text-stone-300">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-stone-800">
          {/* Column 1: Brand */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <img
                src="/logo.png"
                alt="Edigrad International Logo"
                className="w-10 h-10 object-contain rounded-full bg-white p-0.5"
              />
              <span className="font-bold text-xl text-white font-cent">
                Edigrad International
              </span>
            </div>
            <p className="text-xl italic text-stone-200 mb-3 font-commercial">
              unlock your potential
            </p>
            <p className="text-sm text-stone-400 leading-relaxed max-w-xs">
              Your personalized partner in online education.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h5 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h5>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#courses" className="text-stone-400 hover:text-white transition-colors">
                  Programs
                </a>
              </li>
              <li>
                <a href="#why-us" className="text-stone-400 hover:text-white transition-colors">
                  Why Edigrad
                </a>
              </li>
              <li>
                <a href="#about" className="text-stone-400 hover:text-white transition-colors">
                  Our Vision
                </a>
              </li>
              <li>
                <a href="#founders" className="text-stone-400 hover:text-white transition-colors">
                  Founders
                </a>
              </li>
              <li>
                <a href="#testimonials" className="text-stone-400 hover:text-white transition-colors">
                  Student Reviews
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h5 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Contact Info
            </h5>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={17} className="mt-0.5 shrink-0 text-red-500" />
                <span className="text-stone-400 leading-relaxed">
                  Kayamkulam
                  <br />
                  Kollam
                  <br />
                  India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={17} className="shrink-0 text-red-500" />
                <a
                  href="tel:+918281255562"
                  className="text-stone-400 hover:text-white transition-colors"
                >
                  +91 82812 55562
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={17} className="shrink-0 text-red-500" />
                <a
                  href="mailto:edigradinternational@gmail.com"
                  className="text-stone-400 hover:text-white transition-colors break-all"
                >
                  edigradinternational@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div>
            <h5 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Connect
            </h5>
            <div className="flex items-center gap-3 mb-6">
              {[
                {
                  label: "Facebook",
                  href: "https://www.facebook.com/share/16YThqNm5P/",
                  icon: Facebook,
                },
                {
                  label: "Instagram",
                  href: "https://www.instagram.com/edigradinternational/",
                  icon: Instagram,
                },
                {
                  label: "LinkedIn",
                  href: "https://www.linkedin.com/in/edigrad-international-436659386/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
                  icon: Linkedin,
                },
              ].map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-md border border-stone-700 text-stone-400 hover:text-white hover:border-red-500 transition-colors flex items-center justify-center"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
            <a
              href="https://wa.me/918281255562"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white px-5 py-2.5 rounded-md text-sm font-semibold hover:bg-green-700 transition-colors inline-flex items-center gap-2"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.0-6.556 5.338-11.891 11.893-11.891 3.181.0 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.0 6.557-5.338 11.892-11.893 11.892-1.99-.0-3.903-.52-5.607-1.474l-6.177 1.688zm5.431-1.618.397.233c1.523.896 3.238 1.374 5.021 1.374 5.454.0 9.917-4.463 9.917-9.917.0-2.652-1.04-5.147-2.9-7.004-1.859-1.858-4.352-2.898-7.003-2.898-5.455 0-9.918 4.463-9.918 9.917.0 1.839.51 3.593 1.429 5.093l.266.42-.903 3.313 3.328-.912z" />
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-stone-500">
          <p>
            &copy; {new Date().getFullYear()} Edigrad International. All rights
            reserved.
          </p>
          <p>Personalized Online Education</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
