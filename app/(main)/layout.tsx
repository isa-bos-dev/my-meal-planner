import Navbar from "./_components/Navbar";

// This layout will wrap all pages inside the (main) route group
export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      {/* The content of the specific page will be rendered here */}
      {children}
    </>
  );
}