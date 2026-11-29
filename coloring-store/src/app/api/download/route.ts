import { createHash, createHmac } from "crypto";
import { stripe } from "@/lib/stripe";
import { getProduct } from "@/config/products";

export const runtime = "nodejs";

function sha256(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

function hmac(key: Buffer | string, value: string) {
  return createHmac("sha256", key).update(value).digest();
}

function awsEncode(value: string) {
  return encodeURIComponent(value).replace(
    /[!'()*]/g,
    (char) =>
      "%" + char.charCodeAt(0).toString(16).toUpperCase()
  );
}

function createDownloadUrl(key: string) {
  const accountId = process.env.R2_ACCOUNT_ID!;
  const accessKey = process.env.R2_ACCESS_KEY_ID!;
  const secretKey = process.env.R2_SECRET_ACCESS_KEY!;
  const bucket = process.env.R2_BUCKET_NAME!;
  const endpoint = process.env.R2_ENDPOINT!;
  const region = process.env.R2_REGION || "auto";

  if (!accountId || !accessKey || !secretKey || !bucket || !endpoint) {
    throw new Error("Missing R2 environment variables");
  }

  const host = new URL(endpoint).host;
  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, "");
  const date = amzDate.slice(0, 8);
  const scope = `${date}/${region}/s3/aws4_request`;

  const uri =
    `/${awsEncode(bucket)}/` +
    key.split("/").map(awsEncode).join("/");

  const params: Record<string, string> = {
    "X-Amz-Algorithm": "AWS4-HMAC-SHA256",
    "X-Amz-Credential": `${accessKey}/${scope}`,
    "X-Amz-Date": amzDate,
    "X-Amz-Expires": "300",
    "X-Amz-SignedHeaders": "host",
    "response-content-disposition":
      'attachment; filename="New-Year-Adventure.pdf"',
  };

  const query = Object.entries(params)
    .map(([k, v]) => [awsEncode(k), awsEncode(v)] as const)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}=${v}`)
    .join("&");

  const canonicalRequest = [
    "GET",
    uri,
    query,
    `host:${host}\n`,
    "host",
    "UNSIGNED-PAYLOAD",
  ].join("\n");

  const stringToSign = [
    "AWS4-HMAC-SHA256",
    amzDate,
    scope,
    sha256(canonicalRequest),
  ].join("\n");

  const kDate = hmac("AWS4" + secretKey, date);
  const kRegion = hmac(kDate, region);
  const kService = hmac(kRegion, "s3");
  const kSigning = hmac(kService, "aws4_request");
  const signature = createHmac("sha256", kSigning)
    .update(stringToSign)
    .digest("hex");

  return `${endpoint.replace(/\/$/, "")}${uri}?${query}&X-Amz-Signature=${signature}`;
}

export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get("session_id") || "";

  try {
    const session = await stripe().checkout.sessions.retrieve(id);
    const product = getProduct(session.metadata?.slug || "");

    if (
      session.payment_status !== "paid" ||
      !product?.file ||
      product.format !== "digital"
    ) {
      return new Response("Forbidden", { status: 403 });
    }

    const url = createDownloadUrl(product.file);

    return Response.redirect(url, 302);
  } catch (error) {
    console.error("Download error:", error);
    return new Response("Download unavailable", { status: 500 });
  }
}
