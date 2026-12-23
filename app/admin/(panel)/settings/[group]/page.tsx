import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminForm } from "@/components/admin/admin-form";
import { saveSettings } from "@/lib/admin/actions";
import { isSettingsKey, settingsForms, type Field } from "@/lib/admin/resources";
import { toFormValue } from "@/lib/admin/validation";
import { requireAdmin } from "@/lib/auth/session";
import { getSettings } from "@/lib/content";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage({ params }: PageProps<"/admin/settings/[group]">) {
  await requireAdmin();
  const { group } = await params;
  if (!isSettingsKey(group)) notFound();
  const { title, intro } = settingsForms[group];
  const fields: Field[] = settingsForms[group].fields;
  const current: Record<string, unknown> = { ...(await getSettings())[group] };
  return (
    <>
      <h1 className="display text-3xl sm:text-4xl">{title}</h1>
      <p className="mt-2 mb-10 max-w-xl text-steel">{intro}</p>
      <AdminForm
        key={group}
        fields={fields}
        values={Object.fromEntries(fields.map((f) => [f.name, toFormValue(f, current[f.name])]))}
        action={saveSettings.bind(null, group)}
      />
    </>
  );
}
