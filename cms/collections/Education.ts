import type { CollectionConfig } from "payload";
import { publicRead, revalidateAfterChange, revalidateAfterDelete } from "../hooks";

export const Education: CollectionConfig = {
  slug: "education",
  labels: { singular: "Education", plural: "Education" },
  orderable: true,
  admin: {
    useAsTitle: "degree",
    defaultColumns: ["degree", "institution", "period"],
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
    { name: "degree", type: "text", required: true },
    { name: "institution", type: "text", required: true },
    {
      type: "row",
      fields: [
        { name: "period", type: "text", required: true },
        { name: "location", type: "text" },
        {
          name: "score",
          type: "text",
          admin: { description: 'e.g. "9.34 CGPA" or "82.31%"' },
        },
      ],
    },
    { name: "description", type: "textarea" },
  ],
};
