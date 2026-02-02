import { type FC } from 'react';

interface IDividerProps {
  title?: string;
}

export const Divider: FC<IDividerProps> = ({ title }) => {
  if (!title) {
    return <div className="my-2 border-t border-gray-300" />;
  }

  return (
    <div className="my-2 flex items-center gap-3">
      <h2 className="text-base/7 font-semibold text-gray-900 dark:text-gray-50">{title}</h2>
      <div className="flex-1 border-t border-gray-300"></div>
    </div>
  );
};
