import { createServerClient } from "../../../../api/supabase-server";

export default async function ModalityPage({ params }) {
  const supabase = createServerClient();
  const { slug } = params;

  const { data: modality, error } = await supabase
    .from("therapy_modalities")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error || !modality) {
    return <p className="p-6">Not found</p>;
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <p className="text-gray-500">Slug: {slug}</p>

      <h1 className="text-3xl font-bold mb-4">{modality.name}</h1>

      <h2 className="text-xl font-semibold mb-2">About this therapy</h2>

      <p>{modality.full_description}</p>
    </div>
  );
}
