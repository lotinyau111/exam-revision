import { ListObjectsV2Command } from "@aws-sdk/client-s3";
import { r2 } from "@/lib/r2";

export default async function TestPage() {
  const result = await r2.send(
    new ListObjectsV2Command({
      Bucket: process.env.R2_BUCKET_NAME,
      Prefix: "BUS008/",
    })
  );

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        BUS008 Files
      </h1>

      <ul>
        {result.Contents?.map((file) => (
          <li key={file.Key}>{file.Key}</li>
        ))}
      </ul>
    </main>
  );
}