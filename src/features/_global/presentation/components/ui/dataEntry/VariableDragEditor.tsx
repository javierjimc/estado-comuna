import React from 'react';

interface Props {
  variables: string[];
  label?: string;
  onInsert: (v: string) => void;
}

export const VariableDragEditor: React.FC<Props> = ({ variables, label, onInsert }) => {
  return (
    <div className="flex flex-col gap-3">
      {label && <label className="text-sm font-medium text-gray-700">{label}</label>}
      <div className="flex flex-wrap gap-2 rounded-md border border-gray-200 bg-gray-50 p-3">
        {variables.map(v => (
          <div
            key={v}
            draggable
            onDragStart={e => e.dataTransfer.setData('variable', v)}
            onClick={() => onInsert(v)}
            className="cursor-pointer rounded-md border border-emerald-300 bg-emerald-100 px-2 py-1 text-sm text-emerald-700 hover:bg-emerald-200 active:bg-emerald-300"
          >
            {v}
          </div>
        ))}
      </div>
    </div>
  );
};
