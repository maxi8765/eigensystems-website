import logoPath from "@assets/eigensystems-logo-transparent.webp";

export function Footer() {
  return (
    <footer className="bg-background py-12 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center">
            <img
              src={logoPath}
              alt="Eigensystems"
              className="h-10 w-auto"
              style={{ filter: "brightness(0) invert(1)" }}
            />
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-muted-foreground">
            <a href="#products" className="hover:text-primary transition-colors">Products</a>
            <a href="#services" className="hover:text-primary transition-colors">Services</a>
            <a href="#industries" className="hover:text-primary transition-colors">Industries</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
            <a href="https://www.quokkacomputing.com/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Quokka Computing</a>
            <a href="https://www.h-bar.com.au/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">h-bar</a>
            <a href="https://csferrie.com/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Chris Ferrie</a>
          </div>
        </div>

        <div className="mt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-2 text-sm text-muted-foreground border-t border-border/50 pt-8">
          <span>&copy; {new Date().getFullYear()} Eigensystems Pty Ltd. All rights reserved.</span>
          <span>Sydney &amp; Brisbane, Australia &nbsp;·&nbsp; Europe &amp; UK &nbsp;·&nbsp; India &nbsp;·&nbsp; Japan</span>
        </div>
      </div>
    </footer>
  );
}
