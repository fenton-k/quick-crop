import { Area } from "react-easy-crop";

export interface ImageFile {
  id: string;
  file: File;
  previewUrl: string;
  croppedAreaPixels: Area | null;
  croppedBlob: Blob | null;
}

export const ASPECT_RATIOS = [
  { value: 1 / 1, text: "1:1" },
  { value: 4 / 3, text: "4:3" },
  { value: 16 / 9, text: "16:9" },
  { value: 0, text: "Free" },
];
