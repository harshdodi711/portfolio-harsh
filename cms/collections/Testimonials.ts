import type { CollectionConfig } from "payload";
import { publicRead, revalidateAfterChange, revalidateAfterDelete } from "../hooks";

export const Testimonials: CollectionConfig = {
  slug: "testimonials",
  orderable: true,
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "company", "project", "showOnHomepage"],
    description: "Drag rows to change the homepage carousel order.",
    group: "Content",
  },
  access: {
    read: publicRead,
  },
  hooks: {
    afterChange: [revalidateAfterChange],
    afterDelete: [revalidateAfterDelete],
  },
  fields: [
    {
      type: "row",
      fields: [
        { name: "name", type: "text", required: true },
        { name: "role", type: "text" },
        { name: "company", type: "text" },
      ],
    },
    {
      name: "content",
      type: "textarea",
      required: true,
    },
    {
      type: "row",
      fields: [
        {
          name: "rating",
          type: "number",
          required: true,
          defaultValue: 5,
          min: 1,
          max: 5,
        },
        {
          name: "avatar",
          type: "text",
          admin: { description: "Initials shown in the avatar. Leave empty to derive from the name." },
        },
      ],
    },
    {
      name: "project",
      type: "relationship",
      relationTo: "projects",
      admin: {
        position: "sidebar",
        description: "Also show this testimonial on the project's page.",
      },
    },
    {
      name: "showOnHomepage",
      type: "checkbox",
      defaultValue: true,
      admin: {
        position: "sidebar",
      },
    },
  ],
};
