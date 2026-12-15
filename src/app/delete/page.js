import ContactPicker from "@/presentation/components/ContactPicker";

export default async function DeleteListPage({ searchParams }) {
  const { q = "" } = await searchParams;
  return <ContactPicker title="حذف مخاطب" basePath="/delete" query={q} />;
}
