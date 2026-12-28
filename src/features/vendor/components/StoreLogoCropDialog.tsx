import { useCallback, useEffect, useRef, useState } from "react";

import Cropper from "react-easy-crop";

import type { Area, Point } from "react-easy-crop";

import {
  RotateCcw,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Crop,
  Loader2,
} from "lucide-react";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

import { cropLogo } from "../utils/cropLogo";

interface Props {
  file: File | null;

  open: boolean;

  onClose: () => void;

  onConfirm: (file: File) => Promise<void>;
}

export default function StoreLogoCropDialog({
  file,

  open,

  onClose,

  onConfirm,
}: Props) {
  const [imageSrc, setImageSrc] = useState<string | null>(null);

  const [crop, setCrop] = useState<Point>({
    x: 0,

    y: 0,
  });

  const [zoom, setZoom] = useState(1);

  const [rotation, setRotation] = useState(0);

  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);

  const [isProcessing, setIsProcessing] = useState(false);

  const processingRef = useRef(false);

  useEffect(() => {
    if (!file || !open) {
      setImageSrc(null);

      return;
    }

    const objectUrl = URL.createObjectURL(file);

    let cancelled = false;

    const image = new Image();

    setImageSrc(null);

    setCrop({ x: 0, y: 0 });

    setZoom(1);

    setRotation(0);

    setCroppedAreaPixels(null);

    image.onload = () => {
      if (cancelled) return;

      if (
        image.naturalWidth > 8000 ||
        image.naturalHeight > 8000 ||
        image.naturalWidth * image.naturalHeight > 25_000_000
      ) {
        toast.error("Image dimensions are too large");

        return;
      }

      setImageSrc(objectUrl);
    };

    image.onerror = () => {
      if (!cancelled) {
        toast.error("Unable to load the selected image");
      }
    };

    image.src = objectUrl;

    return () => {
      cancelled = true;

      URL.revokeObjectURL(objectUrl);
    };
  }, [file, open]);

  const onCropComplete = useCallback(
    (_croppedArea: Area, pixels: Area) => {
      setCroppedAreaPixels(pixels);
    },

    [],
  );

  function handleReset() {
    setCrop({
      x: 0,

      y: 0,
    });

    setZoom(1);

    setRotation(0);
  }

  function handleClose() {
    if (processingRef.current) return;

    onClose();
  }

  async function handleSave() {
    if (!imageSrc || !croppedAreaPixels || processingRef.current) {
      return;
    }

    processingRef.current = true;

    setIsProcessing(true);

    try {
      const croppedFile = await cropLogo(
        imageSrc,

        croppedAreaPixels,

        rotation,
      );

      await onConfirm(croppedFile);
    } catch {
      // Upload errors are handled by the
      // existing mutation hook.
      // Keep the dialog open for retry.
    } finally {
      processingRef.current = false;

      setIsProcessing(false);
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (!value) handleClose();
      }}
    >
      <DialogContent
        className="sm:max-w-xl"
        onEscapeKeyDown={(event) => {
          if (processingRef.current) {
            event.preventDefault();
          }
        }}
        onInteractOutside={(event) => {
          if (processingRef.current) {
            event.preventDefault();
          }
        }}
      >
        <DialogHeader>
          <DialogTitle>Crop Store Logo</DialogTitle>

          <DialogDescription>
            Adjust your logo before uploading. Drag, zoom or rotate the image.
          </DialogDescription>
        </DialogHeader>

        {/* Crop area */}

        <div className="relative h-72 w-full overflow-hidden rounded-xl bg-neutral-900 sm:h-80">
          {imageSrc ? (
            <Cropper
              image={imageSrc}
              crop={crop}
              zoom={zoom}
              rotation={rotation}
              aspect={1}
              cropShape="rect"
              showGrid={true}
              minZoom={1}
              maxZoom={3}
              onCropChange={(value) => {
                if (!processingRef.current) {
                  setCrop(value);
                }
              }}
              onZoomChange={(value) => {
                if (!processingRef.current) {
                  setZoom(value);
                }
              }}
              onCropComplete={onCropComplete}
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-white">
              Waiting for image...
            </div>
          )}

          {isProcessing && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/50">
              <Loader2 className="h-8 w-8 animate-spin text-white" />
            </div>
          )}
        </div>

        {/* Zoom controls */}

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Zoom</span>

            <span className="text-sm text-gray-500">{zoom.toFixed(1)}x</span>
          </div>

          <div className="flex items-center gap-3">
            <ZoomOut size={18} className="text-gray-500" />

            <input
              type="range"
              aria-label="Logo zoom"
              min={1}
              max={3}
              step={0.1}
              value={zoom}
              disabled={isProcessing}
              onChange={(event) => setZoom(Number(event.target.value))}
              className="w-full cursor-pointer accent-green-700"
            />

            <ZoomIn size={18} className="text-gray-500" />
          </div>
        </div>

        {/* Rotation controls */}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isProcessing}
              onClick={() =>
                setRotation((previous) => (previous - 90 + 360) % 360)
              }
            >
              <RotateCcw size={16} />
              Left
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isProcessing}
              onClick={() => setRotation((previous) => (previous + 90) % 360)}
            >
              <RotateCw size={16} />
              Right
            </Button>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={isProcessing}
            onClick={handleReset}
          >
            Reset
          </Button>
        </div>

        <div className="rounded-lg bg-gray-50 p-3 text-xs text-gray-500">
          Output: 500 × 500 pixels. Transparent backgrounds are preserved.
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            disabled={isProcessing}
            onClick={handleClose}
          >
            Cancel
          </Button>

          <Button
            type="button"
            disabled={isProcessing || !imageSrc || !croppedAreaPixels}
            onClick={handleSave}
          >
            {isProcessing ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Crop size={16} />
                Crop & Save
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
