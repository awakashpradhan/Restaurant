
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ChartNoAxesCombined,
  Users,
  UserRound,
  Award,
  MessageCircle,
  Utensils,
  ShoppingBag,
  Wallet,
  CalendarDays,
  Star,
  Settings,
  Menu,
  X,
  Search,
  Bell,
  ChevronDown,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  LogOut,
  Plus,
  MoreHorizontal,
  IndianRupee,
  ClipboardList,
} from "lucide-react";

const navigation = [
  { label: "Dashboard", href: "#overview", icon: LayoutDashboard },
  { label: "Inventory", href: "#inventory", icon: Package },
  { label: "Sales Analytics", href: "#analytics", icon: ChartNoAxesCombined },
  { label: "Staff Management", href: "#staff", icon: Users },
  { label: "Customer CRM", href: "#customers", icon: UserRound },
  { label: "Loyalty & Membership", href: "#loyalty", icon: Award },
  { label: "WhatsApp Automation", href: "#whatsapp", icon: MessageCircle },
  { label: "Menu Management", href: "#menu", icon: Utensils },
  { label: "Orders", href: "#orders", icon: ShoppingBag },
  { label: "Expenses", href: "#expenses", icon: Wallet },
  { label: "Reservations", href: "#reservations", icon: CalendarDays },
  { label: "Customer Reviews", href: "#reviews", icon: Star },
  { label: "Settings", href: "#settings", icon: Settings },
];

const salesData = [
  { day: "Mon", sales: 45 },
  { day: "Tue", sales: 65 },
  { day: "Wed", sales: 52 },
  { day: "Thu", sales: 80 },
  { day: "Fri", sales: 62 },
  { day: "Sat", sales: 95 },
  { day: "Sun", sales: 75 },
];

const inventory = [
  { name: "Chicken", category: "Meat", stock: "3 kg", status: "Low Stock" },
  { name: "Flour", category: "Grocery", stock: "12 kg", status: "Available" },
  { name: "Cooking Oil", category: "Grocery", stock: "2 L", status: "Low Stock" },
  { name: "Paneer", category: "Dairy", stock: "8 kg", status: "Available" },
  { name: "Vegetables", category: "Fresh Produce", stock: "5 kg", status: "Available" },
];

const recentOrders = [
  { id: "#ORD-1024", customer: "Rahul Sharma", amount: "₹850", status: "Completed" },
  { id: "#ORD-1025", customer: "Priya Singh", amount: "₹450", status: "Preparing" },
  { id: "#ORD-1026", customer: "Amit Das", amount: "₹1,200", status: "Pending" },
  { id: "#ORD-1027", customer: "Neha Gupta", amount: "₹650", status: "Completed" },
];

const staffMembers = [
  { name: "Rahul Sharma", role: "Manager", status: "Active" },
  { name: "Amit Das", role: "Chef", status: "Active" },
  { name: "Priya Singh", role: "Waiter", status: "Active" },
  { name: "Rohan Roy", role: "Kitchen Staff", status: "On Leave" },
];

const customers = [
  { name: "Rahul Sharma", visits: 12, spent: "₹8,500", tier: "Gold" },
  { name: "Priya Singh", visits: 8, spent: "₹5,200", tier: "Silver" },
  { name: "Amit Das", visits: 5, spent: "₹2,800", tier: "Bronze" },
];

function SectionHeading({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: string;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className="text-lg font-bold text-gray-900">{title}</h2>
        <p className="mt-1 text-sm text-gray-500">{description}</p>
      </div>
      {action && (
        <button className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium hover:bg-orange-50 hover:text-orange-600">
          <Plus size={16} /> {action}
        </button>
      )}
    </div>
  );
}

