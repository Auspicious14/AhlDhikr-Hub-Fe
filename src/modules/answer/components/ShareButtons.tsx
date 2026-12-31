import { Facebook, Link as LinkIcon, Twitter } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/Button";

const ShareButtons = ({ question }: { question: string }) => {
  // Read at click time, so server and client render the same markup.
  const share = (build: (url: string, text: string) => string) =>
    window.open(build(encodeURIComponent(window.location.href), encodeURIComponent(question)), "_blank", "noopener,noreferrer");

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied.");
    } catch {
      toast.error("Could not copy the link.");
    }
  };

  return (
    <div className="flex items-center gap-1" role="group" aria-label="Share">
      <Button variant="ghost" size="icon" aria-label="Share on Twitter" onClick={() => share((u, t) => `https://twitter.com/intent/tweet?url=${u}&text=${t}`)}>
        <Twitter className="h-5 w-5" />
      </Button>
      <Button variant="ghost" size="icon" aria-label="Share on Facebook" onClick={() => share((u) => `https://www.facebook.com/sharer/sharer.php?u=${u}`)}>
        <Facebook className="h-5 w-5" />
      </Button>
      <Button variant="ghost" size="icon" aria-label="Copy link" onClick={copyLink}>
        <LinkIcon className="h-5 w-5" />
      </Button>
    </div>
  );
};

export default ShareButtons;
