import { useParams } from "react-router-dom";

function StatusPage() {
  const { status } = useParams();

  return (
    <section>
      <h2 className="text-3xl font-bold">Status: {status}</h2>
      <p className="mt-2 text-slate-600">
        This page will show items filtered by status.
      </p>
    </section>
  );
}

export default StatusPage;