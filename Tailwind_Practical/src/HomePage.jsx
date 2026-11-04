export default function HomePage({ onSelectLab }) {
  const labList = [
    {
      id: 25,
      labNumber: "Lab 25",
      title: "Typography & Spacing Classes",
      description:
        "Practice utility classes for fonts, text alignments, line heights, margins, paddings, and heading hierarchies.",
      topics: [
        "Centered Blog Title & Subtitle",
        "Spaced Content Card",
        "Highlighted Pricing Card",
        "Italic Blockquote & Line Height",
        "Equal Spaced Nav Links",
        "H1–H6 Headings & Newsletter Form",
      ],
      badgeColor: "bg-blue-100 text-blue-700 border-blue-200",
      buttonColor: "bg-blue-600 hover:bg-blue-700",
      tag: "10 Exercises",
    },
    {
      id: 26,
      labNumber: "Lab 26",
      title: "Sizing Classes",
      description:
        "Master width, height, min/max dimensions, responsive images, fixed-size cards, and aspect ratios.",
      topics: [
        "Responsive 3-Image Gallery",
        "Fixed-Size Product Card (w-72 h-96)",
        "Sidebar & Content Layout",
        "Square Boxes of Varied Sizes",
        "Screen Height Hero (h-screen)",
        "Scrollable Box & 16:9 Aspect Video",
      ],
      badgeColor: "bg-emerald-100 text-emerald-700 border-emerald-200",
      buttonColor: "bg-emerald-600 hover:bg-emerald-700",
      tag: "10 Exercises",
    },
    {
      id: 27,
      labNumber: "Lab 27",
      title: "Background, Lines, Effects & Filters",
      description:
        "Explore color gradients, background overlays, glassmorphism, blur effects, border styles, shadows, and blend modes.",
      topics: [
        "Left-to-Right Gradient Banner",
        "Background Image with Text Overlay",
        "Glassmorphism Backdrop Blur Card",
        "Hover Blur & Filter Inversions",
        "Shadow Depths & Hover Rings",
        "Hover Upward Lift Effect",
      ],
      badgeColor: "bg-purple-100 text-purple-700 border-purple-200",
      buttonColor: "bg-purple-600 hover:bg-purple-700",
      tag: "12 Exercises",
    },
    {
      id: 28,
      labNumber: "Lab 28",
      title: "Implementing Layouts in Tailwind",
      description:
        "Full implementation of all 7 responsive layout wireframes and figures from the lab manual.",
      topics: [
        "Dark Sidebar with Main Content",
        "Free CSS 3-Column Layout",
        "Free CSS 2-Column + Full Box",
        "Fixed 1-Column #2 Classic Layout",
        "3-Column over 4-Column Grid",
        "Colored Wireframe Block Layouts",
      ],
      badgeColor: "bg-amber-100 text-amber-700 border-amber-200",
      buttonColor: "bg-amber-600 hover:bg-amber-700",
      tag: "7 Layout Figures",
    },
    {
      id: 29,
      labNumber: "Lab 29",
      title: "Transitions & Animation Classes",
      description:
        "Build smooth UI interactions, hover state animations, sliding sidebars, pulsing indicators, and typing effects.",
      topics: [
        "Hover Color Change & Scale Up",
        "Group-Hover Hidden Text Reveal",
        "Slow Zoom Image Transition",
        "Sliding Off-Canvas Drawer Sidebar",
        "Pulsing Notification Badge & Spinner",
        "Bouncing Icons, Typing & Ripple Effects",
      ],
      badgeColor: "bg-rose-100 text-rose-700 border-rose-200",
      buttonColor: "bg-rose-600 hover:bg-rose-700",
      tag: "10 Exercises",
    },
    {
      id: 30,
      labNumber: "Lab 30",
      title: "Table, SVG, Transforms & Interactivity",
      description:
        "Create bordered striped tables, responsive mobile scroll, SVG color transitions, 3D tilts, and dropdown menus.",
      topics: [
        "Striped & Bordered Data Table",
        "Responsive Scrollable Table",
        "Colorized & Animated Hover SVGs",
        "Scale & 45° Rotation Transforms",
        "Active Button Press Feedback",
        "Interactive Toggle Switch & Hover Menu",
      ],
      badgeColor: "bg-cyan-100 text-cyan-700 border-cyan-200",
      buttonColor: "bg-cyan-600 hover:bg-cyan-700",
      tag: "10 Exercises",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-12">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 text-white rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 -mt-12 -mr-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-xs border border-white/30 px-3 py-1 rounded-full text-xs font-semibold tracking-wide">
            <span>Darshan University • DIET</span>
            <span>•</span>
            <span>Web Designing (2301CS202)</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Tailwind CSS Practicals
          </h1>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
            Welcome to the interactive practical workbook covering <strong>Lab 25 to Lab 30</strong>.
            Click any practical below to view code examples, live responsive layouts, and interactive UI components.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => onSelectLab(25)}
              className="bg-white text-blue-900 font-bold px-5 py-2.5 rounded-xl text-sm shadow hover:bg-blue-50 transition"
            >
              Start with Lab 25 →
            </button>
            <button
              onClick={() => onSelectLab(0)}
              className="bg-white/20 hover:bg-white/30 border border-white/30 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition"
            >
              View All Labs in One Page
            </button>
          </div>
        </div>
      </section>

      {/* Grid of Lab Cards */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Tailwind Practical Modules</h2>
            <p className="text-xs sm:text-sm text-gray-500">
              Select a lab to open its practical exercises and interactive demonstrations.
            </p>
          </div>
          <span className="text-xs font-semibold bg-gray-200 text-gray-700 px-3 py-1 rounded-full self-start sm:self-auto">
            Labs 25 – 30 Available
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {labList.map((lab) => (
            <div
              key={lab.id}
              onClick={() => onSelectLab(lab.id)}
              className="bg-white border border-gray-200 hover:border-blue-400 rounded-2xl p-6 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group cursor-pointer"
            >
              <div className="space-y-4">
                {/* Header Tag & Lab Number */}
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-full border ${lab.badgeColor}`}
                  >
                    {lab.labNumber}
                  </span>
                  <span className="text-[11px] font-medium text-gray-400">{lab.tag}</span>
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {lab.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
                    {lab.description}
                  </p>
                </div>

                {/* Sub-topics list */}
                <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
                  <h4 className="text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">
                    Key Tasks:
                  </h4>
                  <ul className="space-y-1 text-xs text-gray-700">
                    {lab.topics.map((t, idx) => (
                      <li key={idx} className="flex items-center space-x-1.5">
                        <span className="text-blue-500 text-[10px]">✔</span>
                        <span className="truncate">{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-5 mt-4 border-t border-gray-100">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectLab(lab.id);
                  }}
                  className={`w-full text-white text-xs font-bold py-2.5 rounded-xl shadow-xs transition-colors flex items-center justify-center space-x-1.5 ${lab.buttonColor}`}
                >
                  <span>Open {lab.labNumber}</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

