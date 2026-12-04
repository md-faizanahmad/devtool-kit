import { useRef, useState } from 'react';
import { Upload } from 'lucide-react';

interface PackageFileUploadProps {
  onFileSelect: (content: string, fileName: string) => void;
  disabled?: boolean;
}

const MAX_FILE_SIZE = 2 * 1024 * 1024;

export default function PackageFileUpload({
  onFileSelect,
  disabled = false,
}: PackageFileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState('');

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setError('');

    if (file.name !== 'package.json') {
      setError('Please select a file named package.json.');
      event.target.value = '';
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError('File size must not exceed 2 MB.');
      event.target.value = '';
      return;
    }

    try {
      const content = await file.text();

      onFileSelect(content, file.name);
    } catch {
      setError('Unable to read the selected file.');
    } finally {
      event.target.value = '';
    }
  };

  return (
    <div className="w-full space-y-3">
      <input
        ref={inputRef}
        type="file"
        accept=".json,application/json"
        onChange={handleFileChange}
        disabled={disabled}
        className="hidden"
        aria-label="Upload package.json"
      />

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={disabled}
        className="flex min-h-32 w-full flex-col items-center justify-center gap-3 border border-dashed border-border px-4 py-6 text-center transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Upload size={22} className="text-text-secondary" />

        <span className="space-y-1">
          <span className="block text-sm font-medium text-text">
            Upload package.json
          </span>
          <span className="block text-xs text-text-secondary">
            Select your project's package manifest · Maximum 2 MB
          </span>
        </span>
      </button>

      {error && (
        <p className="text-xs text-danger" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
