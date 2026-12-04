import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import { PHOTO_QUALITY, isRemote, type Photo as PhotoT } from "@/lib/images";

type Props = {
  photo: PhotoT;
  lang: Locale;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
};

/** A cover-fitted photo that fills its (positioned, sized) parent box. */
export function Photo({ photo, lang, sizes = "100vw", priority, className = "", imgClassName = "" }: Props) {
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? "" : "relative"} overflow-hidden bg-stone ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt[lang]}
        fill
        sizes={sizes}
        priority={priority}
        unoptimized={isRemote(photo)}
        quality={PHOTO_QUALITY}
        className={`object-cover ${imgClassName}`}
      />
    </div>
  );
}
