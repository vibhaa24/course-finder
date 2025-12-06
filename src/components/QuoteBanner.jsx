import React, { useEffect, useState } from "react";

export default function QuoteBanner() {
  const [quote, setQuote] = useState(null);

  useEffect(() => {
    let mounted = true;
    fetch("https://api.quotable.io/random")
      .then(r => r.json())
      .then(data => { if (mounted) setQuote(data); })
      .catch(() => { if (mounted) setQuote({ content: "Keep learning. Keep growing.", author: "Unknown" }); });
    return () => { mounted = false; };
  }, []);

  return (
    <div className="quote-banner" role="note">
      <em>{quote ? `"${quote.content}" — ${quote.author}` : "Loading..."}</em>
    </div>
  );
}
