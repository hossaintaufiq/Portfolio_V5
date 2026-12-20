export default function Footer() {
  return (
    <footer className="meta flex flex-wrap items-center justify-between gap-4 border-t border-rule px-5 py-8 sm:px-10">
      <span>&copy; {new Date().getFullYear()} Hossain Ahmmed Taufiq</span>
      <span>Designed and engineered in Dhaka</span>
      <a href="#top" className="min-h-11 content-center !text-signal">
        Back to top
      </a>
    </footer>
  );
}
