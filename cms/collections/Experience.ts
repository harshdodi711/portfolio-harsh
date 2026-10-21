import type { CollectionConfig } from "payload";
import { publicRead, revalidateAfterChange, revalidateAfterDelete } from "../hooks";

export const Experience: CollectionConfig = {
  slug: "experience",
  labels: { singular: "Experience", plural: "Experience" },
  orderable: true,
  admin: {
    useAsTitle: "company",
    defaultColumns: ["company", "role", "period"],
    description: "Drag rows to change the display order.",
    group: "About",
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
        { name: "company", type: "text", required: true },
        { name: "role", type: "text", required: true },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "period",
          type: "text",
          required: true,
          admin: { description: 'e.g. "July 2025 - Present"' },
        },
        { name: "location", type: "text" },
      ],
    },
    {
      name: "description",
      type: "textarea",
    },
    {
      name: "responsibilities",
      type: "array",
      labels: { singular: "Responsibility", plural: "Responsibilities" },
      fields: [{ name: "text", type: "textarea", required: true }],
    },
    {
      name: "technologies",
      type: "text",
      hasMany: true,
    },
  ],
};
