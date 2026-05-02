import { DocumentCard } from "@/components/documents/DocumentCard";
import { addDays, subDays } from "date-fns";

export default function Home() {
  const today = new Date();

  const mockDocuments = [
    {
      id: "1",
      name: "Driver's License",
      category: "Personal ID",
      expiryDate: addDays(today, 120).toISOString(),
    },
    {
      id: "2",
      name: "Car Insurance",
      category: "Vehicle",
      expiryDate: addDays(today, 15).toISOString(),
    },
    {
      id: "3",
      name: "Passport",
      category: "Travel",
      expiryDate: subDays(today, 5).toISOString(),
    },
  ];

  return (
    <main className="min-h-screen p-8 bg-muted/10">
      <div className="max-w-5xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Document Renewal Tracker</h1>
          <p className="text-muted-foreground mt-2">Manage your important documents and stay ahead of expirations.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockDocuments.map((doc) => (
            <DocumentCard key={doc.id} {...doc} />
          ))}
        </div>
      </div>
    </main>
  );
}
