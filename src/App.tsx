import { useState, useCallback, useMemo } from "react";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import { Area } from "react-easy-crop";

import { ImageUploader } from "./components/ImageUploader";
import { ImageQueue } from "./components/ImageQueue";
import { CropperWorkspace } from "./components/CropperWorkspace";
import { Toolbar } from "./components/Toolbar";

import { ImageFile, ASPECT_RATIOS } from "./types";
import { getCroppedImg } from "./utils/imageUtils";
import { useKeyboardShortcuts } from "./hooks/useKeyboardShortcuts";

function App() {
  const [images, setImages] = useState<ImageFile[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [aspect, setAspect] = useState(ASPECT_RATIOS[0].value);
  const [lastCrop, setLastCrop] = useState<Area | null>(null);

  const handleImagesUploaded = (newImages: ImageFile[]) => {
    setImages(newImages);
    setCurrentIndex(0);
  };

  const handleCropComplete = useCallback((croppedAreaPixels: Area) => {
    setLastCrop(croppedAreaPixels);
  }, []);

  const confirmCrop = useCallback(async () => {
    if (!lastCrop || images.length === 0) return;

    const currentImage = images[currentIndex];
    const croppedBlob = await getCroppedImg(currentImage.previewUrl, lastCrop);

    const updatedImages = [...images];
    updatedImages[currentIndex] = {
      ...currentImage,
      croppedAreaPixels: lastCrop,
      croppedBlob,
    };
    setImages(updatedImages);

    // Move to next image
    if (currentIndex < images.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  }, [currentIndex, images, lastCrop]);

  const goToNext = () => {
    if (currentIndex < images.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const goToPrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleDownloadCurrent = () => {
    const currentImage = images[currentIndex];
    if (currentImage && currentImage.croppedBlob) {
      const filename = `cropped_${currentImage.file.name}`;
      saveAs(currentImage.croppedBlob, filename);
    } else {
      alert("Please crop the image before downloading.");
    }
  };

  const handleDownloadAll = async () => {
    const zip = new JSZip();
    const croppedImages = images.filter((img) => img.croppedBlob);

    if (croppedImages.length === 0) {
      alert("No images have been cropped yet.");
      return;
    }

    croppedImages.forEach((image, index) => {
      if (image.croppedBlob) {
        zip.file(`cropped_${index + 1}_${image.file.name}`, image.croppedBlob);
      }
    });

    const zipBlob = await zip.generateAsync({ type: "blob" });
    saveAs(zipBlob, "cropped-images.zip");
  };

  const hasCroppedImages = useMemo(
    () => images.some((img) => img.croppedBlob),
    [images]
  );

  // Keyboard Shortcuts
  const shortcutMap = useMemo(
    () => ({
      c: confirmCrop,
      ArrowRight: goToNext,
      "]": goToNext,
      ArrowLeft: goToPrev,
      "[": goToPrev,
      Escape: goToNext, // Skip
      d: handleDownloadAll,
      "1": () => setAspect(ASPECT_RATIOS[0].value),
      "2": () => setAspect(ASPECT_RATIOS[1].value),
      "3": () => setAspect(ASPECT_RATIOS[2].value),
      "4": () => setAspect(ASPECT_RATIOS[3].value),
    }),
    [confirmCrop, goToNext, goToPrev, handleDownloadAll]
  );
  useKeyboardShortcuts(shortcutMap, images.length > 0);

  if (images.length === 0) {
    return (
      <main className="w-screen h-screen p-8">
        <ImageUploader onImagesUploaded={handleImagesUploaded} />
      </main>
    );
  }

  const currentImage = images[currentIndex];

  return (
    <div className="w-screen h-screen flex flex-col">
      <div className="flex flex-1 overflow-hidden">
        <ImageQueue
          images={images}
          currentIndex={currentIndex}
          onSelectImage={setCurrentIndex}
        />
        <main className="flex-1 flex flex-col bg-gray-200 dark:bg-gray-900">
          <CropperWorkspace
            key={currentImage.id} // Re-mount cropper when image changes
            imageSrc={currentImage?.previewUrl}
            aspect={aspect}
            onCropComplete={handleCropComplete}
          />
        </main>
      </div>
      <Toolbar
        onPrev={goToPrev}
        onNext={goToNext}
        canPrev={currentIndex > 0}
        canNext={currentIndex < images.length - 1}
        onCrop={confirmCrop}
        onDownload={handleDownloadCurrent}
        onDownloadAll={handleDownloadAll}
        onSetAspectRatio={setAspect}
        currentAspect={aspect}
        currentIndex={currentIndex}
        totalImages={images.length}
        hasCroppedImages={hasCroppedImages}
      />
    </div>
  );
}

export default App;
