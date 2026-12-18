interface FooterProps {
  githubUrl: string;
}

export default function Footer({ githubUrl }: FooterProps) {
  return (
    <footer className="site-footer site-micro">
      <p>
        <a
          href={githubUrl}
          className="hover:opacity-60 transition-opacity"
          target="_blank"
          rel="noopener noreferrer"
        >
          github ↗
        </a>
      </p>
      <p className="text-[#888]">
        Press <kbd className="kbd">/ </kbd> or <kbd className="kbd">⌘K</kbd> to search
      </p>
    </footer>
  );
}
