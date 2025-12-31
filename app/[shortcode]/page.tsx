import { getOriginalUrl } from "@/app/actions";
import { redirect } from "next/navigation";

export default async function RedirectPage({
  params,
}: {
  params: Promise<{ shortcode: string }>;
}) {
  const { shortcode } = await params;
  const url = await getOriginalUrl(shortcode);

  if (url) {
    redirect(url);
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-900 text-white">
      <h1 className="text-4xl font-bold text-red-500">404</h1>
      <p className="mt-4 text-lg">Short URL not found</p>
    </div>
  );
}
