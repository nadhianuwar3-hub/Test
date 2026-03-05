import { PageWrapper } from "@/components/ui/PageWrapper";
import { useBlogPostBySlug } from "@/hooks/use-blog";
import { useRoute, Link } from "wouter";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { ArrowLeft } from "lucide-react";
import { format } from "date-fns";

export default function BlogDetail() {
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug || null;
  const { data: post, isLoading } = useBlogPostBySlug(slug);

  if (isLoading) {
    return (
      <PageWrapper>
        <div className="max-w-3xl mx-auto animate-pulse space-y-8 pt-12">
          <div className="h-6 w-32 bg-card rounded" />
          <div className="h-20 w-full bg-card rounded" />
          <div className="h-96 w-full bg-card rounded-2xl mt-12" />
        </div>
      </PageWrapper>
    );
  }

  if (!post) {
    return (
      <PageWrapper className="flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Article not found</h1>
          <Link href="/blog" className="text-primary hover:underline">Back to insights</Link>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper className="!pt-32">
      <motion.article 
        variants={staggerContainer} 
        initial="hidden" 
        animate="visible"
        className="max-w-3xl mx-auto"
      >
        <motion.div variants={fadeInUp}>
          <Link href="/blog" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-12 transition-colors">
            <ArrowLeft size={16} /> Back to Insights
          </Link>
          
          <div className="mb-6 flex items-center gap-4 text-sm text-muted-foreground uppercase tracking-wider">
            <span>{post.publishedAt ? format(new Date(post.publishedAt), 'MMMM dd, yyyy') : 'Draft'}</span>
            <span className="w-1 h-1 bg-border rounded-full" />
            <span>5 min read</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight" style={{ fontFamily: 'var(--font-display)' }}>
            {post.title}
          </h1>
        </motion.div>

        {post.coverImage && (
          <motion.div variants={fadeInUp} className="w-full aspect-video rounded-3xl overflow-hidden mb-16 bg-card mt-12">
            <img 
              src={post.coverImage} 
              alt={post.title} 
              className="w-full h-full object-cover"
            />
          </motion.div>
        )}

        <motion.div variants={fadeInUp} className="prose prose-invert lg:prose-xl max-w-none text-muted-foreground mt-12">
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </motion.div>
      </motion.article>
    </PageWrapper>
  );
}
