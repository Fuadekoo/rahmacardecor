"use client";

import { useState, useTransition } from "react";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { deleteInquiry, deleteItem, setInquiryStatus, setStatus, type FormResult } from "@/lib/admin/actions";
import type { Status } from "@/lib/types";

export function DeleteButton({ label, action }: { label: string; action: () => Promise<FormResult> }) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");
  return (
    <>
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="destructive" disabled={pending} aria-label={`Delete ${label}`}>{pending ? "Deleting…" : "Delete"}</Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete “{label}”?</AlertDialogTitle>
            <AlertDialogDescription>This can&apos;t be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep it</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() =>
                startTransition(async () => {
                  const result = await action();
                  setError(result.ok ? "" : result.message);
                })
              }
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      {error && <p role="alert" className="w-full text-sm whitespace-normal text-destructive">{error}</p>}
    </>
  );
}

export function ItemActions({ resource, id, label, status }: { resource: string; id: string; label: string; status: Status }) {
  const [pending, startTransition] = useTransition();
  const next = status === "published" ? "draft" : "published";
  return (
    <>
      <Button
        variant="outline"
        disabled={pending}
        aria-label={`${next === "published" ? "Publish" : "Unpublish"} ${label}`}
        onClick={() => startTransition(async () => void (await setStatus(resource, id, next)))}
      >
        {pending ? "Saving…" : next === "published" ? "Publish" : "Unpublish"}
      </Button>
      <DeleteButton label={label} action={() => deleteItem(resource, id)} />
    </>
  );
}

export function InquiryActions({ id, name, status }: { id: string; name: string; status: string }) {
  const [pending, startTransition] = useTransition();
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="w-40">
        <NativeSelect
          aria-label={`Status of the inquiry from ${name}`}
          value={status}
          disabled={pending}
          onChange={(event) => {
            const value = event.target.value;
            startTransition(async () => void (await setInquiryStatus(id, value)));
          }}
        >
          <NativeSelectOption value="new">New</NativeSelectOption>
          <NativeSelectOption value="contacted">Contacted</NativeSelectOption>
          <NativeSelectOption value="closed">Closed</NativeSelectOption>
        </NativeSelect>
      </div>
      <DeleteButton label={`inquiry from ${name}`} action={() => deleteInquiry(id)} />
    </div>
  );
}
