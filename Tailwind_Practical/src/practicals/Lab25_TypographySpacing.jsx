export default function Lab25_TypographySpacing() {
  return (
    <div className="space-y-10 p-6 max-w-5xl mx-auto">
      <div className="border-b pb-4">
        <h1 className="text-3xl font-bold text-gray-800">
          Lab 25: Practicing Typography and Spacing Classes in Tailwind
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Covers titles, cards, pricing, quotes, navigation, headings, newsletter, and side-by-side paragraphs.
        </p>
      </div>

      {/* Task 1: Centered blog title with a subtitle below it (A) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-2">
          1. Centered Blog Title with Subtitle
        </span>
        <div className="text-center py-6">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            The Future of Web Development
          </h1>
          <p className="text-lg text-gray-600 mt-3 max-w-xl mx-auto">
            Exploring modern utility-first CSS frameworks and modern frontend workflows for beginners.
          </p>
        </div>
      </section>

      {/* Task 2: Card with a heading, paragraph, and button spaced properly (A) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          2. Card with Heading, Paragraph, and Button
        </span>
        <div className="max-w-sm mx-auto bg-gray-50 border rounded-xl p-6 shadow-sm space-y-4">
          <h3 className="text-xl font-bold text-gray-800">Learn Tailwind CSS</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Tailwind CSS is a utility-first framework that helps you build modern user interfaces right in your HTML without leaving your editor.
          </p>
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">
            Get Started
          </button>
        </div>
      </section>

      {/* Task 3: Pricing card with a price highlighted using larger text (A) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          3. Pricing Card with Highlighted Price
        </span>
        <div className="max-w-xs mx-auto border-2 border-blue-500 rounded-2xl p-6 text-center bg-white shadow-md">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
            Pro Plan
          </span>
          <div className="my-5">
            <span className="text-5xl font-black text-gray-900">$29</span>
            <span className="text-gray-500 text-sm"> / month</span>
          </div>
          <p className="text-gray-600 text-sm mb-6">
            Everything you need to launch and scale your online business.
          </p>
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg shadow">
            Choose Plan
          </button>
        </div>
      </section>

      {/* Task 4: Quote in italic with comfortable reading line-height (B) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          4. Quote in Italic with Comfortable Line-Height
        </span>
        <blockquote className="border-l-4 border-indigo-500 bg-indigo-50/50 p-4 rounded-r-lg">
          <p className="italic text-gray-800 text-lg leading-relaxed">
            "Simplicity is prerequisite for reliability. First, solve the problem. Then, write the code."
          </p>
          <cite className="block text-sm font-semibold text-gray-600 mt-2 not-italic">
            — Edsger W. Dijkstra
          </cite>
        </blockquote>
      </section>

      {/* Task 5: Simple nav links with equal spacing (B) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          5. Simple Nav Links with Equal Spacing
        </span>
        <nav className="bg-gray-800 text-white px-6 py-4 rounded-lg flex items-center justify-between">
          <span className="font-bold text-lg text-blue-400">MyLogo</span>
          <ul className="flex space-x-6 text-sm font-medium">
            <li>
              <a href="#home" className="hover:text-blue-400 transition-colors">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-blue-400 transition-colors">
                About
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-blue-400 transition-colors">
                Services
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-blue-400 transition-colors">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </section>

      {/* Task 6: Display a user's name, role, and description with proper vertical spacing (B) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          6. User Name, Role, and Description (Vertical Spacing)
        </span>
        <div className="max-w-md mx-auto p-5 bg-white border rounded-xl shadow-sm space-y-2">
          <h4 className="text-xl font-bold text-gray-900">John Doe</h4>
          <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide">
            Senior Frontend Engineer
          </p>
          <p className="text-gray-600 text-sm leading-normal pt-1">
            Passionate about building responsive, accessible, and high-performance web applications using modern React and Tailwind CSS.
          </p>
        </div>
      </section>

      {/* Task 7: Create a page that displays all heading styles (H1–H6) (A) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          7. All Heading Styles (H1 – H6)
        </span>
        <div className="space-y-3 bg-gray-50 p-6 rounded-lg border">
          <h1 className="text-4xl font-extrabold text-gray-900">Heading 1 (text-4xl font-extrabold)</h1>
          <h2 className="text-3xl font-bold text-gray-800">Heading 2 (text-3xl font-bold)</h2>
          <h3 className="text-2xl font-semibold text-gray-800">Heading 3 (text-2xl font-semibold)</h3>
          <h4 className="text-xl font-medium text-gray-700">Heading 4 (text-xl font-medium)</h4>
          <h5 className="text-lg font-medium text-gray-700">Heading 5 (text-lg font-medium)</h5>
          <h6 className="text-base font-normal text-gray-500">Heading 6 (text-base font-normal)</h6>
        </div>
      </section>

      {/* Task 8: Newsletter signup box with proper spacing (B) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          8. Newsletter Signup Box
        </span>
        <div className="max-w-lg mx-auto bg-slate-900 text-white p-6 rounded-2xl shadow-md text-center space-y-4">
          <h3 className="text-2xl font-bold">Subscribe to our newsletter</h3>
          <p className="text-slate-400 text-sm">
            Get weekly updates on web design tips and Tailwind techniques.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row gap-3 pt-2"
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* Task 9: Two long text paragraphs side by side with readable spacing (B) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          9. Two Paragraphs Side by Side
        </span>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-gray-700 text-sm leading-relaxed">
          <p className="bg-gray-50 p-4 rounded-lg border">
            Web development is an ever-evolving field that demands adaptability, creativity, and a solid understanding of both foundational markup and dynamic programming. Understanding semantic HTML ensures content is accessible to all users and readable by search engine crawlers, forming the backbone of the web.
          </p>
          <p className="bg-gray-50 p-4 rounded-lg border">
            Utility-first CSS frameworks like Tailwind provide low-level styling tokens that let designers implement layouts quickly without having to invent arbitrary CSS class names. This speeds up development velocity while maintaining a cohesive visual language and consistent spacing scale across projects.
          </p>
        </div>
      </section>

      {/* Task 10: Product title, short description, features list with proper spacing (C) */}
      <section className="bg-white p-6 rounded-lg shadow-sm border">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 block mb-3">
          10. Product Title, Description, and Features List
        </span>
        <div className="max-w-md mx-auto bg-white border rounded-xl p-6 shadow-sm space-y-4">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">Smart Wireless Headphones</h3>
            <p className="text-gray-600 text-sm mt-1">
              Engineered for crystal-clear acoustics and all-day listening comfort.
            </p>
          </div>
          <div className="border-t pt-3">
            <h4 className="text-sm font-semibold text-gray-800 mb-2 uppercase tracking-wide">
              Key Features:
            </h4>
            <ul className="list-disc list-inside space-y-1.5 text-sm text-gray-700">
              <li>Active Noise Cancellation (ANC)</li>
              <li>Up to 40 hours of battery life</li>
              <li>Seamless Bluetooth 5.3 multi-device pairing</li>
              <li>Ultra-soft memory foam earcups</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
