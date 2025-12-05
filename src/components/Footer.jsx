const socials = [
  {
    href: 'https://www.linkedin.com/in/rupeshverma28/',
    icon: 'fa-brands fa-linkedin',
    label: 'LinkedIn',
  },
  {
    href: 'https://www.instagram.com/code_4_funn?igsh=ZGptODNicG9yc3Fl',
    icon: 'fa-brands fa-instagram',
    label: 'Instagram',
  },
  {
    href: 'mailto:errupesh28@gmail.com',
    icon: 'fa-regular fa-envelope',
    label: 'Gmail',
  },
]

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-slate-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 md:flex-row md:items-center md:justify-between md:px-6">
        <div className="text-sm text-slate-600">
          © {year} Pay Fill QR — All Rights Reserved.
        </div>
        <div className="flex items-center gap-4 text-sm text-slate-700">
          <span>Designed by Rupesh Verma</span>
          <div className="flex items-center gap-3">
            {socials.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                aria-label={item.label}
                className="text-slate-500 hover:text-brand"
              >
                <i className={item.icon} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

