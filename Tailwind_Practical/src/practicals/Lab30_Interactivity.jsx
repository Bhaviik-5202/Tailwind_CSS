import { useState } from "react";

export default function Lab30_Interactivity() {
  // Task 9: Checkbox toggle switch state
  const [toggleActive, setToggleActive] = useState(false);

  return (
    <div className="space-y-10 p-6 max-w-5xl mx-auto">
      <div className="border-b pb-4">
        <h1 className="text-3xl font-bold text-gray-800">
          Lab 30: Practicing Table, SVG, Transforms, and Interactivity in Tailwind
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Covers striped tables, responsive scrollable tables, colorized SVGs, hover transforms (scale, rotate, tilt), press states, toggle switches, and hover menus.
        </p>
      </div>

      {/* Task 1: Simple table with borders and striped rows (A) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          1. Simple Table with Borders and Striped Rows
        </span>
        <div className="overflow-hidden border border-gray-200 rounded-lg">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-100 text-gray-800 uppercase font-semibold text-xs border-b">
              <tr>
                <th className="py-3 px-4 border-r">ID</th>
                <th className="py-3 px-4 border-r">Student Name</th>
                <th className="py-3 px-4 border-r">Course</th>
                <th className="py-3 px-4">Grade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr className="odd:bg-white even:bg-gray-50 hover:bg-blue-50/50">
                <td className="py-2.5 px-4 border-r font-medium text-gray-900">101</td>
                <td className="py-2.5 px-4 border-r">Yash Patel</td>
                <td className="py-2.5 px-4 border-r">B.Tech CE</td>
                <td className="py-2.5 px-4 text-emerald-600 font-bold">A+</td>
              </tr>
              <tr className="odd:bg-white even:bg-gray-50 hover:bg-blue-50/50">
                <td className="py-2.5 px-4 border-r font-medium text-gray-900">102</td>
                <td className="py-2.5 px-4 border-r">Keyur Tanna</td>
                <td className="py-2.5 px-4 border-r">B.Tech IT</td>
                <td className="py-2.5 px-4 text-blue-600 font-bold">A</td>
              </tr>
              <tr className="odd:bg-white even:bg-gray-50 hover:bg-blue-50/50">
                <td className="py-2.5 px-4 border-r font-medium text-gray-900">103</td>
                <td className="py-2.5 px-4 border-r">Harsh Panchal</td>
                <td className="py-2.5 px-4 border-r">B.Tech CE</td>
                <td className="py-2.5 px-4 text-emerald-600 font-bold">A+</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Task 2: Responsive table which scrolls on mobile view (A) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          2. Responsive Table with Horizontal Scroll on Small Devices
        </span>
        <div className="overflow-x-auto border border-gray-200 rounded-lg shadow-xs">
          <table className="min-w-[650px] w-full text-left text-sm text-gray-600 divide-y divide-gray-200">
            <thead className="bg-slate-800 text-white text-xs uppercase font-medium">
              <tr>
                <th className="py-3 px-4">Order ID</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Total Amount</th>
                <th className="py-3 px-4">Payment Method</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              <tr className="hover:bg-gray-50">
                <td className="py-3 px-4 font-mono font-medium">#ORD-9021</td>
                <td className="py-3 px-4">Aarav Sharma</td>
                <td className="py-3 px-4 text-xs text-gray-500">2026-11-03</td>
                <td className="py-3 px-4 font-semibold text-gray-900">$249.00</td>
                <td className="py-3 px-4">Credit Card</td>
                <td className="py-3 px-4">
                  <span className="bg-emerald-100 text-emerald-700 text-xs px-2.5 py-1 rounded-full font-semibold">
                    Completed
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="py-3 px-4 font-mono font-medium">#ORD-9022</td>
                <td className="py-3 px-4">Priya Varma</td>
                <td className="py-3 px-4 text-xs text-gray-500">2026-11-03</td>
                <td className="py-3 px-4 font-semibold text-gray-900">$89.50</td>
                <td className="py-3 px-4">UPI</td>
                <td className="py-3 px-4">
                  <span className="bg-amber-100 text-amber-700 text-xs px-2.5 py-1 rounded-full font-semibold">
                    Pending
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-400 mt-2">
          Notice: Wrap table in <code className="bg-gray-100 px-1 py-0.5 rounded text-gray-600">overflow-x-auto</code> with a <code className="bg-gray-100 px-1 py-0.5 rounded text-gray-600">min-w-[650px]</code>.
        </p>
      </section>

      {/* Task 3: Display SVG icon with tailwind colors (A) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          3. Display SVG Icons with Tailwind Colors
        </span>
        <div className="flex flex-wrap items-center justify-center gap-8 py-3">
          {/* Star Icon */}
          <div className="flex flex-col items-center">
            <svg className="w-10 h-10 text-amber-400 fill-current" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-xs text-gray-500 mt-1">text-amber-400</span>
          </div>

          {/* Heart Icon */}
          <div className="flex flex-col items-center">
            <svg className="w-10 h-10 text-rose-500 fill-current" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
            <span className="text-xs text-gray-500 mt-1">text-rose-500</span>
          </div>

          {/* Check Circle Icon */}
          <div className="flex flex-col items-center">
            <svg className="w-10 h-10 text-emerald-500 fill-current" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-xs text-gray-500 mt-1">text-emerald-500</span>
          </div>
        </div>
      </section>

      {/* Task 4: Animated SVG Hover Color Change (B) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          4. Animated SVG Hover Color Change
        </span>
        <div className="flex flex-col items-center justify-center py-2">
          <svg
            className="w-16 h-16 text-indigo-500 hover:text-rose-500 transition-colors duration-300 cursor-pointer fill-current"
            viewBox="0 0 24 24"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <span className="text-xs text-gray-500 mt-2">
            Hover over the heart to watch it transition from indigo to rose!
          </span>
        </div>
      </section>

      {/* Task 5: Transform Scale on Hover (B) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          5. Transform Scale on Hover
        </span>
        <div className="flex justify-center">
          <div className="w-40 h-24 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold shadow-md transform hover:scale-110 transition-transform duration-200 cursor-pointer">
            Hover to Scale (110%)
          </div>
        </div>
      </section>

      {/* Task 6: Rotate element 45° on Hover (B) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          6. Rotate Element 45° on Hover
        </span>
        <div className="flex justify-center py-4">
          <div className="w-20 h-20 bg-amber-500 text-white font-bold rounded-2xl flex items-center justify-center shadow-lg transform hover:rotate-45 transition-transform duration-300 cursor-pointer">
            45°
          </div>
        </div>
        <p className="text-xs text-gray-500 text-center mt-2">
          Class: <code className="bg-gray-100 px-1 py-0.5 rounded">transform hover:rotate-45 transition-transform duration-300</code>
        </p>
      </section>

      {/* Task 7: Implement button with press effect (B) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          7. Button with Tactile Press Effect (Active Pseudo-class)
        </span>
        <div className="flex justify-center">
          <button className="bg-blue-600 hover:bg-blue-700 active:bg-blue-900 active:scale-95 active:shadow-inner text-white font-bold px-8 py-3 rounded-xl shadow-md transition-transform duration-100 select-none">
            Press Me Down
          </button>
        </div>
        <p className="text-xs text-gray-500 text-center mt-2">
          Class: <code className="bg-gray-100 px-1 py-0.5 rounded">active:scale-95 active:bg-blue-900 transition-transform</code>
        </p>
      </section>

      {/* Task 8: Implement card with 3d hover tilt effect (C) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          8. Card with 3D Hover Tilt Effect
        </span>
        <div className="flex justify-center">
          <div className="w-72 p-6 bg-gradient-to-tr from-violet-600 to-indigo-700 text-white rounded-2xl shadow-xl transform transition-transform duration-300 hover:-rotate-3 hover:scale-105 cursor-pointer">
            <span className="text-xs uppercase tracking-widest text-violet-200 font-semibold">Interactive Card</span>
            <h4 className="text-xl font-bold mt-2">3D Tilt on Hover</h4>
            <p className="text-xs text-violet-100 mt-2 leading-relaxed">
              Hover over this element to experience an intuitive tilt and scale transition.
            </p>
          </div>
        </div>
      </section>

      {/* Task 9: Design Interactive Checkbox Toggle State (C) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          9. Interactive Checkbox / Toggle Switch State
        </span>
        <div className="flex items-center justify-center space-x-4">
          <span className="text-sm font-medium text-gray-700">Notifications:</span>
          <button
            onClick={() => setToggleActive(!toggleActive)}
            className={`w-14 h-8 flex items-center rounded-full p-1 transition-colors duration-300 focus:outline-none ${
              toggleActive ? "bg-blue-600" : "bg-gray-300"
            }`}
          >
            <div
              className={`bg-white w-6 h-6 rounded-full shadow-md transform transition-transform duration-300 ${
                toggleActive ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
          <span className="text-xs font-semibold text-gray-500">
            {toggleActive ? "ENABLED" : "DISABLED"}
          </span>
        </div>
      </section>

      {/* Task 10: Design Interactive Menu (show/hide on hover) (C) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          10. Interactive Dropdown Menu (Show/Hide on Hover)
        </span>
        <div className="flex justify-center py-4">
          <div className="relative group inline-block">
            <button className="bg-slate-800 text-white px-5 py-2.5 rounded-lg text-sm font-medium flex items-center space-x-2">
              <span>Account Options</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Dropdown menu items */}
            <div className="absolute left-0 mt-1 w-48 bg-white border border-gray-200 rounded-xl shadow-xl py-2 hidden group-hover:block transition-all z-20">
              <a href="#profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600">
                User Profile
              </a>
              <a href="#billing" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600">
                Billing & Plans
              </a>
              <a href="#settings" className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600">
                System Settings
              </a>
              <div className="border-t my-1" />
              <a href="#logout" className="block px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                Log Out
              </a>
            </div>
          </div>
        </div>
        <p className="text-xs text-gray-500 text-center mt-2">
          Class: <code className="bg-gray-100 px-1 py-0.5 rounded">group relative</code> on wrapper and <code className="bg-gray-100 px-1 py-0.5 rounded">hidden group-hover:block</code> on dropdown.
        </p>
      </section>
    </div>
  );
}
