import { SlidersHorizontal } from 'lucide-react';

interface AdminHintPillProps {
  text?: string;
}

export function AdminHintPill({
  text = 'Static Demo Data - Update anytime from your vintushtech Admin Portal in production',
}: AdminHintPillProps) {
  return (
    <div className="admin-hint-pill" role="note">
      <SlidersHorizontal size={13} aria-hidden="true" />
      <span>{text}</span>
    </div>
  );
}
