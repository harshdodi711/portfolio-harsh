import { revalidatePath } from "next/cache";
import type {
  Access,
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  FieldHook,
  GlobalAfterChangeHook,
} from "payload";

// Purge every statically rendered page so edits show up immediately.
const revalidateSite = () => {
  try {
    revalidatePath("/", "layout");
  } catch {
    // Not inside a Next.js request (e.g. `npm run seed`) — nothing to purge.
  }
};

export const revalidateAfterChange: CollectionAfterChangeHook = ({ doc }) => {
  revalidateSite();
  return doc;
};

export const revalidateAfterDelete: CollectionAfterDeleteHook = ({ doc }) => {
  revalidateSite();
  return doc;
};

export const revalidateGlobal: GlobalAfterChangeHook = ({ doc }) => {
  revalidateSite();
  return doc;
};

export const publicRead: Access = () => true;

// Anyone can read published docs; logged-in editors can also read drafts.
export const publishedOrLoggedIn: Access = ({ req: { user } }) =>
  user ? true : { _status: { equals: "published" } };

export const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");

// Fills the slug from the title when it is left empty.
export const slugFromTitle: FieldHook = ({ value, data }) =>
  value ? slugify(value) : data?.title ? slugify(data.title) : value;
