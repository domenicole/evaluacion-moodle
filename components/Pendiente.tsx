export default function Pendiente({ titulo, responsable }: { titulo: string; responsable: string }) {
  return (
    <div className="rounded-xl border-2 border-dashed border-slate-300 bg-white p-6 text-center text-slate-500">
      <p className="font-semibold">{titulo}</p>
      <p className="text-sm">Pendiente · {responsable}</p>
    </div>
  );
}
