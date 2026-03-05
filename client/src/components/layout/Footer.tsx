import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="border-t border-border/30 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-3xl font-bold uppercase tracking-tighter mb-6" style={{ fontFamily: 'var(--font-display)' }}>
              Let's create <br/>something extraordinary.
            </h3>
            <Link 
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-8 text-sm font-medium text-background transition-transform hover:scale-105"
            >
              Start a project
            </Link>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Navigation</h4>
            <ul className="space-y-3">
              {['Home', 'About', 'Work', 'Insights', 'Contact'].map((item) => (
                <li key={item}>
                  <Link 
                    href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Socials</h4>
            <ul className="space-y-3">
              {['Twitter', 'LinkedIn', 'Instagram', 'Dribbble'].map((platform) => (
                <li key={platform}>
                  <a 
                    href={`https://${platform.toLowerCase()}.com`} 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {platform}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="mt-24 pt-8 border-t border-border/30 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Studio. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground">Privacy Policy</a>
            <a href="#" className="hover:text-foreground">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
