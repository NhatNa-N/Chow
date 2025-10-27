// ToggleCollapsedButton.tsx
import { SquareMenu } from "lucide-react";
import { createPortal } from "react-dom";

export default function ToggleCollapsedButton({
  onClick,
}: {
  onClick: () => void;
}) {
  return createPortal(
    <button
      className="fixed z-[99999] top-4 xl:right-10 right-4 hover"
      onClick={onClick}>
      <SquareMenu />
    </button>,

    document.body
  );
}
