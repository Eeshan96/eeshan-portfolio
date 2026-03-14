import { Link } from "react-router-dom";

const FooterSection = () => {
  return (
    <footer className="mt-auto border-t border-border" style={{ background: "var(--gradient-footer)" }}>
      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold tracking-tight text-primary-foreground">
              Eeshan Bhamare
            </h3>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-primary-foreground/60">
              GEN AI/ML Engineer building intelligent systems for healthcare and the modern web.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-primary-foreground/40">
              Navigation
            </h4>
            <nav className="mt-4 flex flex-col gap-2">
              {[
                { to: "/", label: "Home" },
                { to: "/about", label: "About" },
                { to: "/projects", label: "Projects" },
                { to: "/contact", label: "Contact" },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-sm text-primary-foreground/60 transition-colors duration-200 hover:text-primary-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-primary-foreground/40">
              Connect
            </h4>
            <div className="mt-4 flex flex-col gap-2">
              <a
                href="mailto:eeshanflp10@gmail.com"
                className="text-sm text-primary-foreground/60 transition-colors duration-200 hover:text-primary-foreground"
              >
                eeshanflp10@gmail.com
              </a>
              <a
                href="tel:+17163059242"
                className="text-sm text-primary-foreground/60 transition-colors duration-200 hover:text-primary-foreground"
              >
                +1 (716) 305-9242
              </a>
              <a
                href="https://linkedin.com/in/eeshan96"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary-foreground/60 transition-colors duration-200 hover:text-primary-foreground"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://github.com/eeshan96"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary-foreground/60 transition-colors duration-200 hover:text-primary-foreground"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/10 pt-8 sm:flex-row">
          <span className="font-mono text-xs text-primary-foreground/30">
            © {new Date().getFullYear()} Eeshan Bhamare. All rights reserved.
          </span>
          <span className="flex items-center gap-2">
            <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="font-mono text-xs text-accent">Open to opportunities</span>
          </span>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
