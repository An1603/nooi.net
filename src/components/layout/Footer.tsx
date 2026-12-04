export function Footer() {
  return (
    <footer className="border-t border-border p-4 text-center text-sm text-muted-foreground">
      <p>
        &copy; {new Date().getFullYear()} NOOI · nooi.net
      </p>
      <p className="mt-1 text-xs">
        Liên hệ:{' '}
        <a href="mailto:hi@nooi.net" className="underline hover:text-foreground transition-colors">
          hi@nooi.net
        </a>
      </p>
    </footer>
  );
}
