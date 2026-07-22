export function PageHeader({
  emoji,
  title,
  description,
}: {
  emoji: string
  title: string
  description?: string
}) {
  return (
    <div className="mb-6">
      <h1 className="text-xl md:text-2xl font-semibold tracking-tight flex items-center gap-2">
        <span>{emoji}</span> {title}
      </h1>
      {description && <p className="text-sm text-muted-foreground mt-1">{description}</p>}
    </div>
  )
}
