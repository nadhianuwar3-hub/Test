import { PageWrapper } from "@/components/ui/PageWrapper";
import { useBlogPosts } from "@/hooks/use-blog";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { Link } from "wouter";
import { format } from "date-fns";

export default function Blog() {
  const { data: posts, isLoading } = useBlogPosts();

  return (
    <PageWrapper>
      <motion.div variants={staggerContainer} initial="hidden" animate="visible">
        <motion.h1 
          variants={fadeInUp}
          className="text-6xl md:text-8xl font-bold uppercase tracking-tighter mb-16" 
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Insights
        </motion.h1>

        {isLoading ? (
          <div className="space-y-12">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-48 bg-card animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="space-y-0 border-t border-border/50">
            {posts?.map((post) => (
              <motion.article 
                key={post.id} 
                variants={fadeInUp}
                className="group relative border-b border-border/50 py-12 transition-colors hover:bg-card/30"
              >
                <Link href={`/blog/${post.slug}`} className="absolute inset-0 z-10" />
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center px-4 md:px-8">
                  <div className="md:col-span-3 text-muted-foreground">
                    {post.publishedAt ? format(new Date(post.publishedAt), 'MMMM dd, yyyy') : 'Draft'}
                  </div>
                  <div className="md:col-span-8">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 group-hover:text-primary transition-colors" style={{ fontFamily: 'var(--font-display)' }}>
                      {post.title}
                    </h2>
                    <p className="text-lg text-muted-foreground line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="md:col-span-1 flex justify-end">
                    <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center group-hover:bg-foreground group-hover:text-background transition-all duration-300 transform group-hover:scale-110">
                      ↗
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
            
            {(!posts || posts.length === 0) && (
              <div className="py-24 text-center text-muted-foreground text-lg">
                No insights published yet. Check back soon.
              </div>
            )}
          </div>
        )}
      </motion.div>
    </PageWrapper>
  );
}
