
import Link from "next/link";
import {
  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiMail,
  FiMapPin,
  FiPhone,
  FiArrowUpRight,
} from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-[#393B32] text-[#FFFDF8]">

      {/* Main Footer */}
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">

        {/* Brand */}
        <div>
          <Link href="/" className="inline-flex items-center gap-2">
            <span className="text-2xl font-bold tracking-tight">
              Beche<span className="text-[#D5B45C]">Daw</span>
            </span>
          </Link>

          <p className="mt-5 max-w-xs text-sm leading-7 text-[#D6D3C9]">
            Good things deserve a second home. Discover pre-loved treasures,
            find great deals, and give everyday things a new beginning.
          </p>

          {/* Social Links */}
          <div className="mt-6 flex gap-3">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="rounded-full border border-[#77786D] p-2.5 transition-colors hover:bg-[#87947A]"
            >
              <FiFacebook size={18} />
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="rounded-full border border-[#77786D] p-2.5 transition-colors hover:bg-[#87947A]"
            >
              <FiInstagram size={18} />
            </a>

            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="rounded-full border border-[#77786D] p-2.5 transition-colors hover:bg-[#87947A]"
            >
              <FiTwitter size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-5 text-base font-semibold text-[#D5B45C]">
            Explore
          </h3>

          <ul className="space-y-3 text-sm text-[#D6D3C9]">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/listings" className="hover:text-white">Browse Listings</Link></li>
            <li><Link href="/categories" className="hover:text-white">Categories</Link></li>
            <li><Link href="/about" className="hover:text-white">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        {/* Account */}
        <div>
          <h3 className="mb-5 text-base font-semibold text-[#D5B45C]">
            Your Account
          </h3>

          <ul className="space-y-3 text-sm text-[#D6D3C9]">
            <li><Link href="/login" className="hover:text-white">Log In</Link></li>
            <li><Link href="/register" className="hover:text-white">Create Account</Link></li>
            <li><Link href="/register" className="hover:text-white">Start Selling</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms & Conditions</Link></li>
            <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 text-base font-semibold text-[#D5B45C]">
            Get in Touch
          </h3>

          <ul className="space-y-4 text-sm text-[#D6D3C9]">
            <li className="flex items-start gap-3">
              <FiMail className="mt-0.5 shrink-0 text-[#D5B45C]" />
              <span>support@bechedaw.com</span>
            </li>

            <li className="flex items-start gap-3">
              <FiPhone className="mt-0.5 shrink-0 text-[#D5B45C]" />
              <span>+880 1XXXXXXXXX</span>
            </li>

            <li className="flex items-start gap-3">
              <FiMapPin className="mt-0.5 shrink-0 text-[#D5B45C]" />
              <span>Dhaka, Bangladesh</span>
            </li>
          </ul>

          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#D5B45C] hover:text-white"
          >
            Contact Us <FiArrowUpRight />
          </Link>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-[#77786D]/40">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-center text-xs text-[#BDBCB2] sm:flex-row lg:px-8">
          <p>
            © {new Date().getFullYear()} Bechedaw. All rights reserved.
          </p>

          <p>Give good things a second home.</p>
        </div>
      </div>
    </footer>
  );
}
