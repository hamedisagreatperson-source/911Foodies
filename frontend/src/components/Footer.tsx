import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-black text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-brand-red">
                <Image src="/logo.jpg" alt="911Foodies" width={48} height={48} className="object-cover" />
              </div>
              <div>
                <h3 className="font-display text-2xl text-brand-red tracking-wider">911FOODIES</h3>
                <p className="text-sm text-gray-400 font-body">When Hunger Calls — We Answer</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              At 911 Foodies, we believe that every dining experience is a unique journey.
              We aim to present an exceptional variety of dishes that reflect our passion for the culinary arts.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-xl text-brand-yellow mb-4 tracking-wide">QUICK LINKS</h4>
            <ul className="space-y-2">
              <li><Link href="/menu" className="text-gray-400 hover:text-brand-red transition-colors font-body">Menu</Link></li>
              <li><Link href="/book" className="text-gray-400 hover:text-brand-red transition-colors font-body">Book a Table</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-brand-red transition-colors font-body">About Us</Link></li>
              <li><Link href="/cart" className="text-gray-400 hover:text-brand-red transition-colors font-body">My Cart</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-xl text-brand-yellow mb-4 tracking-wide">CONTACT</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-400">
                <Phone size={16} className="text-brand-red flex-shrink-0" />
                <a href="tel:0561306420" className="hover:text-white transition-colors">0561.306.420</a>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <Mail size={16} className="text-brand-red flex-shrink-0" />
                <a href="mailto:eroussi34@gmail.com" className="hover:text-white transition-colors">eroussi34@gmail.com</a>
              </li>
              <li className="flex items-start gap-2 text-gray-400">
                <MapPin size={16} className="text-brand-red flex-shrink-0 mt-0.5" />
                <span>Aïn Beïda, Oum El Bouaghi, Algeria</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-display text-xl text-brand-yellow mb-4 tracking-wide">FOLLOW US</h4>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/911foodies1"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-brand-red flex items-center justify-center border-2 border-white rounded shadow-comic hover:shadow-comic-hover hover:-translate-y-1 transition-all"
              >
                <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2}><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5"/></svg>
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61568129701934"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-brand-blue flex items-center justify-center border-2 border-white rounded shadow-comic hover:shadow-comic-hover hover:-translate-y-1 transition-all"
              >
                <svg viewBox="0 0 24 24" width={20} height={20} fill="white"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
            </div>
            <div className="mt-4">
              <div className="comic-stamp text-xs">DELIVERY AVAILABLE</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t-4 border-brand-red">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-sm text-gray-500 font-body">
            &copy; {new Date().getFullYear()} 911Foodies. All rights reserved.
          </p>
          <p className="text-sm text-gray-500 font-body flex items-center gap-1">
            Made with <span className="text-brand-red">&#9829;</span> in Algeria
          </p>
        </div>
      </div>
    </footer>
  );
}
