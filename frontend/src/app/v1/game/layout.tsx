

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="h-screen flex">
      {/* LEFT */}
      {/* <div className="w-[14%] md:w-[8%] lg:w-[16%] xl:w-[14%] p-4">
   
      </div> */}
      
      {/* RIGHT */}
      <div>
      
        {children}
      </div>
    </div>
  );
}