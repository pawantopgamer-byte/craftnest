
const materials = [
  "Colored craft paper",
  "Pencil and eraser",
  "Paper scissors",
  "Paper glue",
  "Ruler",
  "Decorative markers (optional)",
];

const steps = [
  {
    title: "Choose Your Paper",
    description:
      "Choose two or three colorful craft paper sheets. Select colors that look good together.",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1000&q=85",
  },
  {
    title: "Draw the Butterfly",
    description:
      "Draw a simple butterfly outline on the paper. You can draw two large upper wings and two smaller lower wings.",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1000&q=85",
  },
  {
    title: "Cut the Shape",
    description:
      "Carefully cut along the outline. Ask an adult for help if you need assistance with scissors.",
    image:
      "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=1000&q=85",
  },
  {
    title: "Decorate the Wings",
    description:
      "Use markers and small paper shapes to add patterns to the butterfly wings.",
    image:
      "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=1000&q=85",
  },
  {
    title: "Complete Your Butterfly",
    description:
      "Fold the butterfly gently along its center and display it on a suitable card or wall-safe surface.",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1000&q=85",
  },
];

const costs = [
  { name: "Colored craft paper", cost: "₹10–30" },
  { name: "Paper glue", cost: "₹10–20" },
  { name: "Decorative markers", cost: "₹0–30" },
  { name: "Pencil and ruler", cost: "Reuse at home" },
  { name: "Scissors", cost: "Reuse at home" },
];

