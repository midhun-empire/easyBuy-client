import { useRef, useState } from "react";

import { Store, Upload, Trash2, Loader2 } from "lucide-react";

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

import { storeLogoSchema } from "../schemas/vendorSchema";

import {
  useUploadStoreLogo,
  useDeleteStoreLogo,
} from "../hooks/useVendorProfile";

import StoreLogoCropDialog from "./StoreLogoCropDialog";

interface Props {
  logo: string | null;
}

export default function StoreLogo({ logo }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const [isCropDialogOpen, setIsCropDialogOpen] = useState(false);

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const upload = useUploadStoreLogo();

  const remove = useDeleteStoreLogo();

  const pending = upload.isPending || remove.isPending;

  function handleFile(file?: File) {
    if (!file || pending) return;

    const result = storeLogoSchema.safeParse(file);

    if (!result.success) {
      toast.error(result.error.issues[0]?.message ?? "Invalid image");

      return;
    }

    // Do not upload immediately.
    // Open the cropping dialog first.

    setSelectedFile(result.data);

    setIsCropDialogOpen(true);
  }

  function handleCloseCropDialog() {
    if (upload.isPending) return;

    setIsCropDialogOpen(false);

    setSelectedFile(null);
  }

  async function handleCropConfirm(croppedFile: File): Promise<void> {
    const result = storeLogoSchema.safeParse(croppedFile);

    if (!result.success) {
      const message =
        result.error.issues[0]?.message ?? "Invalid cropped image";

      toast.error(message);

      throw new Error(message);
    }

    await upload.mutateAsync(result.data);

    setIsCropDialogOpen(false);

    setSelectedFile(null);
  }

  async function handleDeleteLogo() {
    try {
      await remove.mutateAsync();

      setIsDeleteDialogOpen(false);
    } catch {
      // Error handled by mutation hook.
    }
  }

  return (
    <>
      <div className="rounded-xl border bg-white p-6">
        <div className="mb-5">
          <h2 className="font-semibold">Store Logo</h2>

          <p className="mt-1 text-sm text-gray-500">
            Customize how your store appears to EasyBuy customers.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          {/* Store logo */}

          <div className="relative">
            {logo ? (
              <img
                src={logo}
                alt="Store logo"
                className="h-28 w-28 rounded-xl border bg-gray-50 object-contain"
              />
            ) : (
              <div className="flex h-28 w-28 items-center justify-center rounded-xl border border-dashed border-green-200 bg-green-50 text-green-700">
                <Store size={40} />
              </div>
            )}

            {pending && (
              <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-black/40">
                <Loader2 size={25} className="animate-spin text-white" />
              </div>
            )}
          </div>

          {/* Logo actions */}

          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="outline"
                disabled={pending}
                onClick={() => inputRef.current?.click()}
              >
                <Upload size={16} />

                {upload.isPending
                  ? "Uploading..."
                  : logo
                    ? "Change Logo"
                    : "Upload Logo"}
              </Button>

              {logo && (
                <Button
                  type="button"
                  variant="outline"
                  disabled={pending}
                  onClick={() => setIsDeleteDialogOpen(true)}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 size={16} />
                  Remove
                </Button>
              )}
            </div>

            <p className="text-xs text-gray-500">
              JPEG, PNG or WebP. Maximum file size: 5 MB.
            </p>

            <p className="text-xs text-gray-500">
              Recommended size: 500 × 500 pixels.
            </p>
          </div>
        </div>

        {/* Hidden file input */}

        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          disabled={pending}
          onChange={(event) => {
            handleFile(event.target.files?.[0]);

            event.target.value = "";
          }}
        />
      </div>

      {/* Image crop dialog */}

      <StoreLogoCropDialog
        file={selectedFile}
        open={isCropDialogOpen}
        onClose={handleCloseCropDialog}
        onConfirm={handleCropConfirm}
      />

      {/* Delete confirmation dialog */}

      <Dialog
        open={isDeleteDialogOpen}
        onOpenChange={(open) => {
          if (!remove.isPending) {
            setIsDeleteDialogOpen(open);
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Remove Store Logo</DialogTitle>

            <DialogDescription>
              Are you sure you want to remove your store logo? Your store will
              display the default logo instead.
            </DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={remove.isPending}
              onClick={() => setIsDeleteDialogOpen(false)}
            >
              Cancel
            </Button>

            <Button
              type="button"
              variant="destructive"
              disabled={remove.isPending}
              onClick={handleDeleteLogo}
            >
              {remove.isPending ? "Removing..." : "Remove Logo"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
