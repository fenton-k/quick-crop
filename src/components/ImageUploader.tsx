import { useCallback } from "react";
import { useDropzone, FileRejection } from "react-dropzone";
import { UploadCloud } from "lucide-react";
import { ImageFile } from "../types";

interface ImageUploaderProps {
  onImagesUploaded: (images: ImageFile[]) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  onImagesUploaded,
}) => {
  const onDrop = useCallback(
    (acceptedFiles: File[], fileRejections: FileRejection[]) => {
      if (fileRejections.length > 0) {
        alert("Some files were rejected. Please upload only image files.");
      }
      const newImages = acceptedFiles.map((file) => ({
        id: `${file.name}-${Date.now()}`,
        file,
        previewUrl: URL.createObjectURL(file),
        croppedAreaPixels: null,
        croppedBlob: null,
      }));
      onImagesUploaded(newImages);
    },
    [onImagesUploaded]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [".jpeg", ".png", ".jpg", ".webp", ".gif"] },
  });

  return (
    <div
      {...getRootProps()}
      className={`w-full h-full flex items-center justify-center border-4 border-dashed rounded-2xl transition-colors duration-300
        ${
          isDragActive
            ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
            : "border-gray-300 dark:border-gray-600 hover:border-blue-400"
        }`}
    >
      <input {...getInputProps()} />
      <div className="text-center p-8 text-gray-500">
        <UploadCloud className="mx-auto h-16 w-16" />
        <p className="mt-4 text-xl font-semibold">Drag & drop images here</p>
        <p className="mt-1">or click to select files</p>
        <p className="text-xs mt-4">Supports JPEG, PNG, WEBP, GIF</p>
      </div>
    </div>
  );
};
