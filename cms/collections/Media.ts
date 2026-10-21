import type { CollectionConfig } from "payload";
import { publicRead, revalidateAfterChange, revalidateAfterDelete } from "../hooks";

export const Media: CollectionConfig = {
  slug: "media",
  admin: {
    group: "Admin",
  },
  access: {
    read: publicRead,
  },
  hooks: {
    afterChange: [revalidateAfterChange],
    afterDelete: [revalidateAfterDelete],
  },
  upload: {
    mimeTypes: ["image/*"],
  },
  fields: [
    {
      name: "alt",
      type: "text",
    },
  ],
};
