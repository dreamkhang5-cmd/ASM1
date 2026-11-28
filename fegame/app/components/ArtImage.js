"use client";
import { useState } from "react";
import Image from "next/image";

// Ảnh chưa có sẵn: nếu file hỏng thì hiện khung thay thế, không để img vỡ.
export default function ArtImage({ src, alt, className = "", sizes = "100vw" }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={`art-fallback ${className}`.trim()} role="img" aria-label={alt}>
        <span>Ảnh sẽ được bổ sung</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      unoptimized
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
