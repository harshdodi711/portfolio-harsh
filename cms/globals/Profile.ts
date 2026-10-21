import type { GlobalConfig } from "payload";
import { publicRead, revalidateGlobal } from "../hooks";

export const Profile: GlobalConfig = {
  slug: "profile",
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
      type: "row",
      fields: [
        { name: "name", type: "text", required: true },
        { name: "title", type: "text", required: true },
      ],
    },
    {
      name: "bio",
      type: "textarea",
      required: true,
    },
    {
      type: "row",
      fields: [
        { name: "email", type: "email", required: true },
        { name: "phone", type: "text" },
        { name: "location", type: "text" },
      ],
    },
    {
      name: "availability",
      type: "text",
    },
    {
      name: "profileImage",
      type: "upload",
      relationTo: "media",
      admin: { description: "Shown on the About page. Falls back to /me.png." },
    },
    {
      name: "socials",
      type: "group",
      fields: [
        {
          type: "row",
          fields: [
            { name: "github", label: "GitHub", type: "text" },
            { name: "linkedin", label: "LinkedIn", type: "text" },
          ],
        },
      ],
    },
  ],
};
