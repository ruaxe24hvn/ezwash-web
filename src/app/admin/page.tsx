import { Suspense } from "react";
import AdminLogin from "@/components/admin/AdminLogin";
import AdminStudio from "@/components/admin/AdminStudio";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { readSiteContentRaw } from "@/lib/content-store";

function AdminLoadingSkeleton() {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-[#eef3f8]">
      <div className="flex flex-col items-center gap-3 text-sm font-semibold text-[#001c48]">
        <span className="h-8 w-8 animate-spin rounded-full border-3 border-[#0094e8]/25 border-t-[#0094e8]" />
        <span>Đang khởi động EZ Wash Studio...</span>
      </div>
    </div>
  );
}

async function AdminGate() {
  const authenticated = await isAdminAuthenticated();

  if (!authenticated) {
    return <AdminLogin />;
  }

  const stored = await readSiteContentRaw();
  return (
    <AdminStudio
      initialContent={stored.content}
      initialUpdatedAt={stored.updatedAt}
      initialVersion={stored.version}
      initialStorageMode={stored.storageMode}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={<AdminLoadingSkeleton />}>
      <AdminGate />
    </Suspense>
  );
}
