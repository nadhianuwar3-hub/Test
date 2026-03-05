import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { PageWrapper } from "@/components/ui/PageWrapper";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { useProjects } from "@/hooks/use-projects";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  
  const { data: projects, isLoading } = useProjects();
  const featuredProjects = projects?.slice(0, 3) || [];

  return (
    <PageWrapper className="!pt-0 !px-0 !max-w-none">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden px-4">
        {/* Parallax Background */}
        <motion.div 
          style={{ y }}
          className="absolute inset-0 z-0 opacity-40 dark:opacity-20"
        >
          {/* landing page hero abstract dark architecture */}
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop" 
            alt="Hero background" 
            className="w-full h-[120%] object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/50 to-background" />
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="relative z-10 text-center max-w-5xl mx-auto"
        >
          <motion.div variants={fadeInUp} className="overflow-hidden mb-6">
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.9]" style={{ fontFamily: 'var(--font-display)' }}>
              DIGITAL <br className="hidden sm:block" />
              <span className="text-outline">CRAFTSMAN</span>
            </h1>
          </motion.div>
          
          <motion.p variants={fadeInUp} className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            We build premium digital experiences for forward-thinking brands. Combining strategy, design, and high-end engineering.
          </motion.p>
          
          <motion.div variants={fadeInUp}>
            <Link 
              href="/projects"
              className="inline-flex h-14 items-center justify-center rounded-full bg-foreground px-8 text-sm font-medium text-background transition-transform hover:scale-105"
            >
              Explore Selected Work
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-16">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl md:text-6xl font-bold uppercase"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Selected <br/> Works
          </motion.h2>
          <Link href="/projects" className="hidden md:flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors pb-2">
            View all <ArrowRight size={16} />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className={`bg-card animate-pulse rounded-2xl aspect-[4/3] ${i === 2 ? 'md:col-span-2 aspect-[21/9]' : ''}`} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`group relative overflow-hidden rounded-2xl bg-card ${
                  index === 2 ? 'md:col-span-2 md:aspect-[21/9]' : 'aspect-[4/3]'
                }`}
              >
                <Link href={`/projects/${project.id}`}>
                  <div className="absolute inset-0">
                    <img 
                      src={project.imageUrl || `https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800&h=600`}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                  </div>
                  <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-sm font-medium text-white/70 mb-2 uppercase tracking-wider">{project.category}</p>
                    <h3 className="text-3xl font-bold text-white" style={{ fontFamily: 'var(--font-display)' }}>
                      {project.title}
                    </h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
        
        <div className="mt-8 flex justify-center md:hidden">
          <Link href="/projects" className="inline-flex items-center gap-2 text-foreground font-medium">
            View all projects <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Marquee Section */}
      <section className="py-24 overflow-hidden bg-foreground text-background">
        <div className="flex whitespace-nowrap">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ ease: "linear", duration: 15, repeat: Infinity }}
            className="flex gap-16 text-6xl md:text-8xl font-bold uppercase px-8"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <span>Strategy</span>
            <span className="text-background text-outline" style={{ WebkitTextStrokeColor: 'var(--background)' }}>Design</span>
            <span>Engineering</span>
            <span className="text-background text-outline" style={{ WebkitTextStrokeColor: 'var(--background)' }}>Motion</span>
            <span>Strategy</span>
            <span className="text-background text-outline" style={{ WebkitTextStrokeColor: 'var(--background)' }}>Design</span>
            <span>Engineering</span>
            <span className="text-background text-outline" style={{ WebkitTextStrokeColor: 'var(--background)' }}>Motion</span>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
}
