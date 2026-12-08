import { ListingCard } from "@/components/listing-card";
import { listings } from "@/lib/mock-data";
import { MyProfile } from "@/components/myprofile";
import { Section } from "@/components/section";
import { ListingBrowser } from "@/components/listing-browser";
export default function HomePage() {
  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="mb-6 text-3xl font-bold">CampusMart</h1>
      <MyProfile name="Razii" semester="6th" department="Computer Science" />

      <Section title="Latest listings">
        <p>Fresh from your classmates.</p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
          <ListingBrowser listings={listings} />
        </div>
      </Section>
    </main>
  );
}

