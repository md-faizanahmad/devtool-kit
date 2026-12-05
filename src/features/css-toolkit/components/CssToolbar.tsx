import type { CssOperation, CssOperationOption } from '../css-toolkit-types';

interface CssToolbarProps {
  activeOperation: CssOperation;
  onOperationChange: (operation: CssOperation) => void;
}

const operations: CssOperationOption[] = [
  {
    label: 'Format',
    value: 'format',
    description: 'Beautify CSS',
  },
  {
    label: 'Minify',
    value: 'minify',
    description: 'Compress CSS',
  },
  {
    label: 'Validate',
    value: 'validate',
    description: 'Check CSS syntax',
  },
  {
    label: 'CSS to SCSS',
    value: 'scss',
    description: 'Convert CSS into SCSS',
  },
];

const CssToolbar = ({
  activeOperation,
  onOperationChange,
}: CssToolbarProps) => {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {operations.map((operation) => (
        <button
          key={operation.value}
          type="button"
          onClick={() => onOperationChange(operation.value)}
          title={operation.description}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            activeOperation === operation.value
              ? 'bg-primary text-white'
              : 'bg-surface-secondary text-text-secondary hover:bg-surface-tertiary'
          }`}
        >
          {operation.label}
        </button>
      ))}
    </div>
  );
};

export default CssToolbar;
