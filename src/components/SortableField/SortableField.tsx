import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import type { ReactNode } from "react";

interface Props {
  id: string;
  children: ReactNode;
}

export const SortableField = ({ id, children }: Props) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({
      id,
    });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} className="flex items-center">
      <div
        className="flex cursor-grab text-slate-300"
        {...attributes}
        {...listeners}
      >
        <GripVertical size={18} />
      </div>
      {children}
    </div>
  );
};
