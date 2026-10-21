import type { GlobalConfig } from "payload";
import { publicRead, revalidateGlobal } from "../hooks";

export const Skills: GlobalConfig = {
  slug: "skills",
  admin: {
    group: "About",
  },
  access: {
    read: publicRead,
  },
  hooks: {
    afterChange: [revalidateGlobal],
  },
  fields: [
    {
      name: "categories",
      type: "array",
      labels: { singular: "Category", plural: "Categories" },
      admin: {
        description: "Every category and skill listed here is shown on the About page, in this order.",
      },
      fields: [
        { name: "name", type: "text", required: true },
        { name: "skills", type: "text", hasMany: true },
      ],
    },
  ],
};
