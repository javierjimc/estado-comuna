import { type FC } from 'react';
import { Link } from 'react-router-dom';

interface IItem {
  name: string;
  description: string;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
}

interface IItemListProps {
  items: IItem[];
}

const StackedList: FC<IItemListProps> = ({ items }) => {
  return (
    <ul
      role="list"
      className="divide-y divide-gray-100 overflow-hidden bg-white shadow-sm ring-1 ring-gray-900/5 sm:rounded-xl dark:divide-gray-700 dark:bg-gray-800 dark:ring-gray-700"
    >
      {items.map((item, index) => (
        <li
          key={index}
          className={`relative flex justify-between gap-x-6 px-4 py-5 ${
            item.disabled
              ? 'cursor-not-allowed text-gray-400 dark:text-gray-600'
              : 'cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700'
          } sm:px-6`}
        >
          <div className="flex min-w-0 gap-x-4">
            <div className="min-w-0 flex-auto">
              {item.disabled ? (
                <>
                  <p className="text-md leading-6 font-semibold">{item.name}</p>
                  <p className="mt-1 text-xs leading-5 text-gray-300 dark:text-gray-700">{item.description}</p>
                </>
              ) : item.href ? (
                <Link to={item.href}>
                  <span className="absolute inset-x-0 -top-px bottom-0" />
                  <p className="text-sm leading-6 font-semibold text-gray-900 dark:text-gray-100">{item.name}</p>
                  <p className="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">{item.description}</p>
                </Link>
              ) : item.onClick ? (
                <button onClick={item.onClick} className="w-full text-left">
                  <p className="text-md leading-6 font-semibold text-gray-900 dark:text-gray-100">{item.name}</p>
                  <p className="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">{item.description}</p>
                </button>
              ) : null}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
};

export { StackedList };
