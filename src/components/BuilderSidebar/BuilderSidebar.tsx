export const BuilderSidebar = () => {
  return (
    <aside className="border-r p-4">
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide">Fields</h2>

      <div className="space-y-2">
        <button className="w-full rounded border p-2 text-left">Single Line Text</button>

        <button className="w-full rounded border p-2 text-left">Number</button>

        <button className="w-full rounded border p-2 text-left">Date</button>
      </div>
    </aside>
  );
};
