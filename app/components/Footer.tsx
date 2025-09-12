export default function Footer() {
  return (
    <footer className="w-full p-4 text-center border-t border-gray-700" style={{ background: 'var(--background)' }}>
      <p className="text-secondary text-sm">
        {/* Get the current year dynamically */}
        © {new Date().getFullYear()} My Meal Planner | Developed with 💞 by IsaBosDev
      </p>
    </footer>
  );
}
