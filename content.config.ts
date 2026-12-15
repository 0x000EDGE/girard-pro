import { defineCollection, defineContentConfig, z } from "@nuxt/content";
import type { ZodType } from 'zod'
import type { BadgeProps } from '@nuxt/ui'


const createBaseSchema = () =>
    z.object({
        title: z.string(),
        description: z.string(),
    });

const createButtonSchema = () =>
    z.object({
        label: z.string(),
        icon: z.string().optional(),
        to: z.string().optional(),
        color: z
            .enum(["primary", "neutral", "success", "warning", "error", "info"])
            .optional(),
        size: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
        variant: z
            .enum(["solid", "outline", "subtle", "soft", "ghost", "link"])
            .optional(),
        target: z.enum(["_blank", "_self"]).optional(),
    });

const createImageSchema = () =>
    z.object({
        src: z.string().editor({ input: "media" }),
        alt: z.string(),
    });

const createAuthorSchema = () =>
    z.object({
        name: z.string(),
        description: z.string().optional(),
        username: z.string().optional(),
        twitter: z.string().optional(),
        to: z.string().optional(),
        avatar: createImageSchema().optional(),
    });

const createTestimonialSchema = () =>
    z.object({
        quote: z.string(),
        author: createAuthorSchema(),
    });

const createLinksSchema = () =>
    z.object({
        label: z.string(),
        color: z.string(),
        variant: z.string(),
        trailingIcon: z.string(),
        to: z.string(),
    })

const createBadgeSchema = () =>
    z.object({
      label: z.union([z.string(), z.number()]).optional(),
      color: z.enum(['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral']).optional(),
      variant: z.enum(['solid', 'outline', 'soft', 'subtle']).optional(),
      size: z.enum(['xs', 'sm', 'md', 'lg', 'xl']).optional(),
      icon: z.string().optional(),
      trailingIcon: z.string().optional(),
      leadingIcon: z.string().optional(),
      leading: z.boolean().optional(),
      trailing: z.boolean().optional(),
      square: z.boolean().optional(),
    }) satisfies ZodType<Partial<BadgeProps>>

const createFeatureSchema = () =>
              z.object({
                title: z.string(),
                description: z.string().optional(),
                icon: z.string().optional(),
                to: z.string().optional()
              })

export default defineContentConfig({
    collections: {
        /* PAGES */
        accueil: defineCollection({
            type: "page",
            source: "index.yml",
            schema: z.object({
                hero: z.object({
                    image: createImageSchema(),
                }),
                about: createBaseSchema(),
                projects: createBaseSchema().extend({
                    links: z.array(createButtonSchema())
                }),
                articles: createBaseSchema().extend({
                    links: z.array(createButtonSchema())
                })
            }),
        }),
        projects: defineCollection({
            type: "page",
            source: "projects.yml",
            schema: z.object({
                links: z.array(createButtonSchema()),
            }),
        }),
        prestations: defineCollection({
            type: "page",
            source: "prestations.yml",
            schema: z.object({
                prestations: z.array(createFeatureSchema())
            })
        }),
        blog: defineCollection({
            type: "page",
            source: "blog.yml",
            schema: z.object({
                links: z.array(createButtonSchema()),
            }),
        }),
        about: defineCollection({
            type: "page",
            source: "about.yml",
            schema: z.object({
                hero: z.object({
                    image: createImageSchema(),
                }),
                presentation: z.array(z.string()),
                experience: createBaseSchema().extend({
                    items: z.array(
                        z.object({
                            date: z.date(),
                            position: z.string(),
                            company: z.object({
                                name: z.string(),
                                url: z.string(),
                                logo: z.string().editor({ input: "icon" }),
                                color: z.string(),
                            }),
                        }),
                    ),
                }),
                cta: createBaseSchema().extend({
                    variant: z.enum(["outline", "solid", "soft", "subtle", "naked"]).optional(),
                    links: z.array(createButtonSchema())
                })
            }),
        }),

        /* DATAS */
        listProjects: defineCollection({
            type: "data",
            source: "projects/*.yml",
            schema: z.object({
                title: z.string().nonempty(),
                description: z.string().nonempty(),
                image: z.string().nonempty().editor({ input: "media" }),
                to: z.string().nonempty(),
                badges: z.array(z.string()),
                date: z.date(),
            }),
        }),

        /* ARTICLES */
        articles: defineCollection({
            type: "page",
            source: "articles/*.md",
            schema: z.object({
                minRead: z.number(),
                date: z.date(),
                image: z.string().nonempty().editor({ input: "media" }),
                author: createAuthorSchema(),
                badge: createBadgeSchema(),
            }),
        }),
    },
});
