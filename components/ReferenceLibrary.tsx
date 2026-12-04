"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { useLocalStorage } from "@/components/useLocalStorage";
import { uid } from "@/lib/indicators";

type Item = { id: string; title: string; url: string; note: string };
type Folder = { id: string; name: string; description: string; items: Item[] };

function ItemForm({ onAdd }: { onAdd: (item: Omit<Item, "id">) => void }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [note, setNote] = useState("");

  if (!open)
    return (
      <button type="button" className="ind-add" onClick={() => setOpen(true)}>
        <Icon name="plus" size={14} /> Add reference
      </button>
    );

  return (
    <form
      className="lib-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (!title.trim()) return;
        onAdd({ title: title.trim(), url: url.trim(), note: note.trim() });
        setTitle(""); setUrl(""); setNote(""); setOpen(false);
      }}
    >
      <input autoFocus value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" aria-label="Title" />
      <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="Drive / video / document link" aria-label="Link" />
      <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Note (optional)" aria-label="Note" />
      <div>
        <button type="submit" className="ind-btn ind-btn-ok" aria-label="Save"><Icon name="check" size={15} /></button>
        <button type="button" className="ind-btn" onClick={() => setOpen(false)} aria-label="Cancel"><Icon name="close" size={15} /></button>
      </div>
    </form>
  );
}

export function ReferenceLibrary({ storageKey, seed, hint }: {
  storageKey: string;
  seed: { name: string; description: string }[];
  hint: string;
}) {
  const initial: Folder[] = seed.map((f) => ({ id: uid("f"), ...f, items: [] }));
  const { value: folders, update } = useLocalStorage<Folder[]>(storageKey, initial);
  const [newFolder, setNewFolder] = useState("");

  const mapFolder = (id: string, fn: (f: Folder) => Folder) => update((fs) => fs.map((f) => (f.id === id ? fn(f) : f)));
  const total = folders.reduce((n, f) => n + f.items.length, 0);

  return (
    <div className="lib">
      <p className="ind-count"><strong>{folders.length}</strong> folders · <strong>{total}</strong> references <span className="lib-hint">{hint}</span></p>
      <div className="lib-grid">
        {folders.map((folder) => (
          <section key={folder.id} className="lib-folder">
            <header>
              <span className="lib-folder-icon"><Icon name="folder" size={22} /></span>
              <div>
                <h3>{folder.name}</h3>
                <p>{folder.description}</p>
              </div>
              <button
                type="button"
                className="ind-remove"
                title="Remove folder"
                aria-label={`Remove folder ${folder.name}`}
                onClick={() => (folder.items.length === 0 || window.confirm(`Remove "${folder.name}" and its ${folder.items.length} references?`)) && update((fs) => fs.filter((f) => f.id !== folder.id))}
              >
                <Icon name="trash" size={15} />
              </button>
            </header>
            {folder.items.length === 0 ? <p className="lib-empty">No references yet.</p> : (
              <ul>
                {folder.items.map((item) => (
                  <li key={item.id}>
                    {item.url ? (
                      <a href={item.url} target="_blank" rel="noopener noreferrer"><Icon name="link" size={15} /> {item.title}</a>
                    ) : (
                      <span><Icon name="link" size={15} /> {item.title}</span>
                    )}
                    {item.note ? <small>{item.note}</small> : null}
                    <button type="button" className="ind-remove" aria-label={`Remove ${item.title}`} onClick={() => mapFolder(folder.id, (f) => ({ ...f, items: f.items.filter((i) => i.id !== item.id) }))}>
                      <Icon name="trash" size={14} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <ItemForm onAdd={(item) => mapFolder(folder.id, (f) => ({ ...f, items: [...f.items, { id: uid("r"), ...item }] }))} />
          </section>
        ))}
        <form
          className="lib-folder lib-new"
          onSubmit={(e) => {
            e.preventDefault();
            if (!newFolder.trim()) return;
            update((fs) => [...fs, { id: uid("f"), name: newFolder.trim(), description: "Custom folder", items: [] }]);
            setNewFolder("");
          }}
        >
          <Icon name="plus" size={22} />
          <input value={newFolder} onChange={(e) => setNewFolder(e.target.value)} placeholder="New folder name…" aria-label="New folder name" />
          <button type="submit" className="button-card">Create folder</button>
        </form>
      </div>
      <p className="ind-note">References are saved in this browser for now. A shared Google Drive connection can replace this later.</p>
    </div>
  );
}
