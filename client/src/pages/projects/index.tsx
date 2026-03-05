import { useState } from "react";
import { PageWrapper } from "@/components/ui/PageWrapper";
import { useProjects } from "@/hooks/use-projects";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";

const CATEGORIES = ["All", "Web", "Mobile", "Branding"];

export default function Projects() {
  const { data: projects, isLoading } = useProjects();
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = projects?.filter(p => 
    activeCategory === "All" ? true : p.category.toLowerCase() === activeCategory.toLowerCase()
  ) || [];

  return (
    <PageWrapper>
      <div className="mb-16 md:mb-24">
        <h1 className="text-6xl md:text-8xl font-bold uppercase tracking-tighter mb-8" style={{ fontFamily: 'var(--font-display)' }}>
          Work
        </h1>
        
        {/* Filter */}
        <div className="flex flex-wrap gap-2 md:gap-4">
          {CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category 
                  ? "bg-foreground text-background" 
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="aspect-[4/3] bg-card animate-pulse rounded-2xl" />
          ))}
        </div>
      ) : (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="group relative"
              >
                <Link href={`/projects/${project.id}`} className="block">
                  <div className="overflow-hidden rounded-2xl bg-card aspect-[4/3] mb-6">
                    <img 
                      src={project.imageUrl || `https://images.unsplash.com/photo-[placeholder]?auto=format&fit=crop&q=80&w=800`}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: 'var(--font-display)' }}>{project.title}</h3>
                      <p className="text-muted-foreground">{project.category}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:bg-foreground group-hover:text-background transition-colors duration-300">
                      ↗
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
          {filteredProjects.length === 0 && (
            <div className="col-span-full text-center py-24 text-muted-foreground">
              No projects found in this category.
            </div>
          )}
        </motion.div>
      )}
    </PageWrapper>
  );
}
