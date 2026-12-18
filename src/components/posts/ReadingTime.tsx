interface ReadingTimeProps {
  minutes?: number;
  tokens: number;
}

export default function ReadingTime({ minutes, tokens }: ReadingTimeProps) {
  return (
    <div className="site-micro mt-3">
      {minutes !== undefined && <>{minutes} min read, </>}
      <span title="Approximate token count, estimated from article text and math source. Counts vary by tokenizer.">
        ~{tokens.toLocaleString("en-US")} tokens
      </span>
    </div>
  );
}
