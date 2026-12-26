import { useState } from "react";

import { Ban, UserCheck } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

import {
  useBlockCustomer,
  useUnblockCustomer,
} from "../hooks/useAdminCustomers";

import type { Customer } from "../types/adminCustomer.types";

interface Props {
  customer: Customer;

  onClose: () => void;
}

export default function CustomerActionDialog({ customer, onClose }: Props) {
  const [reason, setReason] = useState("");

  const blockMutation = useBlockCustomer();

  const unblockMutation = useUnblockCustomer();

  const isBlocking = customer.status === "ACTIVE";

  const isPending = blockMutation.isPending || unblockMutation.isPending;

  async function handleConfirm() {
    if (isPending) return;

    try {
      if (isBlocking) {
        if (reason.trim().length < 5 || reason.trim().length > 500) return;

        await blockMutation.mutateAsync({
          accountId: customer.accountId,

          reason: reason.trim(),
        });
      } else if (customer.status === "BLOCKED") {
        await unblockMutation.mutateAsync(customer.accountId);
      } else {
        return;
      }

      onClose();
    } catch {
      // Error notification is handled
      // inside the mutation hook.
    }
  }

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open && !isPending) {
          onClose();
        }
      }}
    >
      <DialogContent>
        <DialogHeader>
          <div
            className={`mb-3 flex h-12 w-12 items-center justify-center rounded-full ${
              isBlocking
                ? "bg-red-100 text-red-600"
                : "bg-green-100 text-green-600"
            }`}
          >
            {isBlocking ? <Ban size={24} /> : <UserCheck size={24} />}
          </div>

          <DialogTitle>
            {isBlocking ? "Block Customer" : "Unblock Customer"}
          </DialogTitle>

          <DialogDescription>
            {isBlocking
              ? `Are you sure you want to block ${customer.name}?`
              : `Restore account access for ${customer.name}?`}
          </DialogDescription>
        </DialogHeader>

        {isBlocking && (
          <div className="space-y-2">
            <label htmlFor="block-reason" className="text-sm font-medium">
              Reason for blocking
            </label>

            <textarea
              id="block-reason"
              value={reason}
              disabled={isPending}
              onChange={(event) => setReason(event.target.value)}
              maxLength={500}
              rows={4}
              placeholder="Enter the reason for blocking this customer..."
              className="w-full rounded-lg border p-3 text-sm outline-none focus:border-red-500"
            />

            <p className="text-right text-xs text-gray-500">
              {reason.length}/500
            </p>
          </div>
        )}

        <DialogFooter>
          <Button variant="outline" disabled={isPending} onClick={onClose}>
            Cancel
          </Button>

          <Button
            variant={isBlocking ? "destructive" : "default"}
            disabled={isPending || (isBlocking && reason.trim().length < 5)}
            onClick={handleConfirm}
          >
            {isPending
              ? "Processing..."
              : isBlocking
                ? "Block Customer"
                : "Unblock Customer"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