export default function PaperButterflyProject() {
  return (
    <main className="min-h-screen bg-[#F5F0E6] text-[#303630]">
      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-[#e8dfd0] bg-[#F5F0E6]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10">
          <a href="/" className="text-2xl font-extrabold text-[#244B3C]">
            🌿 CraftNest
          </a>
          <a href="/" className="text-sm font-semibold text-[#244B3C]">
            ← Back to Home
          </a>
        </div>
      </header>

      {/* INTRO */}
      <section className="mx-auto max-w-5xl px-5 py-14 md:px-10">
        <p className="text-xs font-bold tracking-[0.2em] text-[#C97955]">
          DIY PROJECT / PAPER CRAFT
        </p>

        <h1 className="mt-4 text-4xl font-bold text-[#244B3C] md:text-6xl">
          DIY Paper Butterfly
        </h1>

        <p className="mt-5 max-w-3xl text-base leading-8 text-[#646B61]">
          Create colorful paper butterflies with simple craft materials.
          Follow this beginner-friendly guide and add handmade decoration
          to your room.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <span className="rounded-full bg-[#e5e9dc] px-4 py-2 text-sm font-semibold text-[#244B3C]">
            ✦ Beginner
          </span>
          <span className="rounded-full bg-[#e5e9dc] px-4 py-2 text-sm font-semibold text-[#244B3C]">
            ◷ 20–30 Minutes
          </span>
          <span className="rounded-full bg-[#e5e9dc] px-4 py-2 text-sm font-semibold text-[#244B3C]">
            Paper Craft
          </span>
        </div>
      </section>

      {/* HERO */}
      <section className="mx-auto max-w-5xl px-5 md:px-10">
        <div className="overflow-hidden rounded-3xl shadow-xl">
          <img
            src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1500&q=90"
            alt="Colorful craft workspace"
            className="h-[280px] w-full object-cover md:h-[470px]"
          />
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="mx-auto grid max-w-5xl gap-10 px-5 py-16 md:grid-cols-[1fr_280px] md:px-10">
        <div>
          {/* DOWNLOAD PDF GUIDE */}
          <div className="mb-10 rounded-2xl bg-[#244B3C] p-7 text-white shadow-sm">
            <p className="text-xs font-bold tracking-[0.2em] text-[#E9B18F]">
              TAKE THIS GUIDE WITH YOU
            </p>

            <h2 className="mt-3 text-2xl font-bold">
              Download the Complete PDF Guide
            </h2>

            <p className="mt-3 text-sm leading-7 text-white/75">
              Save this project guide and follow the instructions whenever
              you want to create your paper butterfly.
            </p>

            <a
              href="/diy-paper-butterfly-guide.pdf"
              download="CraftNest-DIY-Paper-Butterfly-Guide.pdf"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-[#C97955] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#B96745]"
            >
              ↓ Download PDF Guide
            </a>
          </div>
          {/* MATERIALS */}
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#C97955]">
              BEFORE YOU BEGIN
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#244B3C]">
              Materials You Need
            </h2>

            <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
              <ul className="space-y-4">
                {materials.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-[#555D53]">
                    <span className="font-bold text-[#C97955]">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* COST */}
          <div className="mt-14">
            <p className="text-xs font-bold tracking-[0.2em] text-[#C97955]">
              PLAN YOUR BUDGET
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#244B3C]">
              Estimated Project Cost
            </h2>

            <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
              {costs.map((item) => (
                <div
                  key={item.name}
                  className="flex justify-between gap-4 border-b border-[#eee9df] py-3 text-sm"
                >
                  <span className="text-[#555D53]">{item.name}</span>
                  <strong className="text-[#244B3C]">{item.cost}</strong>
                </div>
              ))}

              <div className="mt-6 rounded-xl bg-[#e5e9dc] p-5">
                <p className="text-sm font-semibold text-[#244B3C]">
                  Total Estimated Budget
                </p>
                <p className="mt-2 text-3xl font-extrabold text-[#244B3C]">
                  ₹20–80
                </p>
                <p className="mt-2 text-xs leading-6 text-[#646B61]">
                  Illustrative estimate only. Actual prices vary by shop
                  and location.
                </p>
              </div>
            </div>
          </div>

          {/* FREE MATERIALS */}
          <div className="mt-10 rounded-2xl bg-[#e5e9dc] p-7">
            <h2 className="text-2xl font-bold text-[#244B3C]">
              Free Materials Checklist
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-[#555D53]">
              <li>✓ Old colored paper</li>
              <li>✓ Reusable cardboard</li>
              <li>✓ Pencil and ruler from home</li>
              <li>✓ Reusable scissors</li>
            </ul>
          </div>

          {/* STEPS */}
          <div className="mt-16">
            <p className="text-xs font-bold tracking-[0.2em] text-[#C97955]">
              LET'S CREATE
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#244B3C]">
              Step-by-Step Instructions
            </h2>

            <div className="mt-9 space-y-10">
              {steps.map((step, index) => (
                <article
                  key={step.title}
                  className="overflow-hidden rounded-2xl bg-white shadow-sm"
                >
                  <div className="relative">
                    <img
                      src={step.image}
                      alt={step.title}
                      className="h-64 w-full object-cover md:h-80"
                      loading="lazy"
                    />
                    <span className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#244B3C] text-lg font-bold text-white">
                      {index + 1}
                    </span>
                  </div>

                  <div className="p-6 md:p-8">
                    <p className="text-xs font-bold tracking-widest text-[#C97955]">
                      STEP 0{index + 1}
                    </p>
                    <h3 className="mt-2 text-2xl font-bold text-[#244B3C]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-8 text-[#646B61]">
                      {step.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* TIPS */}
          <div className="mt-14 rounded-2xl bg-[#e5e9dc] p-7">
            <h2 className="text-2xl font-bold text-[#244B3C]">
              Decoration Tips
            </h2>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-[#555D53]">
              <li>• Use bright colors to make your butterfly stand out.</li>
              <li>• Draw matching patterns on both wings.</li>
              <li>• Make butterflies in different sizes.</li>
              <li>• Use a wall-safe attachment method.</li>
            </ul>
          </div>

          {/* SAFETY */}
          <div className="mt-7 rounded-2xl border border-[#e5c8b5] bg-white p-6">
            <h3 className="font-bold text-[#244B3C]">Safety Notes</h3>
            <p className="mt-2 text-sm leading-7 text-[#646B61]">
              Handle scissors carefully. Follow glue instructions and ask
              an adult for help when needed.
            </p>
          </div>
        </div>

        {/* SIDEBAR */}
        <aside>
          <div className="sticky top-24 rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-xs font-bold tracking-widest text-[#C97955]">
              PROJECT SUMMARY
            </p>
            <h3 className="mt-3 text-xl font-bold text-[#244B3C]">
              DIY Paper Butterfly
            </h3>

            <div className="mt-6 space-y-4 text-sm text-[#646B61]">
              <div className="flex justify-between gap-2">
                <span>Difficulty</span>
                <strong className="text-[#244B3C]">Beginner</strong>
              </div>
              <div className="flex justify-between gap-2">
                <span>Time</span>
                <strong className="text-[#244B3C]">20–30 min</strong>
              </div>
              <div className="flex justify-between gap-2">
                <span>Category</span>
                <strong className="text-[#244B3C]">Paper Craft</strong>
              </div>
              <div className="flex justify-between gap-2">
                <span>Estimated Cost</span>
                <strong className="text-[#244B3C]">₹20–80</strong>
              </div>
            </div>

            <a
              href="/"
              className="mt-8 block rounded-full bg-[#244B3C] px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-[#19382C]"
            >
              Explore More Projects
            </a>
          </div>
        </aside>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#303630] px-5 py-8 text-center text-sm text-white/60">
        © {new Date().getFullYear()} CraftNest. All rights reserved.
      </footer>
    </main>
  );
}