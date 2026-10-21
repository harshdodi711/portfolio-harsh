import type { CollectionConfig } from "payload";
import { publicRead, revalidateAfterChange, revalidateAfterDelete } from "../hooks";

export const Achievements: CollectionConfig = {
  slug: "achievements",
  orderable: true,
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "organization", "year"],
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
    { name: "title", type: "text", required: true },
    {
      type: "row",
      fields: [
        { name: "organization", type: "text", required: true },
        { name: "year", type: "text", required: true },
      ],
    },
    { name: "description", type: "textarea" },
  ],
};
