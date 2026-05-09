'use client';
import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, X, FileText } from 'lucide-react';

interface FileUploaderProps {
  onFilesAdded: (files: File[]) => void;
  files?: File[];
  onRemove?: (index: number) => void;
  multiple?: boolean;
  label?: string;
  subLabel?: string;
  accept?: Record<string, string[]>;
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1048576).toFixed(1)} MB`;
}

export default function FileUploader({
  onFilesAdded,
  files = [],
  onRemove,
  multiple = false,
  label = 'Drop your PDF here',
  subLabel = 'or click to browse',
  accept = { 'application/pdf': ['.pdf'] },
}: FileUploaderProps) {
  const onDrop = useCallback(
    (accepted: File[]) => {
      onFilesAdded(accepted);
    },
    [onFilesAdded]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple,
    accept,
  });

  return (
    <div>
      <div
        {...getRootProps()}
        className={`cursor-pointer rounded-2xl border-2 border-dashed p-10 text-center transition-all ${
          isDragActive
            ? 'border-violet-500 bg-violet-50 dropzone-active'
            : 'border-neutral-200 bg-neutral-50 hover:border-violet-300 hover:bg-violet-50/50'
        }`}
      >
        <input {...getInputProps()} />
        <UploadCloud
          className={`mx-auto mb-4 h-12 w-12 ${isDragActive ? 'text-violet-500' : 'text-neutral-300'} transition-colors`}
        />
        <p className="text-base font-semibold text-neutral-700">{label}</p>
        <p className="mt-1 text-sm text-neutral-400">{subLabel}</p>
        <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-500">
          <span>PDF only</span>
          {multiple && <span>• Multiple files supported</span>}
        </div>
      </div>

      {files.length > 0 && onRemove && (
        <ul className="mt-4 space-y-2">
          {files.map((f, i) => (
            <li
              key={`${f.name}-${i}`}
              className="flex items-center justify-between rounded-xl border border-neutral-100 bg-white px-4 py-3 shadow-sm"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-100">
                  <FileText className="h-4 w-4 text-violet-600" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-neutral-800">{f.name}</p>
                  <p className="text-xs text-neutral-400">{formatBytes(f.size)}</p>
                </div>
              </div>
              <button
                onClick={() => onRemove(i)}
                className="ml-3 shrink-0 rounded-full p-1.5 text-neutral-400 transition hover:bg-red-50 hover:text-red-500"
                aria-label="Remove file"
              >
                <X className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
