import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { db } from "./db";
import { projects, blogPosts } from "@shared/schema";

async function seedDatabase() {
  const existingProjects = await storage.getProjects();
  if (existingProjects.length === 0) {
    await db.insert(projects).values([
      {
        title: "E-Commerce Platform",
        description: "A high-performance modern e-commerce platform built with React, Node.js, and Stripe integration.",
        imageUrl: "https://images.unsplash.com/photo-1661956602116-aa6865609028?auto=format&fit=crop&q=80&w=800",
        category: "Web Development",
        technologies: ["React", "Node.js", "Stripe", "PostgreSQL"],
        link: "https://example.com",
        featured: true,
      },
      {
        title: "Fintech Dashboard",
        description: "Financial analytics dashboard providing real-time insights and data visualization.",
        imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
        category: "UI/UX Design",
        technologies: ["Figma", "React", "D3.js", "TailwindCSS"],
        link: "https://example.com",
        featured: true,
      },
      {
        title: "AI Writing Assistant",
        description: "An AI-powered writing tool that helps generate creative content and marketing copy.",
        imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
        category: "Artificial Intelligence",
        technologies: ["OpenAI API", "Next.js", "Tailwind", "Vercel"],
        link: "https://example.com",
        featured: false,
      }
    ]);
  }

  const existingPosts = await storage.getBlogPosts();
  if (existingPosts.length === 0) {
    await db.insert(blogPosts).values([
      {
        title: "The Future of Web Development in 2024",
        slug: "future-of-web-development-2024",
        excerpt: "Exploring the latest trends and technologies shaping the web development landscape.",
        content: "Web development is evolving rapidly. From AI-driven development tools to edge computing, the landscape is shifting... Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        coverImage: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800",
        published: true,
      },
      {
        title: "Mastering Framer Motion for React",
        slug: "mastering-framer-motion-react",
        excerpt: "A comprehensive guide to creating stunning animations in your React applications.",
        content: "Animations can make or break a user experience. Framer motion provides a simple yet powerful API for React... Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
        published: true,
      }
    ]);
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Seed the database
  seedDatabase().catch(console.error);

  app.get(api.projects.list.path, async (req, res) => {
    const projectsList = await storage.getProjects();
    res.json(projectsList);
  });

  app.get(api.projects.get.path, async (req, res) => {
    const project = await storage.getProject(Number(req.params.id));
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.json(project);
  });

  app.get(api.blogPosts.list.path, async (req, res) => {
    const posts = await storage.getBlogPosts();
    res.json(posts);
  });

  app.get(api.blogPosts.get.path, async (req, res) => {
    const post = await storage.getBlogPost(Number(req.params.id));
    if (!post) {
      return res.status(404).json({ message: 'Blog post not found' });
    }
    res.json(post);
  });

  app.get(api.blogPosts.getBySlug.path, async (req, res) => {
    const post = await storage.getBlogPostBySlug(req.params.slug);
    if (!post) {
      return res.status(404).json({ message: 'Blog post not found' });
    }
    res.json(post);
  });

  app.post(api.contact.create.path, async (req, res) => {
    try {
      const input = api.contact.create.input.parse(req.body);
      const message = await storage.createContactMessage(input);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  return httpServer;
}