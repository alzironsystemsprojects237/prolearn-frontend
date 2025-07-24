const footerLinks = [
  {
    header: 'About',
    items: [
      { label: 'About us', href: '/about' },
      { label: 'Contact us', href: '/contact' },
    ],
  },
  {
    header: 'Contacts',
    items: [
      { label: '+1 (555) 123-4567', href: 'tel:+15551234567' },
      { label: '+1 (555) 987-6543', href: 'tel:+15559876543' },
      { label: '+1 (555) 222-3333', href: 'tel:+15552223333' },
    ],
  },
  {
    header: 'Legal & Accessibility',
    items: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white pt-10 pb-4 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {/* About, Contacts, Legal */}
          {footerLinks.map((section) => (
            <div key={section.header} className="space-y-2">
              <h3 className="font-bold text-lg mb-2">{section.header}</h3>
              <ul className="space-y-1">
                {section.items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="hover:underline hover:text-blue-200 transition-colors cursor-pointer"
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Thumbnail-Video Row */}
          <div className="flex flex-col items-center justify-center">
            <h3 className="font-bold text-lg mb-2">Featured Video</h3>
            <a
              href="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <div className="relative w-40 h-24 rounded-lg overflow-hidden shadow-lg border-2 border-blue-700 bg-black">
                <img
                  src="https://img.youtube.com/vi/dQw4w9WgXcQ/0.jpg"
                  alt="Demo Video Thumbnail"
                  className="w-full h-full object-cover group-hover:opacity-80 transition"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-10 h-10 text-white opacity-80" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
              <span className="block mt-2 text-sm text-blue-200 group-hover:underline">Watch Demo Video</span>
            </a>
          </div>
        </div>
        {/* Divider */}
        <div className="border-t border-blue-700 mb-4"></div>
        {/* Bottom Row */}
        <div className="flex flex-col sm:flex-row justify-between items-center">
          <div className="text-sm font-bold text-blue-200 tracking-wide flex items-center">
            <span className="text-lg font-extrabold mr-2">ProLearn</span>
            <span className="text-xs">© 2025 ProLearn</span>
          </div>
          <div className="text-xs text-blue-300 mt-2 sm:mt-0">Empowering Your Learning Journey</div>
        </div>
      </div>
    </footer>
  );
} 