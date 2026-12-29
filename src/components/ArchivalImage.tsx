import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface ArchivalImageProps {
  src?: string;
  alt: string;
  className?: string;
  caption?: string;
}

export function ArchivalImage({ src, alt, className = '', caption }: ArchivalImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="w-full h-full flex flex-col">
      <div className={`relative w-full overflow-hidden bg-[#EAE3D7] dark:bg-[#231F1B] ${className}`}>
        {src && !failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F4F0E8] to-[#E5DED2] dark:from-[#231F1B] dark:to-[#1C1916]">
            <BookOpen className="w-10 h-10 text-[#7C5A2C] dark:text-[#C9A36B] mb-3 opacity-70" />
            <span className="text-sm font-editorial text-[#57534E] dark:text-[#C2B9AC] max-w-xs">
              {alt}
            </span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="text-xs italic text-[#78716C] dark:text-[#968D80] mt-2">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
