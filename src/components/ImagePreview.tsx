import { Expand } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

type Props = {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
};

export default function ImagePreview({ src, alt, className = "", imageClassName = "" }: Props) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button type="button" className={`image-preview ${className}`} aria-label={`View image: ${alt}`}>
          <img src={src} alt={alt} loading="lazy" decoding="async" className={imageClassName}/>
          <span className="image-expand" aria-hidden="true"><Expand size={18}/></span>
        </button>
      </DialogTrigger>
      <DialogContent className="media-dialog max-w-[min(94vw,1000px)]" aria-describedby={undefined}>
        <DialogTitle className="pr-8 text-base md:text-xl">{alt}</DialogTitle>
        <img src={src} alt={alt} decoding="async" className="w-full max-h-[72vh] object-contain rounded-lg"/>
      </DialogContent>
    </Dialog>
  );
}
