"use client";

import React, { useEffect, useState } from "react";

interface ProtectedEmailProps {
  className?: string;
  user?: string;
  domain?: string;
}

/**
 * Renders the contact email on the client to prevent clear-text email
 * harvesting in static HTML while keeping a working mailto link for users.
 */
export default function ProtectedEmail({
  className = "text-gray-300 hover:text-gold-300 transition-colors break-all",
  user = "khantoursnawabshah",
  domain = "gmail.com",
}: ProtectedEmailProps) {
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    setEmail(`${user}@${domain}`);
  }, [user, domain]);

  if (!email) {
    return (
      <span className={className}>
        {user} [at] {domain.replace(".", " [dot] ")}
      </span>
    );
  }

  return (
    <a href={`mailto:${email}`} className={className}>
      {email}
    </a>
  );
}
