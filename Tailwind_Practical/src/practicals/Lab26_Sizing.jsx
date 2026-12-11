export default function Lab26() {
  return (
    <div className="space-y-10 p-6 max-w-5xl mx-auto">
      <div className="border-b pb-4">
        <h1 className="text-3xl font-bold text-gray-800">
          Lab 26 - Tailwind Sizing
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Covers fixed, responsive, full-screen, minimum and maximum sizing in Tailwind.
        </p>
      </div>

      {/* 1. Image Gallery */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          1. Image Gallery
        </span>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <img
            src="https://picsum.photos/id/1015/600/400"
            className="w-full h-48 object-cover rounded-lg border"
          />

          <img
            src="https://picsum.photos/id/1016/600/400"
            className="w-full h-48 object-cover rounded-lg border"
          />

          <img
            src="https://picsum.photos/id/1018/600/400"
            className="w-full h-48 object-cover rounded-lg border"
          />
        </div>
      </section>

      {/* 2. Product Card */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          2. Product Card
        </span>

        <div className="w-72 h-96 p-4 bg-white border rounded-xl shadow-sm mx-auto">
          <img
            src="https://picsum.photos/id/250/400/250"
            className="w-full h-40 object-cover rounded-lg"
          />

          <h2 className="text-xl font-bold mt-3 text-gray-800">Smart Watch</h2>
          <p className="mt-2 text-sm text-gray-600">Modern Smart Watch</p>
          <p className="text-green-600 text-xl font-bold mt-3">₹2499</p>

          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium p-2 mt-4 rounded-lg transition-colors">
            Buy Now
          </button>
        </div>
      </section>

      {/* 3. Sidebar Layout */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          3. Sidebar Layout
        </span>

        <div className="flex flex-col md:flex-row border rounded-xl overflow-hidden shadow-sm">
          <div className="w-full md:w-64 bg-gray-900 text-white p-5">
            <h2 className="text-2xl font-bold">Dashboard</h2>
            <p className="mt-3 text-sm text-gray-300">Home</p>
            <p className="text-sm text-gray-300">Profile</p>
            <p className="text-sm text-gray-300">Settings</p>
          </div>

          <div className="flex-1 bg-gray-100 p-6">
            <h2 className="text-2xl font-bold text-gray-800">Welcome</h2>
            <p className="text-gray-600 mt-2">Main Content Area</p>
          </div>
        </div>
      </section>

      {/* 4. Square Boxes */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          4. Square Boxes
        </span>

        <div className="flex items-end justify-center gap-4 flex-wrap">
          <div className="size-24 bg-red-500 text-white rounded-lg flex items-center justify-center">Box 1</div>
          <div className="size-36 bg-blue-500 text-white rounded-lg flex items-center justify-center">Box 2</div>
          <div className="size-48 bg-green-500 text-white rounded-lg flex items-center justify-center">Box 3</div>
        </div>
      </section>

      {/* 5. Full Screen Banner */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          5. Full Screen Banner
        </span>

        <div className="h-screen bg-blue-600 flex items-center justify-center text-white rounded-2xl">
          <div className="text-center">
            <h1 className="text-4xl font-bold">Welcome to My Website</h1>
            <p className="mt-4">Learn Tailwind CSS</p>
            <button className="bg-white text-blue-600 px-5 py-3 mt-4 rounded-lg font-medium shadow">
              Get Started
            </button>
          </div>
        </div>
      </section>

      {/* 6. Min Width and Max Width */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          6. Min and Max Width
        </span>

        <div className="w-full min-w-0 max-w-2xl p-5 bg-gray-50 border rounded-xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800">About Tailwind</h2>
          <p className="mt-3 text-gray-600">Tailwind CSS is a utility-first CSS framework.</p>
        </div>
      </section>

      {/* 7. Responsive Cards */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          7. Responsive Cards
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-5 bg-blue-100 border border-blue-200 rounded-lg text-blue-900 text-center font-medium">Student</div>
          <div className="p-5 bg-green-100 border border-green-200 rounded-lg text-green-900 text-center font-medium">Teacher</div>
          <div className="p-5 bg-yellow-100 border border-yellow-200 rounded-lg text-yellow-900 text-center font-medium">Project</div>
          <div className="p-5 bg-red-100 border border-red-200 rounded-lg text-red-900 text-center font-medium">Course</div>
        </div>
      </section>

      {/* 8. Scrollable List */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          8. Scrollable List
        </span>

        <div className="h-48 w-64 overflow-y-auto border rounded-lg p-3 mx-auto bg-gray-50 divide-y divide-gray-200 text-sm text-gray-700">
          <p className="py-1.5">1. Bhavik</p>
          <p className="py-1.5">2. Rahul</p>
          <p className="py-1.5">3. Amit</p>
          <p className="py-1.5">4. Jay</p>
          <p className="py-1.5">5. Karan</p>
          <p className="py-1.5">6. Raj</p>
          <p className="py-1.5">7. Meet</p>
          <p className="py-1.5">8. Harsh</p>
          <p className="py-1.5">9. Dhruv</p>
          <p className="py-1.5">10. Yash</p>
        </div>
      </section>

      {/* 9. Profile Image */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          9. Profile Image
        </span>

        <div className="w-72 p-5 bg-white border rounded-xl shadow-sm text-center mx-auto">
          <img
            src="https://i.pravatar.cc/300"
            className="size-32 rounded-full mx-auto border-4 border-blue-100"
          />

          <h2 className="text-2xl font-bold mt-3 text-gray-800">John Doe</h2>
          <p className="text-sm text-gray-600 mt-1">Full Stack Developer</p>
        </div>
      </section>

      {/* 10. Video Container */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          10. Responsive Video
        </span>

        <div className="w-full max-w-3xl aspect-video mx-auto overflow-hidden rounded-xl border shadow-sm">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/ysz5S6PUM-U"
            title="YouTube Video"
            allowFullScreen
          ></iframe>
        </div>
      </section>
    </div>
  );
}
