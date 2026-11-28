
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Clock,
  MapPin,
  Phone,
  Star,
  Utensils,
  Truck,
  ShoppingBag,
  Menu,
  Flame,
} from "lucide-react";

const popularDishes = [
  {
    id: 1,
    name: "Chilli Chicken Dry",
    category: "Chinese Starter",
    price: "₹220",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800",
    tag: "Popular",
  },
  {
    id: 2,
    name: "Chicken Schezwan Rice",
    category: "Rice & Noodles",
    price: "₹250",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800",
    tag: "Chef's Choice",
  },
  {
    id: 3,
    name: "Chicken Triple Rice",
    category: "Chinese Special",
    price: "₹280",
    image:
      "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800",
    tag: "Bestseller",
  },
];

const reviews = [
  {
    name: "Harsh Bhapkar",
    rating: 5,
    review:
      "Thai Spicy Chicken was perfectly crispy with a killer spicy kick. Great atmosphere with board games!",
  },
  {
    name: "Shahid Aragami",
    rating: 5,
    review:
      "Best place to hangout. The people here are nice and professional. Friendly environment!",
  },
  {
    name: "Suraj Patel",
    rating: 5,
    review:
      "Amazing food experience with great taste and quality. Highly recommended!",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fffaf3] text-[#24180f]">

      {/* NAVBAR */}
      

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#24150f]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">

          <div className="z-10 text-white">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/10 px-4 py-2 text-sm text-orange-300">
              <Flame size={16} />
              Experience the Taste of Fire
            </span>

            <h2 className="max-w-xl text-5xl font-black leading-tight sm:text-6xl lg:text-7xl">
              Craving Something
              <span className="block text-orange-500">
                Spicy?
              </span>
              <span className="block">Aag Laga De!</span>
            </h2>

            <p className="mt-6 max-w-lg text-lg leading-8 text-gray-300">
              Delicious Chinese flavours, mouth-watering dishes and
              unforgettable dining experiences. Come hungry, leave happy!
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-7 py-4 font-bold text-white transition hover:bg-orange-700"
              >
                Explore Menu
                <ArrowRight size={19} />
              </Link>

              <Link
                href="/contact"
                className="rounded-full border border-white/40 px-7 py-4 font-bold text-white transition hover:bg-white hover:text-black"
              >
                Visit Us
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-8">
              <div>
                <div className="flex items-center gap-1 text-xl font-bold">
                  <Star className="fill-yellow-400 text-yellow-400" />
                  5.0/5
                </div>
                <p className="mt-1 text-sm text-gray-400">Google Rating</p>
              </div>

              <div>
                <h3 className="text-xl font-bold">15+</h3>
                <p className="mt-1 text-sm text-gray-400">Customer Reviews</p>
              </div>

              <div>
                <h3 className="text-xl font-bold">₹200–400</h3>
                <p className="mt-1 text-sm text-gray-400">Per Person</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-full bg-orange-600/20 blur-3xl" />

            <Image
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200"
              alt="Restaurant dining experience"
              width={800}
              height={650}
              priority
              unoptimized
              className="relative h-[380px] w-full rounded-3xl object-cover shadow-2xl lg:h-[550px]"
            />

            <div className="absolute bottom-6 left-6 rounded-2xl bg-white p-4 shadow-xl">
              <div className="flex items-center gap-2">
                <Flame className="text-orange-600" />
                <span className="font-bold">Made with Passion</span>
              </div>
              <p className="mt-1 text-sm text-gray-500">
                Great food, great memories.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-12 sm:grid-cols-3 lg:px-8">

        {[
          {
            icon: <Utensils size={28} />,
            title: "Dine In",
            desc: "Enjoy a comfortable dining experience.",
          },
          {
            icon: <Truck size={28} />,
            title: "Home Delivery",
            desc: "Enjoy your favourite food at home.",
          },
          {
            icon: <ShoppingBag size={28} />,
            title: "Takeaway",
            desc: "Order your food and pick it up.",
          },
        ].map((service) => (
          <div
            key={service.title}
            className="flex items-center gap-5 rounded-2xl border border-orange-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="rounded-xl bg-orange-100 p-4 text-orange-600">
              {service.icon}
            </div>
            <div>
              <h3 className="text-lg font-bold">{service.title}</h3>
              <p className="mt-1 text-sm text-gray-500">{service.desc}</p>
            </div>
          </div>
        ))}

      </section>

      {/* POPULAR DISHES */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">

          <div className="mb-12 text-center">
            <span className="font-bold uppercase tracking-widest text-orange-600">
              Our Specialities
            </span>
            <h2 className="mt-3 text-4xl font-black sm:text-5xl">
              Popular Dishes
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-gray-500">
              Discover some of the dishes customers love at Aag Laga De.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {popularDishes.map((dish) => (
              <div
                key={dish.id}
                className="group overflow-hidden rounded-3xl border border-gray-100 bg-[#fffaf3] transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    width={600}
                    height={400}
                    unoptimized
                    className="h-64 w-full object-cover transition duration-500 group-hover:scale-110"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-orange-600 px-4 py-2 text-xs font-bold text-white">
                    {dish.tag}
                  </span>
                </div>

                <div className="p-6">
                  <p className="text-sm font-medium text-orange-600">
                    {dish.category}
                  </p>

                  <div className="mt-2 flex items-center justify-between gap-3">
                    <h3 className="text-xl font-bold">{dish.name}</h3>
                    <span className="text-lg font-black text-orange-600">
                      {dish.price}
                    </span>
                  </div>

                  <Link
                    href="/menu"
                    className="mt-6 flex items-center justify-between border-t border-orange-100 pt-4 font-semibold"
                  >
                    Explore Menu
                    <ArrowRight
                      size={19}
                      className="text-orange-600"
                    />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-8 py-4 font-bold text-white hover:bg-orange-700"
            >
              View Full Menu
              <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-2 lg:px-8">

        <div className="relative">
          <Image
            src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1000"
            alt="Restaurant interior"
            width={800}
            height={600}
            unoptimized
            className="h-[450px] w-full rounded-3xl object-cover"
          />

          <div className="absolute -bottom-6 -right-3 rounded-2xl bg-orange-600 p-6 text-white shadow-xl sm:right-6">
            <p className="text-3xl font-black">5.0 ★</p>
            <p className="mt-1 text-sm">Google Customer Rating</p>
          </div>
        </div>

        <div className="mt-6 lg:mt-0">
          <span className="font-bold uppercase tracking-widest text-orange-600">
            About Our Restaurant
          </span>

          <h2 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">
            Good Food.
            <span className="block text-orange-600">
              Great Memories.
            </span>
          </h2>

          <p className="mt-6 leading-8 text-gray-600">
            Welcome to Aag Laga De Restaurant, where delicious flavours
            and a friendly atmosphere come together. We aim to make
            every visit special with tasty food and a welcoming dining
            experience.
          </p>

          <p className="mt-4 leading-8 text-gray-600">
            Whether you are visiting with family or hanging out with
            friends, come and enjoy a memorable food experience with us.
          </p>

          <Link
            href="/about"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-orange-600 px-7 py-4 font-bold text-white hover:bg-orange-700"
          >
            Discover Our Story
            <ArrowRight size={19} />
          </Link>
        </div>

      </section>

      {/* REVIEWS */}
      <section className="bg-[#24150f] py-20 text-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">

          <div className="text-center">
            <span className="font-bold uppercase tracking-widest text-orange-400">
              Customer Experiences
            </span>
            <h2 className="mt-3 text-4xl font-black sm:text-5xl">
              What Our Customers Say
            </h2>

            <div className="mt-5 flex justify-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={23}
                  className="fill-yellow-400 text-yellow-400"
                />
              ))}
            </div>

            <p className="mt-2 text-gray-400">
              Rated 5.0 out of 5 based on 15 Google reviews.
            </p>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {reviews.map((review) => (
              <div
                key={review.name}
                className="rounded-2xl border border-white/10 bg-white/5 p-7"
              >
                <div className="flex gap-1">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={17}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                <p className="mt-5 leading-7 text-gray-300">
                  "{review.review}"
                </p>

                <h3 className="mt-6 font-bold">{review.name}</h3>
                <p className="mt-1 text-xs text-orange-400">
                  Google Reviewer
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">

        <div className="rounded-3xl bg-orange-600 p-8 text-white sm:p-14">
          <div className="grid items-center gap-10 lg:grid-cols-2">

            <div>
              <span className="font-bold uppercase tracking-widest text-orange-200">
                Visit Us Today
              </span>

              <h2 className="mt-4 text-4xl font-black sm:text-5xl">
                Your Next Favourite Meal Is Waiting!
              </h2>

              <p className="mt-5 leading-8 text-orange-100">
                Come visit Aag Laga De Restaurant and enjoy delicious
                food with your loved ones.
              </p>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Aag+Laga+De+Restaurant+Undri+Pune"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-orange-600 hover:bg-orange-50"
              >
                Get Directions
                <ArrowRight size={19} />
              </a>
            </div>

            <div className="space-y-6 rounded-2xl bg-white/10 p-7">
              <div className="flex gap-4">
                <MapPin />
                <div>
                  <h3 className="font-bold">Our Location</h3>
                  <p className="mt-1 text-sm text-orange-100">
                    FW36+6FM, Undri, Pune, Maharashtra 411060
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock />
                <div>
                  <h3 className="font-bold">Opening Hours</h3>
                  <p className="mt-1 text-sm text-orange-100">
                    Opens at 1:00 PM (confirm closing time with owner)
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Utensils />
                <div>
                  <h3 className="font-bold">Dining Options</h3>
                  <p className="mt-1 text-sm text-orange-100">
                    Dine-in, Delivery and Drive-through
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>

      </section>

      {/* FOOTER */}
      <footer className="bg-[#1b100b] px-5 pb-8 pt-14 text-white">

        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">

          <div>
            <h2 className="text-2xl font-black">
              Aag Laga De
            </h2>
            <p className="mt-2 text-sm tracking-widest text-orange-500">
              RESTAURANT
            </p>
            <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
              Great food, friendly people and unforgettable moments.
              Visit us and experience the flavour.
            </p>
          </div>

          <div>
            <h3 className="font-bold">Quick Links</h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-gray-400">
              <Link href="/">Home</Link>
              <Link href="/menu">Menu</Link>
              <Link href="/about">About Us</Link>
              <Link href="/gallery">Gallery</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>

          <div>
            <h3 className="font-bold">Our Services</h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-gray-400">
              <p>Dine In</p>
              <p>Home Delivery</p>
              <p>Drive Through</p>
              <p>Online Ordering</p>
            </div>
          </div>

          <div>
            <h3 className="font-bold">Find Us</h3>
            <p className="mt-5 text-sm leading-7 text-gray-400">
              FW36+6FM, Undri,
              <br />
              Pune, Maharashtra 411060
            </p>

            
          </div>

        </div>

      </footer>

    </main>
  );
}
