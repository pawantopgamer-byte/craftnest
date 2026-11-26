
const materials = [
  "Decorative paper or colored sheets",
  "Old cardboard boxes",
  "Paper glue",
  "Scissors",
  "Pencil and ruler",
  "Old glass jars or containers",
  "Decorative ribbons (optional)",
];

const costs = [
  { item: "Colored paper", price: "₹20–40" },
  { item: "Paper glue", price: "₹10–20" },
  { item: "Decorative ribbon", price: "₹10–30" },
  { item: "Old jars and cardboard", price: "Free (reuse at home)" },
];

const steps = [
  {
    title: "Plan Your Room Decoration",
    description:
      "Choose a small area of your room that you want to decorate. Decide on a color theme and collect materials that match your idea.",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&q=85",
  },
  {
    title: "Create a Decorative Wall Piece",
    description:
      "Use colored paper and cardboard to create simple wall decorations. Draw your preferred shapes and cut them carefully.",
    image:
      "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=900&q=85",
  },
  {
    title: "Decorate Old Containers",
    description:
      "Take clean old jars or containers and decorate their outside with paper, ribbons or other craft materials.",
    image:
      "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=900&q=85",
  },
  {
    title: "Arrange Your Decorations",
    description:
      "Place your handmade decorations neatly on a table or shelf. Keep enough space between objects so the arrangement looks balanced.",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900&q=85",
  },
  {
    title: "Complete Your Room Makeover",
    description:
      "Check the overall arrangement and make small changes if needed. Your simple DIY room decoration is ready!",
    image:
      "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?w=900&q=85",
  },
];

const tips = [
  "Choose two or three colors for a coordinated look.",
  "Reuse old containers and cardboard whenever possible.",
  "Keep decorations away from electrical sockets and heat sources.",
  "Arrange small objects together to create a neat display.",
];

const freeMaterials = [
  "Old cardboard boxes",
  "Unused glass jars",
  "Old ribbons and fabric pieces",
  "Paper from previous craft projects",
  "Pencil, ruler and scissors already at home",
];

