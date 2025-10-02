import { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import { Area } from "react-easy-crop";

interface CropperWorkspaceProps {
  imageSrc: string | null;
  aspect: number;
  onCropComplete: (croppedAreaPixels: Area) => void;
}

export const CropperWorkspace: React.FC<CropperWorkspaceProps> = ({
  imageSrc,
  aspect,
  onCropComplete,
}) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);

  const handleCropComplete = useCallback(
    (_croppedArea: Area, croppedAreaPixels: Area) => {
      onCropComplete(croppedAreaPixels);
    },
    [onCropComplete]
  );

  if (!imageSrc) {
    return (
      <div className="flex-1 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
        <p>No image selected.</p>
      </div>
    );
  }

  return (
    <div className="flex-1 relative bg-gray-800">
      <Cropper
        image={imageSrc}
        crop={crop}
        zoom={zoom}
        aspect={aspect || undefined}
        onCropChange={setCrop}
        onZoomChange={setZoom}
        onCropComplete={handleCropComplete}
      />
    </div>
  );
};
