import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-surface-page">
      {/* Header */}
      <div className="bg-brand-black py-12 border-b-4 border-brand-red halftone-bg-dense">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="font-display text-5xl sm:text-7xl text-brand-red tracking-wider mb-4">
            ABOUT US
          </h1>
          <p className="font-headline text-xl text-brand-yellow">
            &quot;When Hunger Calls — We Answer&quot;
          </p>
        </div>
      </div>

      {/* Story */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-brand-red shadow-comic-lg flex-shrink-0">
              <Image src="/logo.jpg" alt="911Foodies" width={192} height={192} className="object-cover w-full h-full" />
            </div>
            <div className="space-y-4">
              <h2 className="font-display text-3xl text-brand-black tracking-wide">DEAR VALUED CUSTOMER</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                At 911 Foodies, we believe that every dining experience is a unique journey. Our mission goes
                beyond just serving food; we aim to present an exceptional variety of dishes that reflect our
                passion for the culinary arts.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                We value your feedback and encourage you to connect with us on Instagram for any inquiries or
                suggestions. Every interaction with you helps us enhance your experience. Additionally, we are
                delighted to offer innovative dishes that may not be listed on our menu, so feel free to explore
                our new options.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Thank you for your visit. We are committed to providing exceptional service and an unforgettable
                dining experience, always striving to exceed your expectations.
              </p>
              <p className="font-arabic text-lg text-gray-600" dir="rtl">
                في 911 فودي، نؤمن بأن كل تجربة طعام هي رحلة فريدة. مهمتنا تتجاوز مجرد تقديم الطعام؛
                نهدف إلى تقديم مجموعة استثنائية من الأطباق التي تعكس شغفنا بفنون الطهي.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Serve */}
      <section className="py-16 bg-surface-page halftone-bg">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-display text-4xl text-brand-black text-center mb-12 tracking-wide">
            WHAT WE <span className="text-brand-red">SERVE</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {['Wood Fired Pizza', 'Burgers', 'Tacos', 'Burritos', 'Pasta', 'Heaven Fries'].map(item => (
              <div key={item} className="bg-white border-3 border-brand-black rounded shadow-comic p-4 text-center hover:-translate-y-1 transition-all">
                <span className="font-display text-sm tracking-wide">{item.toUpperCase()}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-brand-black border-y-4 border-brand-red">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="font-display text-4xl text-brand-red text-center mb-12 tracking-wide">
            GET IN TOUCH
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-brand-black-soft border-3 border-brand-red rounded shadow-comic-red p-6 space-y-4">
              <div className="flex items-center gap-3">
                <MapPin className="text-brand-red flex-shrink-0" size={24} />
                <div>
                  <p className="text-white font-display tracking-wide">LOCATION</p>
                  <p className="text-gray-400">Aïn Beïda, Oum El Bouaghi, Algeria (Wilaya 04)</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="text-brand-red flex-shrink-0" size={24} />
                <div>
                  <p className="text-white font-display tracking-wide">HOURS</p>
                  <p className="text-gray-400">Every Day: 09:00 - 23:00</p>
                </div>
              </div>
            </div>
            <div className="bg-brand-black-soft border-3 border-brand-red rounded shadow-comic-red p-6 space-y-4">
              <div className="flex items-center gap-3">
                <Phone className="text-brand-red flex-shrink-0" size={24} />
                <div>
                  <p className="text-white font-display tracking-wide">PHONE</p>
                  <a href="tel:0561306420" className="text-brand-yellow hover:text-white transition-colors">0561.306.420</a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="text-brand-red flex-shrink-0" size={24} />
                <div>
                  <p className="text-white font-display tracking-wide">EMAIL</p>
                  <a href="mailto:eroussi34@gmail.com" className="text-brand-yellow hover:text-white transition-colors">eroussi34@gmail.com</a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <svg viewBox="0 0 24 24" width={24} height={24} className="text-brand-red flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2}><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5"/></svg>
                <div>
                  <p className="text-white font-display tracking-wide">INSTAGRAM</p>
                  <a href="https://instagram.com/911foodies1" target="_blank" rel="noopener noreferrer" className="text-brand-yellow hover:text-white transition-colors">@911foodies1</a>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-10">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 font-display text-xl px-8 py-4 bg-brand-red text-white border-3 border-white rounded shadow-comic-lg hover:-translate-y-1 transition-all tracking-wider"
            >
              ORDER NOW
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
