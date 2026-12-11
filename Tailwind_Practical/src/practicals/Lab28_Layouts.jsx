import { useState } from "react";

export default function Lab28_Layouts() {
  const [selectedLayout, setSelectedLayout] = useState(1);

  const layouts = [
    { id: 1, title: "1. Dark Sidebar + Main Content (Part A)" },
    { id: 2, title: "2. Free CSS Layout: 3 Columns (Part A)" },
    { id: 3, title: "3. Free CSS Layout: 2 Columns + Wide Box (Part B)" },
    { id: 4, title: "4. Classic Fixed 2-Column with Header (Part C)" },
    { id: 5, title: "5. 3-Column over 4-Column Layout (Part C)" },
    { id: 6, title: "6. Colored Blocks: Header, Sidebar, Main, Extra, Footer (Part A)" },
    { id: 7, title: "7. Wireframe: .header, .main, .sidebar, .twin, .footer (Part B)" },
  ];

  return (
    <div className="space-y-8 p-6 max-w-5xl mx-auto">
      <div className="border-b pb-4">
        <h1 className="text-3xl font-bold text-gray-800">
          Lab 28: Implementing Layouts in Tailwind
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Complete implementation of all 7 responsive layouts specified in the lab manual figures.
        </p>

        {/* Layout switcher buttons */}
        <div className="flex flex-wrap gap-2 mt-4">
          {layouts.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedLayout(item.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                selectedLayout === item.id
                  ? "bg-blue-600 text-white shadow"
                  : "bg-gray-100 hover:bg-gray-200 text-gray-700"
              }`}
            >
              Layout {item.id}
            </button>
          ))}
        </div>
      </div>

      {/* LAYOUT 1: Dark Sidebar + Main Content */}
      {selectedLayout === 1 && (
        <div className="bg-white p-6 rounded-lg shadow-sm border space-y-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block">
            Layout 1: Dark Sidebar with Main Content Area (Lab Manual Page 23)
          </span>
          <div className="flex flex-col md:flex-row border rounded-xl overflow-hidden min-h-[320px] shadow-sm">
            <aside className="w-full md:w-60 bg-neutral-900 text-white p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-bold tracking-wide border-b border-neutral-700 pb-3 mb-6">
                  Sidebar
                </h2>
                <nav className="space-y-3 text-sm">
                  <a href="#dashboard" className="block text-gray-300 hover:text-white font-medium">
                    Dashboard
                  </a>
                  <a href="#settings" className="block text-gray-300 hover:text-white font-medium">
                    Settings
                  </a>
                  <a href="#logout" className="block text-gray-300 hover:text-white font-medium">
                    Logout
                  </a>
                </nav>
              </div>
              <div className="text-xs text-neutral-500 pt-6">© 2026 Admin Panel</div>
            </aside>
            <main className="flex-1 bg-white p-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Main Content</h1>
              <p className="text-gray-600 text-base leading-relaxed">
                This is your main layout area. Use Tailwind's flexbox utilities to construct responsive two-column layouts effortlessly.
              </p>
            </main>
          </div>
        </div>
      )}

      {/* LAYOUT 2: Free CSS Layouts (3 Columns) */}
      {selectedLayout === 2 && (
        <div className="bg-white p-6 rounded-lg shadow-sm border space-y-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block">
            Layout 2: Free CSS Layout - 3 Columns (Lab Manual Page 24, Part A)
          </span>
          <div className="border rounded-xl overflow-hidden p-6 bg-amber-50/20 font-serif">
            <header className="border-b-2 border-gray-400 pb-3 mb-6">
              <h1 className="text-3xl font-bold text-gray-800">Free CSS Layouts</h1>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Left Column: Navigation */}
              <div className="md:col-span-3">
                <h4 className="font-bold text-gray-800 border-b border-gray-300 pb-1 mb-2">
                  Navigation Here
                </h4>
                <ul className="text-sm space-y-1 text-blue-700 underline">
                  <li><a href="#templates">Free CSS Templates</a></li>
                  <li><a href="#layouts">Free CSS Layouts</a></li>
                </ul>
              </div>

              {/* Middle Column: Content */}
              <div className="md:col-span-6 space-y-3 text-xs leading-relaxed text-gray-700">
                <h4 className="font-bold text-gray-800 border-b border-gray-300 pb-1">
                  Content here.
                </h4>
                <p>
                  Sapibulumnibh phasellus nulla egestibulum enim pretium elit tincidunt estiquam ultrisque donectetur. Sedcondimentumsan odio hendrerit proin vitae dignis nibh ac justo id congue.
                </p>
                <p>
                  Montegeraliquam sed pede in cursus praesenec vestas rhoncus wisi at wisi. Condissoloborttis enim et ipsum mauriste id felt adipiscipit ac auctortortitor sempor.
                </p>
                <p>
                  Wisiet sus adipit phasellentum elit condissim consecteturpicing sapien vivamus et congue. Utvel tris quismod cursus liberos elit nisse curabitur tur parturpis tellenterdum.
                </p>
              </div>

              {/* Right Column: More stuff */}
              <div className="md:col-span-3 bg-stone-200 p-4 rounded text-xs leading-relaxed text-gray-700">
                <h4 className="font-bold text-gray-900 border-b border-stone-400 pb-1 mb-2">
                  More stuff here.
                </h4>
                <p>
                  sit malesuada lacus pellus parturpicing. Pellenterdumat maecenatoque cras a magna nibh et quis diam ames et. Laoremvolutpat ac dolor eget eget temper lacus vestibus velit lacus venean.
                </p>
              </div>
            </div>

            <footer className="mt-8 bg-stone-300 p-2 text-center text-xs text-gray-700 font-sans rounded">
              Footer
            </footer>
          </div>
        </div>
      )}

      {/* LAYOUT 3: Free CSS Layouts (2 Columns + Full Width Box) */}
      {selectedLayout === 3 && (
        <div className="bg-white p-6 rounded-lg shadow-sm border space-y-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block">
            Layout 3: Free CSS Layout - 2 Columns + Full Width Bottom Box (Lab Manual Page 24, Part B)
          </span>
          <div className="border rounded-xl overflow-hidden p-6 bg-white font-serif">
            <header className="border-b-2 border-gray-400 pb-3 mb-6">
              <h1 className="text-3xl font-bold text-gray-800">Free CSS Layouts</h1>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-6">
              {/* Content left */}
              <div className="md:col-span-8 space-y-3 text-xs leading-relaxed text-gray-700">
                <h4 className="font-bold text-gray-800 border-b border-gray-300 pb-1">
                  Content here.
                </h4>
                <p>
                  Sapibulumnibh phasellus nulla egestibulum enim pretium elit tincidunt estiquam ultrisque donectetur. Sedcondimentumsan odio hendrerit proin vitae dignis nibh ac justo id congue.
                </p>
                <p>
                  Montegeraliquam sed pede in cursus praesenec vestas rhoncus wisi at wisi. Condissoloborttis enim et ipsum mauriste id felt adipiscipit ac auctortortitor sempor.
                </p>
              </div>

              {/* Navigation right */}
              <div className="md:col-span-4">
                <h4 className="font-bold text-gray-800 border-b border-gray-300 pb-1 mb-2">
                  Navigation Here
                </h4>
                <ul className="text-sm space-y-1 text-blue-700 underline">
                  <li><a href="#templates">Free CSS Templates</a></li>
                  <li><a href="#layouts">Free CSS Layouts</a></li>
                </ul>
              </div>
            </div>

            {/* More stuff here across full width */}
            <div className="bg-stone-200 p-4 rounded text-xs leading-relaxed text-gray-700 mb-6">
              <h4 className="font-bold text-gray-900 border-b border-stone-400 pb-1 mb-2">
                More stuff here.
              </h4>
              <p>
                sit malesuada lacus pellus parturpicing. Pellenterdumat maecenatoque cras a magna nibh et quis diam ames et. Laoremvolutpat ac dolor eget eget temper lacus vestibus velit lacus venean.
              </p>
            </div>

            <footer className="bg-stone-300 p-2 text-center text-xs text-gray-700 font-sans rounded">
              Footer
            </footer>
          </div>
        </div>
      )}

      {/* LAYOUT 4: Classic Fixed 2-Column with Header */}
      {selectedLayout === 4 && (
        <div className="bg-white p-6 rounded-lg shadow-sm border space-y-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block">
            Layout 4: Fixed 1-Column #2 Layout with Left Sidebar (Lab Manual Page 25, Part C)
          </span>
          <div className="border max-w-2xl mx-auto bg-white shadow-sm font-serif">
            {/* Header */}
            <div className="bg-neutral-900 text-white p-6">
              <h2 className="text-2xl font-bold tracking-wider">site title</h2>
              <span className="text-xs text-neutral-400">fixed 1-column #2 layout (basic)</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x border-b">
              {/* leftColumn */}
              <div className="p-4 bg-gray-50 text-xs space-y-3">
                <h5 className="font-sans font-bold text-gray-800">leftColumn</h5>
                <ul className="space-y-1 text-rose-700 underline">
                  <li><a href="#">Link Item</a></li>
                  <li><a href="#">Link Item</a></li>
                  <li><a href="#">Link Item</a></li>
                </ul>
                <p className="text-gray-600 italic text-[11px]">
                  Augur et fulgente decorus arcu Phoebus acceptusque novem Camenis, qui salutari levat arte fessos corporis artus.
                </p>
              </div>

              {/* centerColumn */}
              <div className="p-4 md:col-span-2 text-xs space-y-3 leading-relaxed">
                <h5 className="font-sans font-bold text-gray-800">centerColumn</h5>
                <p className="text-gray-700">
                  Augur et fulgente decorus arcu Phoebus acceptusque novem Camenis, qui salutari levat arte fessos corporis artus, si Palatinas videt aequos aras remque Romanam Latiumque felix alterum in lustrum meliusque semper prorogat aevom.
                </p>
                <h3 className="font-sans text-base font-bold text-gray-800 border-b pb-1">
                  Header 2
                </h3>
                <a href="#" className="text-rose-700 underline block">Link Item</a>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  <li>List Item</li>
                  <li>List Item</li>
                  <li>List Item</li>
                </ul>
                <blockquote className="bg-gray-100 p-3 rounded border-l-2 border-gray-400 italic">
                  <span className="font-bold not-italic block text-[10px] text-gray-500">blockquote</span>
                  Augur et fulgente decorus arcu Phoebus acceptusque novem Camenis, qui salutari levat arte fessos corporis artus.
                </blockquote>
              </div>
            </div>

            {/* Footer */}
            <div className="p-2 text-center text-[10px] text-rose-700 space-x-2 font-sans bg-gray-50">
              <a href="#">XHTML</a> | <a href="#">CSS</a> | <a href="#">WCAG</a> | <a href="#">The CSS Tinderbox</a>
            </div>
          </div>
        </div>
      )}

      {/* LAYOUT 5: 3-Column over 4-Column Layout */}
      {selectedLayout === 5 && (
        <div className="bg-white p-6 rounded-lg shadow-sm border space-y-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block">
            Layout 5: Fixed 3-Column over 4-Column Layout (Lab Manual Page 26, Part C)
          </span>
          <div className="border max-w-3xl mx-auto p-4 bg-white shadow-sm font-serif">
            {/* Top link bar */}
            <div className="text-right text-[10px] text-rose-700 space-x-2 font-sans mb-2">
              <a href="#">LINKS »</a> <a href="#">SITE MAP »</a> <a href="#">CONTACT »</a>
            </div>

            {/* Header banner */}
            <div className="bg-stone-300 p-6 rounded">
              <div className="flex justify-between items-center text-xs font-sans text-rose-700 border-b border-stone-400 pb-2 mb-3">
                <div className="space-x-3">
                  <a href="#">Home</a>
                  <a href="#">About</a>
                  <a href="#">Gallery</a>
                  <a href="#">Contact</a>
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-800">site title</h2>
              <span className="text-xs text-gray-600 font-sans">fixed 3-column over 4-column layout</span>
            </div>

            <div className="my-4 text-xs leading-relaxed text-gray-700">
              <h5 className="font-bold font-sans">centerColumn</h5>
              <span className="text-[11px] text-gray-500 font-sans block mb-1">sub heading</span>
              <p>
                Augur et fulgente decorus arcu Phoebus acceptusque novem Camenis, qui salutari levat arte fessos corporis artus, si Palatinas videt aequos aras remque Romanam.
              </p>
            </div>

            {/* 3 Columns Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 my-4">
              {["cell_1", "cell_2", "cell_3"].map((title, i) => (
                <div key={i} className="bg-stone-200 p-3 rounded text-xs leading-tight">
                  <h6 className="font-bold font-sans text-gray-800 border-b border-stone-400 pb-1 mb-2">
                    {title}
                  </h6>
                  <p className="text-[11px] text-gray-700 mb-2">
                    Quindecim Diana preces virorum curat et votis puerorum amicas adplicat auris.
                  </p>
                  <a href="#" className="text-rose-700 underline text-[10px]">Link</a>
                </div>
              ))}
            </div>

            {/* 4 Columns Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 my-4">
              {["box_1", "box_2", "box_3", "box_4"].map((title, i) => (
                <div key={i} className="bg-stone-100 border p-2 rounded text-[11px]">
                  <h6 className="font-bold font-sans text-gray-800 border-b pb-1 mb-1">{title}</h6>
                  <p className="text-gray-600 mb-2">Quindecim Diana preces virorum curat.</p>
                  <a href="#" className="text-rose-700 underline text-[10px]">Link</a>
                </div>
              ))}
            </div>

            <footer className="text-center text-[10px] text-gray-500 border-t pt-2 font-sans">
              Copyright © 2005-2008 <span className="text-rose-700 underline">Company Name</span> | <span className="text-rose-700 underline">The CSS Tinderbox</span>
            </footer>
          </div>
        </div>
      )}

      {/* LAYOUT 6: Colored Blocks (Header, Sidebar, Main, Extra, Footer) */}
      {selectedLayout === 6 && (
        <div className="bg-white p-6 rounded-lg shadow-sm border space-y-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block">
            Layout 6: Colored Block Layout (Lab Manual Page 26, Part A)
          </span>
          <div className="border rounded-xl p-4 bg-gray-50 space-y-3 font-sans max-w-3xl mx-auto">
            {/* Header: Cyan */}
            <div className="bg-sky-400 text-white font-bold p-3 text-center rounded shadow-sm">
              Header
            </div>

            <div className="flex flex-col md:flex-row gap-3">
              {/* Sidebar: Green (Tall left) */}
              <div className="md:w-1/3 bg-lime-600 text-white font-bold p-8 flex items-center justify-center rounded min-h-[220px] shadow-sm">
                Sidebar
              </div>

              {/* Main Content & Extra Content (Right stack) */}
              <div className="md:w-2/3 flex flex-col gap-3">
                <div className="bg-amber-300 text-gray-800 font-bold p-6 flex items-center justify-center rounded flex-1 shadow-sm">
                  Main Content
                </div>
                <div className="bg-purple-300 text-gray-800 font-bold p-6 flex items-center justify-center rounded flex-1 shadow-sm">
                  Extra Content
                </div>
              </div>
            </div>

            {/* Footer: Orange */}
            <div className="bg-orange-500 text-white font-bold p-3 text-center rounded shadow-sm">
              Footer
            </div>
          </div>
        </div>
      )}

      {/* LAYOUT 7: Wireframe (.header, .main-content, .sidebar, .twin, .footer) */}
      {selectedLayout === 7 && (
        <div className="bg-white p-6 rounded-lg shadow-sm border space-y-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block">
            Layout 7: Modern Wireframe Grid Layout (Lab Manual Page 27, Part B)
          </span>
          <div className="border rounded-2xl p-6 bg-slate-50 space-y-4 max-w-2xl mx-auto font-mono">
            {/* .header */}
            <div className="bg-sky-400 text-white font-bold p-4 rounded-xl text-center shadow-sm">
              .header
            </div>

            {/* Row 1: .main-content & .sidebar */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2 bg-lime-500 text-white font-bold p-12 rounded-xl flex items-center justify-center shadow-sm min-h-[140px]">
                .main-content
              </div>
              <div className="bg-purple-400 text-white font-bold p-12 rounded-xl flex items-center justify-center shadow-sm min-h-[140px]">
                .sidebar
              </div>
            </div>

            {/* Row 2: .twin & .twin */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-amber-500 text-white font-bold p-10 rounded-xl flex items-center justify-center shadow-sm">
                .twin
              </div>
              <div className="bg-amber-500 text-white font-bold p-10 rounded-xl flex items-center justify-center shadow-sm">
                .twin
              </div>
            </div>

            {/* .footer */}
            <div className="bg-blue-600 text-white font-bold p-4 rounded-xl text-center shadow-sm">
              .footer
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
