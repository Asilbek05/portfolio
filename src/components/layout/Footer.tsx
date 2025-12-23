export const Footer = () => {
  return (
    <footer className="relative z-10 bg-secondary border-t border-border-default py-8">
      <div className="container mx-auto px-6 text-center">
        <p className="text-text-secondary">
          © {new Date().getFullYear()} Your Name. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
