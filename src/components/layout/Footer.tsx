export default function Footer() {
  return (
    <footer className="bg-card border-t border-border py-6 text-center relative z-[1]">
      <div className="container mx-auto px-4">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Ismail Yusuf. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
