import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

export function useBlogPosts() {
  return useQuery({
    queryKey: [api.blogPosts.list.path],
    queryFn: async () => {
      const res = await fetch(api.blogPosts.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch blog posts");
      const data = await res.json();
      return api.blogPosts.list.responses[200].parse(data);
    },
  });
}

export function useBlogPost(id: number | null) {
  return useQuery({
    queryKey: [api.blogPosts.get.path, id],
    queryFn: async () => {
      if (!id) return null;
      const url = buildUrl(api.blogPosts.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch blog post");
      const data = await res.json();
      return api.blogPosts.get.responses[200].parse(data);
    },
    enabled: !!id,
  });
}

export function useBlogPostBySlug(slug: string | null) {
  return useQuery({
    queryKey: [api.blogPosts.getBySlug.path, slug],
    queryFn: async () => {
      if (!slug) return null;
      const url = buildUrl(api.blogPosts.getBySlug.path, { slug });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch blog post");
      const data = await res.json();
      return api.blogPosts.getBySlug.responses[200].parse(data);
    },
    enabled: !!slug,
  });
}
