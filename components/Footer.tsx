export function Footer() {
  return (
    <footer className="border-t py-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            Demo only — No data leaves your device. All detection is client-side simulation.
          </p>
          <p className="text-sm text-muted-foreground">
            © 2025 AICAG. Built with Next.js & Tailwind.
          </p>
        </div>
      </div>
    </footer>
  );
}
