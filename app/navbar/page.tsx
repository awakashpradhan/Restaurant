"use client"
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Flame, Menu } from "lucide-react"

export function Navbar() {
    const router = useRouter();
  return (
      <header className="sticky top-0 z-50 border-b border-orange-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-600 text-white">
              <Flame size={25} />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight">
                Aag Laga De
              </h1>
              <p className="text-xs tracking-widest text-orange-600">
                RESTAURANT
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {/* <Link href="/" className="font-medium hover:text-orange-600">
              Home
            </Link> */}
            <button onClick={()=>router.push("/")}>Home</button>
            <Link href="/menu" className="font-medium hover:text-orange-600">
              Menu
            </Link>
            <Link href="/about" className="font-medium hover:text-orange-600">
              About
            </Link>
            <Link href="/gallery" className="font-medium hover:text-orange-600">
              Gallery
            </Link>
            <Link href="/contact" className="font-medium hover:text-orange-600">
              Contact
            </Link>
          </nav>

          <Link
            href="/menu"
            className="hidden rounded-full bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700 md:inline-flex"
          >
            Order Now
          </Link>

          <button
            className="rounded-lg p-2 hover:bg-orange-50 md:hidden"
            aria-label="Open menu"
          >
            <Menu size={25} />
          </button>

        </div>
        </header>
      )
}