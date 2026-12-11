import { useState, useEffect } from "react";

export default function Lab29_Animations() {
  // Task 4: Sidebar toggle state
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Task 8: Typing effect state
  const fullText = "Tailwind CSS makes web development faster and fun!";
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      setDisplayText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) {
        index = 0;
      }
    }, 120);
    return () => clearInterval(timer);
  }, []);

  // Task 9: Page load fade in state
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const timeout = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timeout);
  }, []);

  // Task 10: Ripple effect state
  const [ripples, setRipples] = useState([]);
  const handleRippleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const newRipple = { id: Date.now(), x, y };
    setRipples((prev) => [...prev, newRipple]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 600);
  };

  return (
    <div className="space-y-10 p-6 max-w-5xl mx-auto">
      <div className="border-b pb-4">
        <h1 className="text-3xl font-bold text-gray-800">
          Lab 29: Practicing Transitions and Animation Classes in Tailwind
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Covers hover transitions, fade-ins, zoom effects, slide-over sidebar, pulsing badge, CSS spinner, bouncing icon, typing simulation, and ripple click.
        </p>
      </div>

      {/* Task 1: Button that changes color and slightly scales up on hover (A) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          1. Button that Changes Color & Scales Up on Hover
        </span>
        <div className="flex justify-center">
          <button className="bg-blue-600 hover:bg-emerald-600 text-white font-medium px-6 py-3 rounded-xl shadow-md transition-all duration-300 hover:scale-105 active:scale-95">
            Hover & Click Me
          </button>
        </div>
        <p className="text-xs text-gray-500 text-center mt-3">
          Class: <code className="bg-gray-100 px-1 py-0.5 rounded">transition-all duration-300 bg-blue-600 hover:bg-emerald-600 hover:scale-105</code>
        </p>
      </section>

      {/* Task 2: Make a hidden text fade in when card is hovered (A) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          2. Card with Hidden Text Fading In on Hover
        </span>
        <div className="max-w-sm mx-auto group p-6 bg-gradient-to-br from-indigo-50 to-blue-50 border rounded-2xl cursor-pointer shadow-sm hover:shadow-md transition">
          <h4 className="text-lg font-bold text-gray-800">Card Header (Hover to reveal)</h4>
          <p className="text-sm text-gray-500 mt-1">Move your cursor over this card.</p>
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-4 p-3 bg-white rounded-lg border border-blue-200 text-xs text-blue-800 font-medium">
            ✨ Revealed secret content: Smooth fade-in using <code className="bg-blue-50 px-1 rounded">opacity-0 group-hover:opacity-100</code>!
          </div>
        </div>
      </section>

      {/* Task 3: Image that zooms in slowly on hover (A) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          3. Image that Zooms in Slowly on Hover (Slow Zoom Effect)
        </span>
        <div className="max-w-md mx-auto overflow-hidden rounded-2xl border shadow-sm">
          <div className="h-48 bg-gradient-to-r from-teal-500 to-cyan-600 flex items-center justify-center text-white text-lg font-bold transition-transform duration-700 ease-out hover:scale-110 cursor-pointer">
            Hover to slowly zoom in
          </div>
        </div>
        <p className="text-xs text-gray-500 text-center mt-2">
          Class: <code className="bg-gray-100 px-1 py-0.5 rounded">transition-transform duration-700 ease-out hover:scale-110</code>
        </p>
      </section>

      {/* Task 4: Build a sidebar that slides in/out using a button toggle (B) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          4. Slide In / Out Sidebar (Off-Canvas Menu)
        </span>
        <div className="text-center py-4">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="bg-slate-800 hover:bg-slate-900 text-white font-medium px-4 py-2 rounded-lg text-sm transition shadow"
          >
            ☰ Open Sliding Sidebar
          </button>
        </div>

        {/* Sidebar Overlay and Sliding Panel */}
        <div
          className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-xs transition-opacity duration-300 ${
            isSidebarOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
          onClick={() => setIsSidebarOpen(false)}
        />
        <aside
          className={`fixed top-0 left-0 bottom-0 z-50 w-72 bg-white shadow-2xl p-6 flex flex-col justify-between transform transition-transform duration-300 ease-in-out ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div>
            <div className="flex items-center justify-between border-b pb-3 mb-6">
              <h3 className="text-lg font-bold text-gray-800">Sliding Drawer</h3>
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="text-gray-400 hover:text-gray-700 text-xl font-bold p-1"
              >
                ✕
              </button>
            </div>
            <nav className="space-y-3 text-sm">
              <a href="#home" className="block p-2 rounded hover:bg-blue-50 text-blue-600 font-medium">Home</a>
              <a href="#profile" className="block p-2 rounded hover:bg-gray-50 text-gray-700">Profile</a>
              <a href="#settings" className="block p-2 rounded hover:bg-gray-50 text-gray-700">Settings</a>
              <a href="#help" className="block p-2 rounded hover:bg-gray-50 text-gray-700">Help Center</a>
            </nav>
          </div>
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="w-full bg-red-50 text-red-600 hover:bg-red-100 py-2 rounded-lg text-xs font-semibold"
          >
            Close Menu
          </button>
        </aside>
      </section>

      {/* Task 5: Create a notification badge with a pulsing glow (B) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          5. Notification Badge with Pulsing Glow
        </span>
        <div className="flex justify-center items-center">
          <div className="relative inline-flex items-center">
            <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-3 rounded-full border shadow-sm">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
            {/* Ping glow behind badge */}
            <span className="absolute top-0 right-0 -mt-1 -mr-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 text-[10px] text-white font-bold items-center justify-center">
                3
              </span>
            </span>
          </div>
        </div>
      </section>

      {/* Task 6: Build a CSS-only spinner using Tailwind (C) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          6. CSS-Only Spinner Using Tailwind
        </span>
        <div className="flex flex-col items-center justify-center space-y-3">
          <div className="w-12 h-12 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin" />
          <span className="text-xs text-gray-500 font-medium">
            Class: <code className="bg-gray-100 px-1 py-0.5 rounded">animate-spin border-t-blue-600 rounded-full</code>
          </span>
        </div>
      </section>

      {/* Task 7: Put a download arrow icon that bounces repeatedly (C) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          7. Download Arrow Icon with Repeated Bounce
        </span>
        <div className="flex justify-center">
          <button className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-5 py-2.5 rounded-xl shadow transition">
            <svg
              className="w-5 h-5 animate-bounce"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
            <span>Download Report</span>
          </button>
        </div>
      </section>

      {/* Task 8: Simulate a typing effect with blinking cursor (C) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          8. Simulated Typing Effect with Blinking Cursor
        </span>
        <div className="bg-slate-900 text-emerald-400 p-5 rounded-xl font-mono text-sm max-w-xl mx-auto shadow-inner">
          <span className="text-slate-500">$ </span>
          <span>{displayText}</span>
          <span className="inline-block w-2.5 h-4 bg-emerald-400 align-middle ml-1 animate-pulse" />
        </div>
      </section>

      {/* Task 9: Create a section that fades in when page loads (B) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          9. Section that Fades in When Page Loads
        </span>
        <div
          className={`transition-all duration-1000 p-6 rounded-xl border bg-gradient-to-r from-blue-50 to-indigo-50 text-center ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <h4 className="text-xl font-bold text-indigo-900">Welcome to Tailwind Lab</h4>
          <p className="text-sm text-indigo-700 mt-1">
            This card smoothly faded into view on mount using <code className="bg-white px-1 rounded">transition-all duration-1000 opacity-100</code>.
          </p>
        </div>
      </section>

      {/* Task 10: Create a button with a ripple animation when clicked (C) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          10. Button with Ripple Animation on Click
        </span>
        <div className="flex justify-center">
          <button
            onClick={handleRippleClick}
            className="relative overflow-hidden bg-purple-600 hover:bg-purple-700 text-white font-semibold px-8 py-3 rounded-xl shadow-md transition"
          >
            Click for Ripple Effect
            {ripples.map((ripple) => (
              <span
                key={ripple.id}
                className="absolute bg-white/40 rounded-full pointer-events-none animate-ping"
                style={{
                  top: ripple.y - 20,
                  left: ripple.x - 20,
                  width: 40,
                  height: 40,
                }}
              />
            ))}
          </button>
        </div>
      </section>
    </div>
  );
}
