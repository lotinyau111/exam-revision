import { r2 } from "@/lib/r2";

import {
    ListObjectsV2Command,
} from "@aws-sdk/client-s3";

export async function GET(
    req: Request,
    { params }: { params: Promise<{ subject: string }> }
) {
    const { subject } = await params;

    const result = await r2.send(
        new ListObjectsV2Command({
            Bucket: process.env.R2_BUCKET_NAME,
            Prefix: `${subject}/`,
        })
    );

    return Response.json(result);
}