export function Field({
  id,
  label,
  placeholder,
  type = 'text',
  textarea = false,
}: {
  id: string
  label: string
  placeholder?: string
  type?: string
  textarea?: boolean
}) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground"
      >
        {label}
      </label>
      {textarea ? (
        <textarea
          id={id}
          rows={4}
          placeholder={placeholder}
          className="resize-none border border-border bg-background px-3 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-accent"
        />
      ) : (
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          className="border-b border-border bg-transparent pb-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-accent"
        />
      )}
    </div>
  )
}
