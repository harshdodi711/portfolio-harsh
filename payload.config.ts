import path from "path";
import { fileURLToPath } from "url";
import { buildConfig } from "payload";
import { mongooseAdapter } from "@payloadcms/db-mongodb";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";

import { Users } from "./cms/collections/Users";
import { Media } from "./cms/collections/Media";
import { Projects } from "./cms/collections/Projects";
import { Posts } from "./cms/collections/Posts";
import { Testimonials } from "./cms/collections/Testimonials";
import { Experience } from "./cms/collections/Experience";
import { Education } from "./cms/collections/Education";
import { Achievements } from "./cms/collections/Achievements";
import { Profile } from "./cms/globals/Profile";
import { Skills } from "./cms/globals/Skills";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: " | Portfolio CMS",
    },
  },
  collections: [
    Projects,
    Posts,
    Testimonials,
    Experience,
    Education,
    Achievements,
    Media,
    Users,
  ],
  globals: [Profile, Skills],
  secret: process.env.PAYLOAD_SECRET || "",
  db: mongooseAdapter({
    url: process.env.DATABASE_URI || "",
  }),
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  plugins: [
    // Vercel's filesystem is read-only, so uploads go to Vercel Blob when a token is set.
    // Locally (no token) uploads are stored in ./media.
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  ],
});
