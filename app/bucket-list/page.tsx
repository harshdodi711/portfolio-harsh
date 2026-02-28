import { BucketList } from "@/components/sections/BucketList";
import { Navigation } from "@/components/Navigation";

export default function BucketListPage() {
  return (
    <main className="min-h-screen bg-gradient-luxury-subtle">
      <Navigation />
      <BucketList />
    </main>
  );
}
