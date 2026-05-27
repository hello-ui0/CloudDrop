export default function Skeleton() {
  return (
    <div className="glass p-5 flex flex-col md:flex-row gap-5">
      <div className="md:w-64 aspect-video skeleton" />
      <div className="flex-1 space-y-3">
        <div className="h-4 w-2/3 skeleton" />
        <div className="h-3 w-1/3 skeleton" />
        <div className="flex gap-2 pt-3">
          <div className="h-8 w-20 skeleton" />
          <div className="h-8 w-20 skeleton" />
        </div>
        <div className="h-10 w-40 skeleton mt-4" />
      </div>
    </div>
  );
}
