import RequestForm from "../../components/requestform";

export default function RequestPage() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-6">Request a Skill</h1>
      <RequestForm />
    </section>
  );
}