function StatCard({
  title,
  value,
  change,
  icon: Icon,
  positive = true,
}: {
  title: string;
  value: string;
  change: string;
  icon: React.ElementType;
  positive?: boolean;
}) {
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
          <Icon size={21} />
        </div>
        <span className={`flex items-center gap-1 text-xs font-semibold ${positive ? "text-green-600" : "text-red-500"}`}>
          {positive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          {change}
        </span>
      </div>
      <p className="mt-4 text-sm text-gray-500">{title}</p>
      <h3 className="mt-1 text-2xl font-bold text-gray-900">{value}</h3>
    </div>
  );
}

export default function AdminDashboard() {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activePage, setActivePage] = useState("Dashboard");

  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    router.replace("/admin/login");
  };

  const handleNavigation = (label: string, href: string) => {
    setActivePage(label);
    setSidebarOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-[#191919] text-white transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-5">
          <div>
            <h1 className="text-xl font-bold text-orange-500">
              Aag Laga De
            </h1>
            <p className="mt-1 text-xs text-gray-400">Restaurant Management</p>
          </div>

          <button
            className="lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={22} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
            Main Menu
          </p>

          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.label;

            return (
              <button
                key={item.label}
                onClick={() => handleNavigation(item.label, item.href)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm transition ${
                  isActive
                    ? "bg-orange-600 font-semibold text-white"
                    : "text-gray-400 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="border-t border-white/10 p-4">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-600 font-bold">
              A
            </div>
            <div>
              <p className="text-sm font-semibold">Restaurant Owner</p>
              <p className="text-xs text-gray-400">Administrator</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-400 hover:bg-red-500/10 hover:text-red-400"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-h-screen lg:ml-64">

        {/* Top Header */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-100 bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 hover:bg-gray-100 lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu size={23} />
            </button>

            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Admin Dashboard
              </h2>
              <p className="hidden text-xs text-gray-500 sm:block">
                Welcome back! Here's your restaurant overview.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 md:flex">
              <Search size={17} className="text-gray-400" />
              <input
                type="search"
                placeholder="Search..."
                className="w-32 text-sm outline-none lg:w-48"
              />
            </div>  

            <button
              className="relative rounded-lg p-2 hover:bg-gray-100"
              aria-label="Notifications"
            >
              <Bell size={21} className="text-gray-600" />
              <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
            </button>

            <div className="hidden items-center gap-2 border-l border-gray-200 pl-3 sm:flex">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-100 font-bold text-orange-700">
                A
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">Admin</p>
                <p className="text-xs text-gray-400">Owner</p>
              </div>
              <ChevronDown size={15} className="text-gray-400" />
            </div>
          </div>
        </header>

        {/* Dashboard Body */}
        <div className="space-y-8 p-4 sm:p-6 lg:p-8">

          {/* Overview */}
          <section id="overview" className="scroll-mt-24">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Dashboard Overview
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                  Monitor your restaurant's performance.
                </p>
              </div>

              <button className="rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-700">
                Download Report
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                title="Total Revenue"
                value="₹85,450"
                change="+12.5%"
                icon={IndianRupee}
              />
              <StatCard
                title="Total Orders"
                value="1"
                change="+8.2%"
                icon={ShoppingBag}
              />
              <StatCard
                title="Total Customers"
                value="856"
                change="+15.3%"
                icon={Users}
              />
              <StatCard
                title="Total Menu Items"
                value="48"
                change="+4.5%"
                icon={Utensils}
              />
            </div>
          </section>

          {/* Analytics */}
          <section id="analytics" className="scroll-mt-24">
            <SectionHeading
              title="Sales Analytics"
              description="A sample overview of your restaurant's weekly performance."
            />

            <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
              {/* Sales Chart */}
              <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm xl:col-span-2">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-gray-900">Weekly Revenue</h3>
                    <p className="mt-1 text-xs text-gray-500">Sample sales data</p>
                  </div>
                  <span className="rounded-lg bg-orange-50 px-3 py-2 text-xs font-semibold text-orange-600">
                    This Week
                  </span>
                </div>

                <div className="flex h-56 items-end justify-around gap-2 border-b border-gray-100 pb-2">
                  {salesData.map((item) => (
                    <div
                      key={item.day}
                      className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                    >
                      <div className="flex w-full flex-1 items-end">
                        <div
                          title={`${item.sales}% of chart scale`}
                          className={`w-full rounded-t-md transition-all hover:bg-orange-700 ${
                            item.sales === 95 ? "bg-orange-600" : "bg-orange-300"
                          }`}
                          style={{ height: `${item.sales}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-500">{item.day}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-xs text-gray-400">
                  Illustrative chart values. Replace with actual sales records later.
                </p>
              </div>

              {/* Sales Summary */}
              <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                <h3 className="font-bold text-gray-900">Sales Summary</h3>

                <div className="mt-6 space-y-6">
                  {[
                    ["Food Sales", "₹65,000", "76%"],
                    ["Beverage Sales", "₹12,450", "15%"],
                    ["Other Sales", "₹8,000", "9%"],
                  ].map(([name, amount, percent]) => (
                    <div key={name}>
                      <div className="mb-2 flex justify-between text-sm">
                        <span className="text-gray-500">{name}</span>
                        <span className="font-semibold text-gray-900">{amount}</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                        <div
                          className="h-full rounded-full bg-orange-500"
                          style={{ width: percent }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Inventory */}
          <section id="inventory" className="scroll-mt-24">
            <SectionHeading
              title="Inventory Management"
              description="Monitor ingredients, stock levels and availability."
              action="Add Stock"
            />

            <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
              <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm xl:col-span-2">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[550px] text-left text-sm">
                    <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                      <tr>
                        <th className="px-5 py-4">Item</th>
                        <th className="px-5 py-4">Category</th>
                        <th className="px-5 py-4">Stock</th>
                        <th className="px-5 py-4">Status</th>
                        <th className="px-5 py-4">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {inventory.map((item) => (
                        <tr key={item.name}>
                          <td className="px-5 py-4 font-semibold text-gray-800">
                            {item.name}
                          </td>
                          <td className="px-5 py-4 text-gray-500">{item.category}</td>
                          <td className="px-5 py-4 text-gray-700">{item.stock}</td>
                          <td className="px-5 py-4">
                            <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                              item.status === "Low Stock"
                                ? "bg-red-50 text-red-600"
                                : "bg-green-50 text-green-600"
                            }`}>
                              {item.status}
                            </span>
                          </td>
                          <td className="px-5 py-4">
                            <button className="text-orange-600 hover:underline">
                              Update
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="rounded-xl border border-red-100 bg-red-50 p-5">
                <div className="flex items-center gap-2 text-red-600">
                  <AlertTriangle size={21} />
                  <h3 className="font-bold">Low Stock Alerts</h3>
                </div>
                <p className="mt-3 text-sm text-gray-600">
                  Some ingredients need attention.
                </p>
                <div className="mt-5 space-y-4">
                  <div className="flex justify-between text-sm">
                    <span>Chicken</span>
                    <span className="font-semibold text-red-600">3 kg left</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Cooking Oil</span>
                    <span className="font-semibold text-red-600">2 L left</span>
                  </div>
                </div>
                <button className="mt-6 w-full rounded-lg bg-red-600 py-2.5 text-sm font-semibold text-white hover:bg-red-700">
                  Manage Inventory
                </button>
              </div>
            </div>
          </section>

          {/* Orders */}
          <section id="orders" className="scroll-mt-24">
            <SectionHeading
              title="Recent Orders"
              description="Monitor your latest restaurant orders."
              action="View All Orders"
            />

            <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[550px] text-left text-sm">
                  <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                    <tr>
                      <th className="px-5 py-4">Order ID</th>
                      <th className="px-5 py-4">Customer</th>
                      <th className="px-5 py-4">Amount</th>
                      <th className="px-5 py-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {recentOrders.map((order) => (
                      <tr key={order.id}>
                        <td className="px-5 py-4 font-semibold text-gray-800">{order.id}</td>
                        <td className="px-5 py-4 text-gray-600">{order.customer}</td>
                        <td className="px-5 py-4 font-semibold">{order.amount}</td>
                        <td className="px-5 py-4">
                          <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                            order.status === "Completed"
                              ? "bg-green-50 text-green-600"
                              : order.status === "Preparing"
                              ? "bg-blue-50 text-blue-600"
                              : "bg-yellow-50 text-yellow-700"
                          }`}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Staff */}
          <section id="staff" className="scroll-mt-24">
            <SectionHeading
              title="Staff Management"
              description="Monitor employees and their current work status."
              action="Add Staff"
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard title="Total Staff" value="18" change="+2 this month" icon={Users} />
              <StatCard title="Present Today" value="14" change="78% attendance" icon={CheckCircle2} />
              <StatCard title="On Leave" value="2" change="Today" icon={CalendarDays} positive={false} />
              <StatCard title="Pending Tasks" value="5" change="3 completed" icon={ClipboardList} />
            </div>

            <div className="mt-5 rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
              <h3 className="mb-4 font-bold text-gray-900">Team Members</h3>
              <div className="space-y-4">
                {staffMembers.map((staff) => (
                  <div key={staff.name} className="flex items-center justify-between gap-3 border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 font-semibold text-orange-700">
                        {staff.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-800">{staff.name}</p>
                        <p className="text-xs text-gray-500">{staff.role}</p>
                      </div>
                    </div>
                    <span className={`rounded-full px-3 py-1 text-xs ${
                      staff.status === "Active"
                        ? "bg-green-50 text-green-600"
                        : "bg-yellow-50 text-yellow-700"
                    }`}>
                      {staff.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CRM */}
          <section id="customers" className="scroll-mt-24">
            <SectionHeading
              title="Customer Relationship Management"
              description="Understand your customers and their dining habits."
              action="View Customers"
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <StatCard title="Total Customers" value="856" change="+15%" icon={Users} />
              <StatCard title="Returning Customers" value="320" change="+9%" icon={UserRound} />
              <StatCard title="Customer Satisfaction" value="4.8/5" change="+0.3" icon={Star} />
            </div>

            <div className="mt-5 rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
              <h3 className="mb-4 font-bold text-gray-900">Top Customers</h3>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[450px] text-left text-sm">
                  <thead className="text-xs uppercase text-gray-500">
                    <tr>
                      <th className="pb-4">Customer</th>
                      <th className="pb-4">Visits</th>
                      <th className="pb-4">Total Spent</th>
                      <th className="pb-4">Membership</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {customers.map((customer) => (
                      <tr key={customer.name}>
                        <td className="py-4 font-medium">{customer.name}</td>
                        <td className="py-4">{customer.visits}</td>
                        <td className="py-4">{customer.spent}</td>
                        <td className="py-4">
                          <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
                            {customer.tier}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Loyalty */}
          <section id="loyalty" className="scroll-mt-24">
            <SectionHeading
              title="Loyalty & Membership"
              description="Reward regular customers and encourage repeat visits."
              action="Create Reward"
            />

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {[
                { name: "Bronze", points: "100 Points", color: "bg-orange-100 text-orange-800", members: "420 Members" },
                { name: "Silver", points: "500 Points", color: "bg-gray-200 text-gray-800", members: "280 Members" },
                { name: "Gold", points: "1000 Points", color: "bg-yellow-100 text-yellow-800", members: "156 Members" },
              ].map((tier) => (
                <div key={tier.name} className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                  <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${tier.color}`}>
                    <Award size={22} />
                  </div>
                  <h3 className="text-lg font-bold">{tier.name} Membership</h3>
                  <p className="mt-2 text-sm text-gray-500">{tier.points} required</p>
                  <p className="mt-3 text-sm font-medium text-gray-800">{tier.members}</p>
                </div>
              ))}
            </div>
          </section>

          {/* WhatsApp */}
          <section id="whatsapp" className="scroll-mt-24">
            <SectionHeading
              title="WhatsApp Automation"
              description="Prepare customer communication templates and campaigns."
            />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-green-100 p-3 text-green-600">
                    <MessageCircle size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold">Birthday Greetings</h3>
                    <p className="text-xs text-gray-500">Customer birthday messages</p>
                  </div>
                </div>
                <p className="my-5 text-sm leading-6 text-gray-600">
                  Send personalized birthday wishes and special offers to your loyal customers.
                </p>
                <button className="w-full rounded-lg border border-green-600 py-2.5 text-sm font-semibold text-green-700 hover:bg-green-50">
                  Configure Template
                </button>
              </div>

              <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-green-100 p-3 text-green-600">
                    <MessageCircle size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold">Promotional Campaigns</h3>
                    <p className="text-xs text-gray-500">Special offers and announcements</p>
                  </div>
                </div>
                <p className="my-5 text-sm leading-6 text-gray-600">
                  Prepare messages for new menu launches, discounts and restaurant promotions.
                </p>
                <button className="w-full rounded-lg border border-green-600 py-2.5 text-sm font-semibold text-green-700 hover:bg-green-50">
                  Create Campaign
                </button>
              </div>
            </div>
          </section>

          {/* Menu */}
          <section id="menu" className="scroll-mt-24">
            <SectionHeading
              title="Menu Management"
              description="Manage your restaurant food items and menu categories."
              action="Add Menu Item"
            />
            <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-bold text-gray-900">Your Restaurant Menu</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Add, edit, delete and manage item availability.
                  </p>
                </div>
                <button
                  onClick={() => router.push("/admin/dashboard/menu")}
                  className="rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
                >
                  Manage Menu <ArrowUpRight size={15} className="ml-1 inline" />
                </button>
              </div>
            </div>
          </section>

          {/* Expenses */}
          <section id="expenses" className="scroll-mt-24">
            <SectionHeading
              title="Expense Management"
              description="Keep track of your restaurant's operational costs."
              action="Add Expense"
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <StatCard title="Monthly Expenses" value="₹32,500" change="+4.2%" icon={Wallet} positive={false} />
              <StatCard title="Food Costs" value="₹18,000" change="+2.1%" icon={Package} positive={false} />
              <StatCard title="Other Expenses" value="₹14,500" change="-3.5%" icon={IndianRupee} />
            </div>
          </section>

          {/* Reservations */}
          <section id="reservations" className="scroll-mt-24">
            <SectionHeading
              title="Table Reservations"
              description="Manage customer table bookings."
              action="Add Reservation"
            />
            <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-3xl font-bold text-gray-900">08</p>
                  <p className="mt-1 text-sm text-gray-500">Today's reservations (demo)</p>
                </div>
                <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                  <CalendarDays size={25} />
                </div>
              </div>
              <p className="mt-5 text-sm text-gray-500">
                Use this section to manage table bookings, guest counts and reservation timings.
              </p>
            </div>
          </section>

          {/* Reviews */}
          <section id="reviews" className="scroll-mt-24">
            <SectionHeading
              title="Customer Reviews"
              description="Keep track of customer feedback and satisfaction."
            />
            <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-3xl font-bold text-gray-900">5.0 / 5.0</p>
                  <p className="mt-1 text-sm text-gray-500">Sample customer rating</p>
                </div>
                <div className="flex gap-1 text-yellow-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={23} fill="currentColor" />
                  ))}
                </div>
              </div>
              <p className="mt-4 text-sm text-gray-600">
                Monitor customer feedback, identify complaints and improve restaurant service.
              </p>
            </div>
          </section>

          {/* Settings */}
          <section id="settings" className="scroll-mt-24">
            <SectionHeading
              title="Restaurant Settings"
              description="Manage your restaurant's basic business information."
            />
            <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-gray-900">Aag Laga De Restaurant</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Restaurant details, contact information, timings and preferences.
                  </p>
                </div>
                <Settings className="text-orange-600" size={25} />
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="border-t border-gray-200 pt-6 text-center text-xs text-gray-400">
            © 2026 Aag Laga De Restaurant · Admin Management Panel
          </footer>

        </div>
      </main>
    </div>
  );
}
