import type { CollectionConfig } from "payload";
import {
  publishedOrLoggedIn,
  revalidateAfterChange,
  revalidateAfterDelete,
  slugFromTitle,
} from "../hooks";

const isClient = (data: Record<string, unknown> | undefined) => data?.type === "client";
const isPersonal = (data: Record<string, unknown> | undefined) => data?.type === "personal";

export const Projects: CollectionConfig = {
  slug: "projects",
  orderable: true,
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "type", "featured", "_status", "updatedAt"],
    description: "Client and personal projects. Drag rows to change the display order.",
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
        description: "URL: /projects/<slug>. Leave empty to generate from the title.",
      },
      hooks: {
        beforeValidate: [slugFromTitle],
      },
    },
    {
      name: "type",
      type: "select",
      required: true,
      defaultValue: "client",
      options: [
        { label: "Client", value: "client" },
        { label: "Personal", value: "personal" },
      ],
      admin: {
        position: "sidebar",
      },
    },
    {
      name: "featured",
      type: "checkbox",
      defaultValue: false,
      admin: {
        position: "sidebar",
        description: "Show on the homepage.",
      },
    },
    {
      name: "description",
      type: "textarea",
      required: true,
    },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      required: true,
    },
    {
      type: "row",
      fields: [
        {
          name: "liveUrl",
          label: "Live URL",
          type: "text",
        },
        {
          name: "githubUrl",
          label: "GitHub URL",
          type: "text",
        },
      ],
    },
    {
      name: "technologies",
      type: "text",
      hasMany: true,
    },
    {
      name: "highlights",
      label: "Features / Highlights",
      type: "array",
      labels: { singular: "Highlight", plural: "Highlights" },
      fields: [{ name: "text", type: "text", required: true }],
    },
    {
      name: "notes",
      type: "textarea",
      admin: {
        condition: isPersonal,
        description: "Optional extra paragraph shown under the description.",
      },
    },
    {
      type: "collapsible",
      label: "Client case study",
      admin: {
        condition: isClient,
      },
      fields: [
        {
          name: "timeline",
          type: "text",
          admin: {
            description: 'e.g. "Delivered in 2 weeks"',
          },
        },
        {
          name: "businessRequirements",
          type: "array",
          labels: { singular: "Requirement", plural: "Requirements" },
          fields: [{ name: "text", type: "text", required: true }],
        },
        {
          name: "outcome",
          type: "textarea",
        },
      ],
    },
    {
      name: "testimonials",
      type: "join",
      collection: "testimonials",
      on: "project",
      admin: {
        description: "Testimonials linked to this project. The first one is shown on the project page.",
      },
    },
  ],
};
