import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Clock, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Blog() {
  const articles = [
    {
      title: "Importance of Preventive Healthcare",
      category: "Wellness",
      readTime: "5 min read",
      excerpt: "Why regular health checkups are crucial for early detection and prevention of chronic diseases.",
    },
    {
      title: "Managing Diabetes Effectively",
      category: "Lifestyle",
      readTime: "7 min read",
      excerpt: "Expert tips on diet, exercise, and medication management to keep your blood sugar levels in check.",
    },
    {
      title: "Heart Health: Warning Signs to Watch",
      category: "Cardiology",
      readTime: "6 min read",
      excerpt: "Recognize the early symptoms of cardiac issues that you should never ignore.",
    },
    {
      title: "Women's Health Awareness",
      category: "Gynecology",
      readTime: "8 min read",
      excerpt: "A comprehensive guide to hormonal balance, reproductive health, and wellness for women.",
    },
    {
      title: "Child Healthcare Guide for Parents",
      category: "Pediatrics",
      readTime: "4 min read",
      excerpt: "Essential milestones and vaccination schedules every parent should know.",
    },
  ];

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Health & Wellness Blog</h2>
            <p className="text-muted-foreground text-lg">
              Stay informed with the latest health tips, medical news, and insights from our experts.
            </p>
          </div>
          <Button asChild variant="outline" className="hidden md:flex rounded-full">
            <Link href="#">View All Articles <ArrowRight className="ml-2 w-4 h-4" /></Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Featured Post */}
          <motion.article 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 lg:col-span-2 group cursor-pointer"
          >
            <div className="bg-card rounded-3xl overflow-hidden border shadow-sm hover:shadow-xl transition-all h-full flex flex-col sm:flex-row">
              <div className="sm:w-2/5 bg-gradient-to-br from-primary/10 to-secondary/20 p-8 flex items-center justify-center">
                <div className="w-24 h-24 rounded-full bg-background flex items-center justify-center shadow-lg">
                  <span className="text-primary font-bold text-2xl">A+</span>
                </div>
              </div>
              <div className="p-8 sm:w-3/5 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-4">
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-wider">{articles[0].category}</span>
                  <span className="flex items-center text-sm text-muted-foreground"><Clock className="w-4 h-4 mr-1"/> {articles[0].readTime}</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{articles[0].title}</h3>
                <p className="text-muted-foreground mb-6 line-clamp-2">{articles[0].excerpt}</p>
                <div className="flex items-center text-primary font-semibold">
                  Read Article <ChevronRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </motion.article>

          {/* Standard Posts */}
          {articles.slice(1, 3).map((article, i) => (
            <motion.article 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * (i + 1) }}
              className="bg-card rounded-3xl overflow-hidden border shadow-sm hover:shadow-xl transition-all group cursor-pointer flex flex-col"
            >
              <div className="h-48 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700" />
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-4 mb-4">
                  <span className="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-xs font-bold uppercase tracking-wider">{article.category}</span>
                  <span className="flex items-center text-sm text-muted-foreground"><Clock className="w-4 h-4 mr-1"/> {article.readTime}</span>
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{article.title}</h3>
                <p className="text-muted-foreground text-sm mb-6 line-clamp-2">{article.excerpt}</p>
                <div className="mt-auto flex items-center text-primary font-semibold text-sm">
                  Read Article <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <Button asChild variant="outline" className="w-full sm:w-auto rounded-full">
            <Link href="#">View All Articles <ArrowRight className="ml-2 w-4 h-4" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
