import { PageWrapper } from "@/components/ui/PageWrapper";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function About() {
  return (
    <PageWrapper>
      <motion.div variants={staggerContainer} initial="hidden" animate="visible">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[70vh]">
          <motion.div variants={fadeInUp} className="order-2 lg:order-1">
            <h1 className="text-5xl md:text-7xl font-bold mb-8 uppercase" style={{ fontFamily: 'var(--font-display)' }}>
              Driven by <br/><span className="text-muted-foreground">purpose.</span>
            </h1>
            <div className="space-y-6 text-lg text-muted-foreground">
              <p>
                We are an independent digital agency focused on creating experiences that stand out. 
                We blur the lines between design and technology to deliver premium products.
              </p>
              <p>
                Our approach is rooted in strategy, ensuring every pixel and interaction serves a specific 
                goal. We don't just build websites; we craft digital flagship stores for modern brands.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 mt-12 pt-12 border-t border-border/50">
              <div>
                <p className="text-4xl font-bold text-foreground" style={{ fontFamily: 'var(--font-display)' }}>10+</p>
                <p className="text-sm text-muted-foreground uppercase tracking-wider mt-2">Years Experience</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-foreground" style={{ fontFamily: 'var(--font-display)' }}>50+</p>
                <p className="text-sm text-muted-foreground uppercase tracking-wider mt-2">Global Clients</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            variants={fadeInUp} 
            className="order-1 lg:order-2 relative aspect-[3/4] lg:aspect-[4/5] rounded-3xl overflow-hidden"
          >
            {/* abstract creative team workspace */}
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000&h=1200" 
              alt="Studio environment" 
              className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </motion.div>
        </div>
      </motion.div>
    </PageWrapper>
  );
}
