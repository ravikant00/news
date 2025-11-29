import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-10">
      <div className="max-w-6xl mx-auto px-4 py-10 grid sm:grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">News Portal</h3>
          <p className="text-sm">
            A simple modern news project built with Next.js and Tailwind.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-white" href="/">Home</Link></li>
            <li><Link className="hover:text-white" href="/">Latest</Link></li>
            <li><Link className="hover:text-white" href="/">Technology</Link></li>
            <li><Link className="hover:text-white" href="/">Space</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
          <ul className="space-y-2 text-sm">
            <li><a className="hover:text-white" href="#">Instagram</a></li>
            <li><a className="hover:text-white" href="#">Twitter</a></li>
            <li><a className="hover:text-white" href="#">Facebook</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Contact</h3>
          <p className="text-sm">Email: support@newsportal.com</p>
          <p className="text-sm">Phone: +91 98765 43210</p>
        </div>

      </div>
      <div className="text-center py-4 border-t border-gray-700 text-sm">
        © {new Date().getFullYear()} News Portal — All Rights Reserved.
      </div>
    </footer>
  );
}
