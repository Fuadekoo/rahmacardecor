"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import type { FormResult } from "@/lib/admin/actions";
import type { Field } from "@/lib/admin/resources";
import { ImageInput } from "./image-input";

const inputTypes: Partial<Record<Field["type"], string>> = { url: "url", email: "email", phone: "tel", number: "number" };

function Control({ field, value, error }: { field: Field; value: string; error?: string }) {
  const props = {
    id: field.name,
    name: field.name,
    defaultValue: value,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": [field.help && `${field.name}-help`, error && `${field.name}-error`].filter(Boolean).join(" ") || undefined,
  };
  switch (field.type) {
    case "textarea":
    case "lines":
    case "pairs":
      return <Textarea {...props} rows={5} />;
    case "select":
    case "category":
      return (
        <NativeSelect {...props}>
          {field.type === "category" && <NativeSelectOption value="">No category</NativeSelectOption>}
          {Object.entries(field.options ?? {}).map(([key, label]) => <NativeSelectOption key={key} value={key}>{label}</NativeSelectOption>)}
        </NativeSelect>
      );
    case "image":
    case "images":
      return <ImageInput name={field.name} defaultValue={value} multiple={field.type === "images"} />;
    default:
      return <Input {...props} type={inputTypes[field.type] ?? "text"} inputMode={field.type === "price" ? "decimal" : undefined} />;
  }
}

export function AdminForm({
  fields,
  values,
  action,
  cancelHref,
}: {
  fields: Field[];
  values: Record<string, string>;
  action: (formData: FormData) => Promise<FormResult>;
  cancelHref?: string;
}) {
  const [result, setResult] = useState<FormResult>();
  const [pending, startTransition] = useTransition();

  return (
    <form
      noValidate
      className="max-w-2xl space-y-7"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(async () => {
          const next = await action(data);
          setResult(next);
          const invalid = next?.errors && Object.keys(next.errors)[0];
          if (invalid) document.getElementById(invalid)?.focus();
        });
      }}
    >
      {fields.map((field) => {
        const error = result?.errors?.[field.name];
        const value = values[field.name] ?? "";
        const isImage = field.type === "image" || field.type === "images";
        return (
          <div key={field.name} className="space-y-2">
            {field.type === "checkbox" ? (
              <label className="flex w-fit items-center gap-3 py-1 font-medium">
                <input type="checkbox" name={field.name} defaultChecked={value === "on"} className="size-5 accent-cognac" /> {field.label}
              </label>
            ) : (
              <>
                {isImage ? <p className="text-sm font-medium">{field.label}</p> : <Label htmlFor={field.name}>{field.label}{field.required && " *"}</Label>}
                <Control field={field} value={value} error={error} />
              </>
            )}
            {field.help && <p id={`${field.name}-help`} className="text-sm text-steel">{field.help}</p>}
            {error && <p id={`${field.name}-error`} className="text-sm text-destructive">{error}</p>}
          </div>
        );
      })}
      <div className="sticky bottom-0 -mx-1 flex flex-wrap items-center gap-3 border-t bg-background px-1 py-4">
        <Button type="submit" size="xl" disabled={pending}>{pending ? "Saving…" : "Save"}</Button>
        {cancelHref && <Button asChild variant="outline" size="xl"><Link href={cancelHref}>Cancel</Link></Button>}
        {result && !pending && (
          <p role={result.ok ? "status" : "alert"} className={result.ok ? "font-medium" : "font-medium text-destructive"}>{result.message}</p>
        )}
      </div>
    </form>
  );
}
