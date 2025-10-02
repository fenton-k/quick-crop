import { ImageFile } from "../types";
import { CheckCircle2 } from "lucide-react";

interface ImageQueueProps {
  images: ImageFile[];
  currentIndex: number;
  onSelectImage: (index: number) => void;
}

export const ImageQueue: React.FC<ImageQueueProps> = ({
  images,
  currentIndex,
  onSelectImage,
}) => {
  return (
    <aside className="w-64 bg-gray-50 dark:bg-gray-800 p-4 overflow-y-auto">
      <h2 className="text-lg font-bold mb-4">Image Queue ({images.length})</h2>
      <div className="space-y-2">
        {images.map((image, index) => (
          <button
            key={image.id}
            onClick={() => onSelectImage(index)}
            className={`w-full text-left p-2 rounded-lg flex items-center gap-3 transition-colors ${
              currentIndex === index
                ? "bg-blue-100 dark:bg-blue-900"
                : "hover:bg-gray-200 dark:hover:bg-gray-700"
            }`}
          >
            <img
              src={image.previewUrl}
              alt={image.file.name}
              className="w-12 h-12 object-cover rounded-md flex-shrink-0"
            />
            <span className="truncate text-sm flex-grow">
              {image.file.name}
            </span>
            {image.croppedBlob && (
              <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
            )}
          </button>
        ))}
      </div>
    </aside>
  );
};
