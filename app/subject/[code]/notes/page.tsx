"use client";

import { useEffect, useState } from "react";

export default function NotesPage() {
  const [files, setFiles] = useState([]);

  useEffect(() => {
    fetch("/api/files/BUS008")
      .then((r) => r.json())
      .then((d) => setFiles(d.Contents));
  }, []);

  return (
    <div>
      {files.map((file: any) => (
        <div key={file.Key}>
          {file.Key}
        </div>
      ))}
    </div>
  );
}