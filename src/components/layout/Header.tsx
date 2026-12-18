import Link from "next/link";

interface HeaderProps {
  name: string;
  bio: string;
}

export default function Header({ name, bio }: HeaderProps) {
  return (
    <header className="site-header">
      <h1 className="text-2xl font-semibold mb-2 tracking-tight leading-tight">
        <Link href="/">{name}</Link>
      </h1>
      <p className="site-micro mt-3">{bio}</p>
      <nav aria-label="Main navigation" className="site-nav site-micro">
        <Link href="/">writing</Link>
        <Link href="/about">about</Link>
        <Link href="/archive">archive</Link>
      </nav>
    </header>
  );
}
