import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Trình chỉnh sửa nội dung trực quan",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div className="min-h-screen w-full bg-[#eef3f8]">{children}</div>;
}