export default function BeautifulRoomDecoration() {
  return (
    <main className="min-h-screen bg-[#F5F0E6] text-[#303630]">

      {/* HEADER */}
      <header className="border-b border-[#244B3C]/10 bg-[#F5F0E6]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="/" className="text-2xl font-extrabold text-[#244B3C]">
            CraftNest<span className="text-[#C97955]">.</span>
          </a>

          <a
            href="/"
            className="text-sm font-bold text-[#244B3C] hover:text-[#C97955]"
          >
            ← Back to Home
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="overflow-hidden rounded-[2rem] bg-white shadow-sm">
          <img
            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1400&q=90"
            alt="Beautiful room decoration"
            className="h-[300px] w-full object-cover md:h-[480px]"
          />

          <div className="p-7 md:p-12">
            <div className="flex flex-wrap gap-3">
              <span className="rounded-full bg-[#E7EFE7] px-4 py-2 text-xs font-bold text-[#244B3C]">
                BEGINNER FRIENDLY
              </span>
              <span className="rounded-full bg-[#F8E8DF] px-4 py-2 text-xs font-bold text-[#A75E40]">
                ROOM DECOR
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight text-[#244B3C] md:text-6xl">
              Beautiful Room Decoration
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-8 text-[#666B64]">
              Give your room a fresh and creative look with simple DIY
              decorations. Use everyday materials and turn them into
              beautiful handmade pieces for your space.
            </p>

            <div className="mt-8 flex flex-wrap gap-8 text-sm font-semibold text-[#555B53]">
              <span>◷ 45–60 Minutes</span>
              <span>✦ Beginner</span>
              <span>₹40–120 Approx.</span>
            </div>
          </div>
        </div>
      </section>

      {/* DOWNLOAD PDF */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="rounded-2xl bg-[#244B3C] p-7 text-white shadow-sm md:p-9">
          <p className="text-xs font-bold tracking-[0.2em] text-[#E9B18F]">
            TAKE THIS GUIDE WITH YOU
          </p>

          <h2 className="mt-3 text-2xl font-bold">
            Download the Complete PDF Guide
          </h2>

          <p className="mt-3 text-sm leading-7 text-white/75">
            Save this project guide and follow the instructions whenever
            you want to decorate your room.
          </p>

          <p className="mt-4 text-sm text-white/60">
            <a
                href="/beautiful-room-decoration-guide.pdf"
                download="CraftNest-Beautiful-Room-Decoration-Guide.pdf"
                className="mt-6 inline-flex items-center justify-center rounded-full bg-[#C97955] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#B96745]"
            >
                ↓ Download PDF Guide
            </a>
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1fr_320px]">

        <div>

          {/* INTRODUCTION */}
          <div className="mb-12">
            <h2 className="text-3xl font-extrabold text-[#244B3C]">
              About This Project
            </h2>

            <p className="mt-5 leading-8 text-[#666B64]">
              You don't need expensive products to make your room look
              attractive. With a little creativity, old containers,
              cardboard and colorful paper can become beautiful
              decorations. This project will help you create a
              personalized space using simple materials.
            </p>
          </div>

          {/* MATERIALS */}
          <div className="mb-12 rounded-2xl bg-white p-7 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#244B3C]">
              Materials Required
            </h2>

            <p className="mt-2 text-sm text-[#777]">
              Collect these materials before starting.
            </p>

            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {materials.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-sm text-[#555B53]">
                  <span className="font-bold text-[#C97955]">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* COST */}
          <div className="mb-12 rounded-2xl bg-white p-7 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#244B3C]">
              Estimated Project Cost
            </h2>

            <p className="mt-2 text-sm text-[#777]">
              Approximate example prices. Actual costs may vary.
            </p>

            <div className="mt-6 divide-y divide-[#244B3C]/10">
              {costs.map((cost, index) => (
                <div key={index} className="flex justify-between gap-4 py-4 text-sm">
                  <span className="text-[#555B53]">{cost.item}</span>
                  <span className="font-bold text-[#244B3C]">{cost.price}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex justify-between rounded-xl bg-[#E7EFE7] p-4">
              <span className="font-bold text-[#244B3C]">
                Estimated Total
              </span>
              <span className="font-extrabold text-[#244B3C]">
                ₹40–120
              </span>
            </div>
          </div>

          {/* FREE MATERIALS */}
          <div className="mb-12 rounded-2xl bg-[#F0E8D9] p-7">
            <h2 className="text-2xl font-extrabold text-[#244B3C]">
              Free Materials Checklist
            </h2>

            <p className="mt-2 text-sm leading-7 text-[#666B64]">
              Check your home before buying anything. You may already
              have many useful materials.
            </p>

            <ul className="mt-6 space-y-4">
              {freeMaterials.map((item, index) => (
                <li key={index} className="flex items-center gap-3 text-sm text-[#555B53]">
                  <span className="font-bold text-[#C97955]">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* STEPS */}
          <div>
            <h2 className="text-3xl font-extrabold text-[#244B3C]">
              Step-by-Step Instructions
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#777]">
              Follow these five simple steps to complete your project.
            </p>

            <div className="mt-8 space-y-10">
              {steps.map((step, index) => (
                <article key={index} className="overflow-hidden rounded-2xl bg-white shadow-sm">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="h-64 w-full object-cover"
                  />

                  <div className="p-7">
                    <p className="text-xs font-bold tracking-widest text-[#C97955]">
                      STEP {index + 1}
                    </p>

                    <h3 className="mt-3 text-2xl font-bold text-[#244B3C]">
                      {step.title}
                    </h3>

                    <p className="mt-4 text-sm leading-8 text-[#666B64]">
                      {step.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* TIPS */}
          <div className="mt-12 rounded-2xl bg-white p-7 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#244B3C]">
              Helpful Decoration Tips
            </h2>

            <ul className="mt-6 space-y-4">
              {tips.map((tip, index) => (
                <li key={index} className="flex gap-3 text-sm leading-7 text-[#555B53]">
                  <span className="font-bold text-[#C97955]">✦</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          {/* SAFETY */}
          <div className="mt-8 rounded-2xl border border-[#C97955]/30 bg-[#F8E8DF] p-7">
            <h2 className="text-xl font-extrabold text-[#8E4D35]">
              Safety Notes
            </h2>

            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#704D3D]">
              <li>• Use scissors carefully and ask an adult for help if needed.</li>
              <li>• Keep glue away from eyes and mouth.</li>
              <li>• Use only clean containers for decoration.</li>
              <li>• Keep decorations away from candles and hot electrical appliances.</li>
            </ul>
          </div>

          {/* BACK TO HOME */}
          <div className="mt-12 text-center">
            <a
              href="/"
              className="inline-block rounded-full bg-[#244B3C] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#C97955]"
            >
              ← Explore More DIY Projects
            </a>
          </div>

        </div>

        {/* SIDEBAR */}
        <aside>
          <div className="sticky top-8 rounded-2xl bg-white p-7 shadow-sm">
            <h3 className="text-xl font-extrabold text-[#244B3C]">
              Project Details
            </h3>

            <div className="mt-6 space-y-5 text-sm">
              <div>
                <p className="text-[#999]">Category</p>
                <p className="mt-1 font-bold text-[#244B3C]">Room Decoration</p>
              </div>

              <div>
                <p className="text-[#999]">Difficulty</p>
                <p className="mt-1 font-bold text-[#244B3C]">Beginner</p>
              </div>

              <div>
                <p className="text-[#999]">Time Required</p>
                <p className="mt-1 font-bold text-[#244B3C]">45–60 Minutes</p>
              </div>

              <div>
                <p className="text-[#999]">Estimated Budget</p>
                <p className="mt-1 font-bold text-[#244B3C]">₹40–120</p>
              </div>
            </div>

            <div className="mt-8 rounded-xl bg-[#E7EFE7] p-5">
              <h4 className="font-bold text-[#244B3C]">
                CraftNest Tip
              </h4>
              <p className="mt-2 text-sm leading-7 text-[#555B53]">
                Creativity matters more than expensive materials.
                Reuse what you already have!
              </p>
            </div>
          </div>
        </aside>

      </section>

      {/* FOOTER */}
      <footer className="bg-[#303630] px-6 py-10 text-center text-white">
        <a href="/" className="text-2xl font-extrabold">
          CraftNest<span className="text-[#C97955]">.</span>
        </a>

        <p className="mt-3 text-sm text-white/60">
          Create • Decorate • Inspire
        </p>

        <p className="mt-6 text-xs text-white/40">
          © {new Date().getFullYear()} CraftNest. All rights reserved.
        </p>
      </footer>

    </main>
  );
}
