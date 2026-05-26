type GeneratedArtifactImageProps = {
  title: string;
  description: string;
  src?: string;
};

export function GeneratedArtifactImage({ title, description, src }: GeneratedArtifactImageProps) {
  if (!src) {
    return null;
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-950/40 shadow-glass">
      <div className="border-b border-white/10 px-5 py-4">
        <p className="text-sm font-semibold text-white">{title}</p>
        <p className="mt-1 text-sm leading-6 text-slate-300">{description}</p>
      </div>
      <div className="bg-black/20 p-4">
        <img src={src} alt={title} className="h-auto w-full rounded-2xl border border-white/10 object-contain" />
      </div>
    </div>
  );
}
