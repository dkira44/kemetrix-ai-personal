export function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto max-w-7xl px-4 py-6 text-xs text-neutral-500">
        © {new Date().getFullYear()} Kemetrix AI. MVP build.
      </div>
    </footer>
  );
}