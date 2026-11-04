import { useState } from "react";
// import HomePage from "./HomePage.jsx";
// import Lab25_TypographySpacing from "./practicals/Lab25_TypographySpacing.jsx";
// import Lab26_Sizing from "./practicals/Lab26_Sizing.jsx";
// import Lab27_EffectsFilters from "./practicals/Lab27_EffectsFilters.jsx";
// import Lab28_Layouts from "./practicals/Lab28_Layouts.jsx";
// import Lab29_Animations from "./practicals/Lab29_Animations.jsx";
// import Lab30_Interactivity from "./practicals/Lab30_Interactivity.jsx";

const TABS = [
  { id: "home", label: "Home", subtitle: "Overview" },
  { id: 25, label: "Lab 25", subtitle: "Typography & Spacing" },
  { id: 26, label: "Lab 26", subtitle: "Sizing Classes" },
  { id: 27, label: "Lab 27", subtitle: "Effects & Filters" },
  { id: 28, label: "Lab 28", subtitle: "Layouts (7 Types)" },
  { id: 29, label: "Lab 29", subtitle: "Transitions & Animations" },
  { id: 30, label: "Lab 30", subtitle: "Table, SVG & Interactivity" },
];
  
export default function App() {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col justify-between">
      {/* Top Navigation Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div
            onClick={() => setActiveTab("home")}
            className="flex items-center space-x-2 cursor-pointer"
          >
            <span className="bg-blue-600 text-white font-extrabold text-xs px-2.5 py-1 rounded">
              DIET
            </span>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight hover:text-blue-600 transition-colors">
                Tailwind CSS Practicals
              </h1>
              <p className="text-[11px] text-slate-500">
                2301CS202 – Web Designing (Labs 25 – 30)
              </p>
            </div>
          </div>

          {/* Navigation Pills */}
          <nav className="flex items-center overflow-x-auto pb-1 md:pb-0 gap-1.5 scrollbar-thin">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? "bg-blue-600 text-white shadow-xs"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-600"
                }`}
              >
                {tab.label}
              </button>
            ))}
            <button
              onClick={() => setActiveTab(0)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                activeTab === 0
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-600"
              }`}
            >
              View All
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      {/* <main className="flex-1 py-6">
        {activeTab !== "home" && (
          <div className="max-w-5xl mx-auto px-6 mb-4 flex items-center justify-between">
            <button
              onClick={() => setActiveTab("home")}
              className="inline-flex items-center text-xs font-semibold text-blue-600 hover:text-blue-800 bg-white px-3 py-1.5 rounded-lg border border-gray-200 shadow-xs hover:shadow transition"
            >
              ← Back to Home
            </button>
            <span className="text-xs text-gray-500 font-medium">
              Currently Viewing:{" "}
              <strong className="text-gray-800">
                {activeTab === 0 ? "All Practicals" : `Lab ${activeTab}`}
              </strong>
            </span>
          </div>
        )}

        {activeTab === "home" && <HomePage onSelectLab={(labId) => setActiveTab(labId)} />}
        {activeTab === 25 && <Lab25_TypographySpacing />}
        {activeTab === 26 && <Lab26_Sizing />}
        {activeTab === 27 && <Lab27_EffectsFilters />}
        {activeTab === 28 && <Lab28_Layouts />}
        {activeTab === 29 && <Lab29_Animations />}
        {activeTab === 30 && <Lab30_Interactivity />}

        {activeTab === 0 && (
          <div className="space-y-16">
            <Lab25_TypographySpacing />
            <Lab26_Sizing />
            <Lab27_EffectsFilters />
            <Lab28_Layouts />
            <Lab29_Animations />
            <Lab30_Interactivity />
          </div>
        )}
      </main> */}

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-500">
        <p>Darshan Institute of Engineering & Technology (DIET) • Web Designing Lab Practicals</p>
        <p className="mt-1 text-slate-400">Tailwind CSS v4 & React 19</p>
      </footer>
    </div>
  );
}
