import { ASPECT_RATIOS } from "../types";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  //   Redo,
  Scissors,
  //   Undo,
  Zap,
} from "lucide-react";

interface ToolbarProps {
  onPrev: () => void;
  onNext: () => void;
  onCrop: () => void;
  onDownload: () => void;
  onDownloadAll: () => void;
  onSetAspectRatio: (ratio: number) => void;
  currentAspect: number;
  currentIndex: number;
  totalImages: number;
  canPrev: boolean;
  canNext: boolean;
  hasCroppedImages: boolean;
}

export const Toolbar: React.FC<ToolbarProps> = (props) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-2 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
      {/* Navigation & Info */}
      <div className="flex items-center gap-2">
        <button
          onClick={props.onPrev}
          disabled={!props.canPrev}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50"
        >
          <ChevronLeft />
        </button>
        <span className="font-mono text-sm">
          {props.currentIndex + 1} / {props.totalImages}
        </span>
        <button
          onClick={props.onNext}
          disabled={!props.canNext}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50"
        >
          <ChevronRight />
        </button>
      </div>

      {/* Aspect Ratios */}
      <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 p-1 rounded-lg">
        {ASPECT_RATIOS.map((ratio, idx) => (
          <button
            key={ratio.text}
            onClick={() => props.onSetAspectRatio(ratio.value)}
            className={`px-3 py-1 text-sm rounded-md transition-colors ${
              props.currentAspect === ratio.value
                ? "bg-blue-500 text-white"
                : "hover:bg-gray-200 dark:hover:bg-gray-600"
            }`}
          >
            {ratio.text}{" "}
            <span className="text-xs text-gray-400">({idx + 1})</span>
          </button>
        ))}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button
          onClick={props.onCrop}
          className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        >
          <Scissors size={18} /> Crop & Next (C)
        </button>
        <button
          onClick={props.onDownload}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
          title="Download Current Cropped Image"
        >
          <Download />
        </button>
        <button
          onClick={props.onDownloadAll}
          disabled={!props.hasCroppedImages}
          className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:bg-gray-400"
        >
          <Zap size={18} /> Download All (D)
        </button>
      </div>
    </div>
  );
};
