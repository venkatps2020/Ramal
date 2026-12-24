"use client";

import { useRef, useState } from "react";
import { makeBackup, readBackup, restoreBackup } from "@/lib/backup";
import { dayKey } from "@/lib/study";

/** Save everything kept on this device to a file, or bring such a file back in (also from another device). */
export default function BackupPanel() {
  const [message, setMessage] = useState("");
  const [restored, setRestored] = useState(false);
  const file = useRef<HTMLInputElement>(null);

  async function save() {
    const name = `ramal-backup-${dayKey(new Date())}.json`;
    const text = JSON.stringify(makeBackup(window.localStorage), null, 2);
    const copy = new File([text], name, { type: "application/json" });
    // iPad and iPhone: the share sheet ("Save to Files") works when opened from the Home Screen, a download may not.
    if (navigator.maxTouchPoints > 1 && navigator.canShare?.({ files: [copy] })) {
      try {
        await navigator.share({ files: [copy] });
      } catch {
        return; // The share sheet was closed.
      }
    } else {
      const url = URL.createObjectURL(copy);
      const a = document.createElement("a");
      a.href = url;
      a.download = name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
    setMessage(`Backup made: ${name}`);
  }

  async function restore(chosen: File) {
    const backup = readBackup(await chosen.text());
    if (!backup) return setMessage("That file is not a Ramal backup. Nothing was changed.");
    try {
      const { readings, history } = restoreBackup(window.localStorage, backup);
      setRestored(true);
      setMessage(`Restored: ${readings} saved reading(s) and ${history} history item(s) added. Study progress and your words are merged.`);
    } catch {
      setMessage("This device would not store the backup (storage may be full or blocked).");
    }
  }

  return (
    <section className="card space-y-3" data-testid="backup">
      <h2 className="section-title">Backup and restore</h2>
      <p className="max-w-prose text-sm text-black/60 dark:text-white/60">
        Saved readings, recent history, your house words and quiz progress are kept only on this device. Save a backup file now and then, or
        use it to copy them to another device. Restoring adds to what is here and deletes nothing. The file holds your readings and notes, so
        keep it somewhere private.
      </p>
      <div className="flex flex-wrap gap-2">
        <button type="button" className="btn-primary" onClick={save}>
          Save backup
        </button>
        <button type="button" className="btn-secondary" onClick={() => file.current?.click()}>
          Restore from a file
        </button>
        <input
          ref={file}
          type="file"
          accept="application/json,.json"
          aria-label="Choose a backup file"
          className="hidden"
          onChange={(e) => {
            const chosen = e.target.files?.[0];
            e.target.value = "";
            if (chosen) restore(chosen);
          }}
        />
      </div>
      {message && (
        <p className="text-sm font-semibold" role="status">
          {message}{" "}
          {restored && (
            <button type="button" className="underline" onClick={() => window.location.reload()}>
              Reload to see it
            </button>
          )}
        </p>
      )}
    </section>
  );
}
