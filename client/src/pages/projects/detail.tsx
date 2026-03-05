import { PageWrapper } from "@/components/ui/PageWrapper";
import { useProject } from "@/hooks/use-projects";
import { useRoute } from "wouter";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function ProjectDetail() {
  const [, params] = useRoute("/projects/:id");
  const projectId = params?.id ? parseInt(params.id) : null;
  const { data: project, isLoading } = useProject(projectId);

  if (isLoading) {
    return (
      <PageWrapper>
        <div className="animate-pulse space-y-8">
          <div className="h-10 w-24 bg-card rounded" />
          <div className="h-24 w-3/4 bg-card rounded" />
          <div className="h-[60vh] w-full bg-card rounded-2xl" />
        </div>
      </PageWrapper>
    );
  }

  if (!project) {
    return (
      <PageWrapper className="flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project not found</h1>
          <Link href="/projects" className="text-primary hover:underline">Back to projects</Link>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper className="!pt-32">
      <motion.div variants={staggerContainer} initial="hidden" animate="visible">
        <motion.div variants={fadeInUp} className="mb-12">
          <Link href="/projects" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors">
            <ArrowLeft size={16} /> Back to Work
          </Link>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter" style={{ fontFamily: 'var(--font-display)' }}>
            {project.title}
          </h1>
        </motion.div>

        <motion.div variants={fadeInUp} className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16 py-8 border-y border-border/50">
          <div>
            <h4 className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Category</h4>
            <p className="font-medium text-lg">{project.category}</p>
          </div>
          <div className="md:col-span-2">
            <h4 className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Technologies</h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map(tech => (
                <span key={tech} className="px-3 py-1 bg-secondary rounded-full text-sm">{tech}</span>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Link</h4>
            {project.link ? (
              <a href={project.link} target="_blank" rel="noreferrer" className="font-medium text-lg hover:underline underline-offset-4 flex items-center gap-1">
                Live Site ↗
              </a>
            ) : (
              <p className="font-medium text-lg text-muted-foreground">N/A</p>
            )}
          </div>
        </motion.div>

        <motion.div variants={fadeInUp} className="w-full aspect-video rounded-3xl overflow-hidden mb-16 bg-card">
          <img 
            src={project.imageUrl} 
            alt={project.title} 
            className="w-full h-full object-cover"
          />
        </motion.div>

        <motion.div variants={fadeInUp} className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-6" style={{ fontFamily: 'var(--font-display)' }}>The Challenge</h2>
          <div className="prose prose-invert lg:prose-xl text-muted-foreground">
            <p className="leading-relaxed whitespace-pre-wrap">{project.description}</p>
          </div>
        </motion.div>
      </motion.div>
    </PageWrapper>
  );
}
