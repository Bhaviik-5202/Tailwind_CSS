export default function Lab27_EffectsFilters() {
  return (
    <div className="space-y-10 p-6 max-w-5xl mx-auto">
      <div className="border-b pb-4">
        <h1 className="text-3xl font-bold text-gray-800">
          Lab 27: Practicing Background, Lines, Effects and Filters in Tailwind
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Covers gradients, glassmorphism, blur on hover, border styles, shadow depth, blend modes, image filters, rings, and hover lift effects.
        </p>
      </div>

      {/* Task 1: Hero banner with a left-to-right gradient background (A) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          1. Hero Banner with Left-to-Right Gradient
        </span>
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 text-white p-8 rounded-2xl shadow-lg">
          <h2 className="text-3xl font-extrabold mb-2">Build Modern Interfaces</h2>
          <p className="text-blue-100 max-w-lg text-sm leading-relaxed mb-4">
            Gradient backgrounds make hero sections visually striking. Styled with <code className="bg-black/20 px-1 py-0.5 rounded">bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700</code>.
          </p>
          <button className="bg-white text-indigo-700 font-semibold px-4 py-2 rounded-lg text-sm shadow hover:bg-blue-50">
            Explore Features
          </button>
        </div>
      </section>

      {/* Task 2: Card with a background image and white text overlay (A) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          2. Card with Background Image and White Text Overlay
        </span>
        <div className="max-w-md mx-auto relative rounded-xl overflow-hidden shadow-lg h-64 bg-slate-800 flex items-end">
          {/* Simulated Image Background */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent z-10" />
          <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />

          {/* Text Overlay */}
          <div className="relative z-20 p-6 text-white">
            <span className="text-xs uppercase tracking-widest text-blue-400 font-semibold">
              Travel & Adventure
            </span>
            <h3 className="text-xl font-bold mt-1">Exploring the Serene Mountains</h3>
            <p className="text-sm text-gray-200 mt-1 line-clamp-2">
              High-contrast white text positioned securely over a dark overlay for maximum readability.
            </p>
          </div>
        </div>
      </section>

      {/* Task 3: Glass-effect card on top of a colorful background (B) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          3. Glass-Effect (Glassmorphism) Card
        </span>
        <div className="bg-gradient-to-tr from-pink-500 via-rose-500 to-amber-400 p-8 rounded-2xl flex justify-center items-center">
          <div className="backdrop-blur-md bg-white/20 border border-white/30 p-6 rounded-2xl max-w-sm text-white shadow-xl">
            <h4 className="text-xl font-bold">Glassmorphism Card</h4>
            <p className="text-xs text-white/90 mt-2 leading-relaxed">
              Achieved using Tailwind classes: <code className="bg-white/20 px-1 py-0.5 rounded">backdrop-blur-md bg-white/20 border border-white/30</code>.
            </p>
            <button className="mt-4 bg-white/30 hover:bg-white/40 text-white text-xs font-semibold px-4 py-2 rounded-lg border border-white/40">
              Frosted Glass Button
            </button>
          </div>
        </div>
      </section>

      {/* Task 4: Image that becomes blurred when hovered (A) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          4. Image that Becomes Blurred When Hovered
        </span>
        <div className="max-w-sm mx-auto text-center">
          <div className="overflow-hidden rounded-xl border">
            <div className="h-44 bg-gradient-to-r from-teal-500 to-emerald-600 flex items-center justify-center text-white text-lg font-bold transition duration-300 hover:blur-sm cursor-pointer select-none">
              Hover over me to blur!
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-2">Class: <code className="bg-gray-100 px-1 py-0.5 rounded">transition duration-300 hover:blur-sm</code></p>
        </div>
      </section>

      {/* Task 5: Three boxes with different border styles and spacing (B) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          5. Three Boxes with Different Border Styles and Spacing
        </span>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border-2 border-solid border-blue-500 p-5 rounded-lg bg-blue-50/30 text-center">
            <h5 className="font-bold text-blue-700">Solid Border</h5>
            <p className="text-xs text-gray-600 mt-1">border-2 border-solid border-blue-500</p>
          </div>
          <div className="border-2 border-dashed border-emerald-500 p-5 rounded-lg bg-emerald-50/30 text-center">
            <h5 className="font-bold text-emerald-700">Dashed Border</h5>
            <p className="text-xs text-gray-600 mt-1">border-2 border-dashed border-emerald-500</p>
          </div>
          <div className="border-2 border-dotted border-purple-500 p-5 rounded-lg bg-purple-50/30 text-center">
            <h5 className="font-bold text-purple-700">Dotted Border</h5>
            <p className="text-xs text-gray-600 mt-1">border-2 border-dotted border-purple-500</p>
          </div>
        </div>
      </section>

      {/* Task 6: 3 cards each using a different shadow depth (B) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          6. Three Cards with Different Shadow Depths
        </span>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white border border-gray-100 rounded-xl shadow-sm text-center">
            <h5 className="font-bold text-gray-800">Small Shadow</h5>
            <p className="text-xs text-gray-500 mt-1">shadow-sm</p>
          </div>
          <div className="p-6 bg-white border border-gray-100 rounded-xl shadow-md text-center">
            <h5 className="font-bold text-gray-800">Medium Shadow</h5>
            <p className="text-xs text-gray-500 mt-1">shadow-md</p>
          </div>
          <div className="p-6 bg-white border border-gray-100 rounded-xl shadow-2xl text-center">
            <h5 className="font-bold text-gray-800">2XL Deep Shadow</h5>
            <p className="text-xs text-gray-500 mt-1">shadow-2xl</p>
          </div>
        </div>
      </section>

      {/* Task 7: Section with background image and text readable using blend modes (C) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          7. Section with Background and Readable Text using Blend Modes
        </span>
        <div className="relative rounded-xl overflow-hidden bg-indigo-900 p-8 text-center text-white">
          <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-indigo-600 mix-blend-multiply opacity-80" />
          <div className="relative z-10">
            <h3 className="text-2xl font-black uppercase tracking-wider">
              Creative Blend Modes
            </h3>
            <p className="text-sm text-indigo-100 max-w-md mx-auto mt-2">
              Combining background colors with <code className="bg-black/30 px-1 py-0.5 rounded">mix-blend-multiply</code> provides rich contrast for readability.
            </p>
          </div>
        </div>
      </section>

      {/* Task 8: 3 images, each with a different filter, and remove filter on hover (B) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          8. Three Filtered Elements (Hover to Remove Filter)
        </span>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="h-32 bg-gradient-to-tr from-amber-400 to-rose-600 rounded-lg flex items-center justify-center text-white font-bold grayscale hover:grayscale-0 transition duration-300 cursor-pointer shadow">
              Grayscale (hover me)
            </div>
            <span className="text-xs text-gray-500 mt-1 block">grayscale hover:grayscale-0</span>
          </div>
          <div className="text-center">
            <div className="h-32 bg-gradient-to-tr from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold sepia hover:sepia-0 transition duration-300 cursor-pointer shadow">
              Sepia (hover me)
            </div>
            <span className="text-xs text-gray-500 mt-1 block">sepia hover:sepia-0</span>
          </div>
          <div className="text-center">
            <div className="h-32 bg-gradient-to-tr from-emerald-400 to-lime-600 rounded-lg flex items-center justify-center text-white font-bold invert hover:invert-0 transition duration-300 cursor-pointer shadow">
              Invert (hover me)
            </div>
            <span className="text-xs text-gray-500 mt-1 block">invert hover:invert-0</span>
          </div>
        </div>
      </section>

      {/* Task 9: Div with a pulsing animated gradient (C) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          9. Div with Pulsing Animated Gradient
        </span>
        <div className="animate-pulse bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 text-white p-6 rounded-xl text-center shadow-lg">
          <h4 className="text-xl font-bold">Pulsing Gradient Container</h4>
          <p className="text-sm text-pink-100 mt-1">Class: <code className="bg-black/30 px-1 py-0.5 rounded">animate-pulse bg-gradient-to-r</code></p>
        </div>
      </section>

      {/* Task 10: Layout showing horizontal and vertical separator lines (B) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          10. Horizontal and Vertical Separators (Divide Utilities)
        </span>
        <div className="border rounded-xl overflow-hidden bg-gray-50 divide-y divide-gray-300">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-300">
            <div className="p-4 text-center">
              <h5 className="font-semibold text-gray-800">Top Left</h5>
              <p className="text-xs text-gray-500">Separated by vertical line on right</p>
            </div>
            <div className="p-4 text-center">
              <h5 className="font-semibold text-gray-800">Top Right</h5>
              <p className="text-xs text-gray-500">Separated by vertical line on left</p>
            </div>
          </div>
          <div className="p-4 text-center bg-gray-100">
            <h5 className="font-semibold text-gray-800">Bottom Section</h5>
            <p className="text-xs text-gray-500">Separated by horizontal divide-y line</p>
          </div>
        </div>
      </section>

      {/* Task 11: Card that increases its ring size when hovered (B) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          11. Card with Dynamic Ring Expansion on Hover
        </span>
        <div className="max-w-sm mx-auto p-6 bg-white rounded-xl ring-2 ring-blue-400 hover:ring-8 hover:ring-blue-600 transition-all duration-300 text-center cursor-pointer shadow-sm">
          <h4 className="font-bold text-gray-800">Hover Over Me!</h4>
          <p className="text-xs text-gray-500 mt-2">
            Class: <code className="bg-gray-100 px-1 py-0.5 rounded">ring-2 hover:ring-8 hover:ring-blue-600 transition-all</code>
          </p>
        </div>
      </section>

      {/* Task 12: Card that lifts upward when hovered with shadow increase (B) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          12. Card that Lifts Upward on Hover with Shadow Increase
        </span>
        <div className="max-w-sm mx-auto p-6 bg-white border rounded-xl shadow-md transition-all duration-300 hover:-translate-y-2.5 hover:shadow-2xl cursor-pointer text-center">
          <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-3 font-bold">
            ↑
          </div>
          <h4 className="font-bold text-gray-800">Interactive Floating Card</h4>
          <p className="text-xs text-gray-500 mt-1">
            Class: <code className="bg-gray-100 px-1 py-0.5 rounded">hover:-translate-y-2.5 hover:shadow-2xl transition-all</code>
          </p>
        </div>
      </section>
    </div>
  );
}
