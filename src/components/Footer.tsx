export default function Footer() {
  return (
    <footer className="meta flex flex-wrap items-center justify-between gap-4 border-t border-rule px-5 pb-24 pt-8 sm:pb-8 sm:pl-10 sm:pr-24">
      <span>&copy; {new Date().getFullYear()} Hossain Ahmmed Taufiq</span>
      <span>Designed and engineered in Dhaka</span>
      <a href="#top" className="min-h-11 content-center !text-signal">
        Back to top
      </a>
    </footer>
  );
}
