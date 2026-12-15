import ContactPicker from "@/presentation/components/ContactPicker";

export default async function EditListPage({ searchParams }) {
  const { q = "" } = await searchParams;
  return <ContactPicker title="ویرایش مخاطب" basePath="/edit" query={q} />;
}
