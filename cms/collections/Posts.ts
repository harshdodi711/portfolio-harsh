import type { CollectionConfig } from "payload";
import {
  publishedOrLoggedIn,
  revalidateAfterChange,
  revalidateAfterDelete,
  slugFromTitle,
} from "../hooks";

export const Posts: CollectionConfig = {
  slug: "posts",
  labels: { singular: "Blog Post", plural: "Blog Posts" },
  defaultSort: "-publishedDate",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "publishedDate", "_status", "updatedAt"],
    group: "Content",
  },
  access: {
    read: publishedOrLoggedIn,
  },
  versions: {
    drafts: true,
  },
  hooks: {
    afterChange: [revalidateAfterChange],
    afterDelete: [revalidateAfterDelete],
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
      admin: {
        position: "sidebar",
        description: "URL: /blog/<slug>. Leave empty to generate from the title.",
      },
      hooks: {
        beforeValidate: [slugFromTitle],
      },
    },
    {
      name: "publishedDate",
      type: "date",
      required: true,
      defaultValue: () => new Date().toISOString(),
      admin: {
        position: "sidebar",
        date: { pickerAppearance: "dayOnly" },
      },
    },
    {
      name: "readTime",
      type: "text",
      admin: {
        position: "sidebar",
        description: 'e.g. "8 min read". Leave empty to calculate from the content.',
      },
    },
    {
      name: "tags",
      type: "text",
      hasMany: true,
      admin: {
        position: "sidebar",
      },
    },
    {
      name: "excerpt",
      type: "textarea",
      required: true,
    },
    {
      type: "row",
      fields: [
        {
          name: "coverImage",
          type: "upload",
          relationTo: "media",
        },
        {
          name: "coverImageUrl",
          label: "Cover image URL",
          type: "text",
          admin: {
            description: "Used when no cover image is uploaded.",
          },
        },
      ],
    },
    {
      name: "content",
      type: "code",
      required: true,
      admin: {
        language: "markdown",
        description: "Markdown: ## / ### headings, - lists, 1. lists, **bold**, *italic*, ``` code blocks, | tables |.",
      },
    },
  ],
};
