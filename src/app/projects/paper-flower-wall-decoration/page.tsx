
const materials = [
  "Colored craft paper (multiple colors)",
  "Pencil and ruler",
  "Paper scissors",
  "Paper glue",
  "Decorative beads (optional)",
  "Cardboard for the base",
];

const costItems = [
  { name: "Colored craft paper", cost: "₹20–50" },
  { name: "Paper glue", cost: "₹10–30" },
  { name: "Cardboard base", cost: "₹0–20" },
  { name: "Decorative beads (optional)", cost: "₹10–30" },
  { name: "Pencil and ruler", cost: "Reuse at home" },
  { name: "Scissors", cost: "Reuse at home" },
];

const freeMaterials = [
  "Old cardboard boxes",
  "Unused colored paper",
  "Old gift wrapping paper",
  "Pencil and ruler from home",
  "Reusable scissors",
];

const steps = [
  {
    title: "Prepare the Paper",
    description:
      "Choose your favorite colors of craft paper. Keep the sheets clean and flat before starting.",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1000&q=85",
    caption: "Choose colorful craft paper",
  },
  {
    title: "Draw Flower Shapes",
    description:
      "Draw several flower shapes in different sizes using a pencil. Make simple rounded petals.",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1000&q=85",
    caption: "Plan your flower shapes",
  },
  {
    title: "Cut the Petals",
    description:
      "Carefully cut out the flower shapes. Ask an adult for help if you need assistance with scissors.",
    image:
      "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=1000&q=85",
    caption: "Prepare the paper pieces",
  },
  {
    title: "Assemble the Flowers",
    description:
      "Layer the paper flower shapes from largest to smallest and use a little glue to hold them together.",
    image:
      "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=1000&q=85",
    caption: "Arrange the flower layers",
  },
  {
    title: "Decorate Your Wall",
    description:
      "Attach the finished flowers to a suitable cardboard base or wall-safe display surface.",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1000&q=85",
    caption: "Display your creative work",
  },
];

export default function PaperFlowerProject() {
  return (
    <main className="min-h-screen bg-[#F5F0E6] text-[#303630]">
      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-[#e8dfd0] bg-[#F5F0E6]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10">
          <a href="/" className="text-2xl font-extrabold text-[#244B3C]">
            🌿 CraftNest
          </a>

          <a
            href="/"
            className="text-sm font-semibold text-[#244B3C] hover:text-[#C97955]"
          >
            ← Back to Home
          </a>
        </div>
      </header>

      {/* INTRO */}
      <section className="mx-auto max-w-5xl px-5 py-14 md:px-10">
        <p className="text-xs font-bold tracking-[0.2em] text-[#C97955]">
          DIY PROJECT / WALL DECOR
        </p>

        <h1 className="mt-4 text-4xl font-bold leading-tight text-[#244B3C] md:text-6xl">
          Paper Flower Wall Decoration
        </h1>

        <p className="mt-5 max-w-3xl text-base leading-8 text-[#646B61]">
          Create beautiful handmade paper flowers and transform your room
          with a creative decoration. Follow our beginner-friendly guide
          and make something special at home.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <span className="rounded-full bg-[#e5e9dc] px-4 py-2 text-sm font-semibold text-[#244B3C]">
            ✦ Beginner
          </span>
          <span className="rounded-full bg-[#e5e9dc] px-4 py-2 text-sm font-semibold text-[#244B3C]">
            ◷ 30–45 Minutes
          </span>
          <span className="rounded-full bg-[#e5e9dc] px-4 py-2 text-sm font-semibold text-[#244B3C]">
            Paper Craft
          </span>
        </div>
      </section>

      {/* HERO IMAGE */}
      <section className="mx-auto max-w-5xl px-5 md:px-10">
        <div className="overflow-hidden rounded-3xl shadow-xl">
          <img
            src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1500&q=90"
            alt="Creative craft workspace"
            className="h-[280px] w-full object-cover md:h-[470px]"
          />
        </div>
        <p className="mt-3 text-center text-xs text-[#777D73]">
          Get inspired and start creating something beautiful.
        </p>
      </section>

      {/* CONTENT */}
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
              you want to create your paper flower decoration.
            </p>

            <a
              href="/paper-flower-guide.pdf"
              download="CraftNest-Paper-Flower-Guide.pdf"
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
                {materials.map((material) => (
                  <li
                    key={material}
                    className="flex items-start gap-3 text-sm text-[#555D53]"
                  >
                    <span className="font-bold text-[#C97955]">✓</span>
                    {material}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* PROJECT COST */}
          <div className="mt-14">
            <p className="text-xs font-bold tracking-[0.2em] text-[#C97955]">
              PLAN YOUR BUDGET
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#244B3C]">
              Estimated Project Cost
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#777D73]">
              Check the approximate cost of materials before starting
              your paper flower project.
            </p>

            <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
              <div className="space-y-4">
                {costItems.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between gap-4 border-b border-[#eee9df] pb-3 text-sm"
                  >
                    <span className="text-[#555D53]">{item.name}</span>
                    <strong className="whitespace-nowrap text-[#244B3C]">
                      {item.cost}
                    </strong>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl bg-[#e5e9dc] p-5">
                <p className="text-sm font-semibold text-[#244B3C]">
                  Total Estimated Budget
                </p>
                <p className="mt-2 text-3xl font-extrabold text-[#244B3C]">
                  ₹30–130
                </p>
                <p className="mt-2 text-xs leading-6 text-[#646B61]">
                  Approximate estimate. Actual prices may vary by shop
                  and location. Optional decorations may increase the cost.
                </p>
              </div>
            </div>
          </div>

          {/* FREE MATERIALS */}
          <div className="mt-10 rounded-2xl bg-[#e5e9dc] p-7">
            <h2 className="text-2xl font-bold text-[#244B3C]">
              Free Materials Checklist
            </h2>

            <p className="mt-2 text-sm leading-7 text-[#646B61]">
              Look around your home before buying new materials.
              You may already have some of these items.
            </p>

            <ul className="mt-5 space-y-3 text-sm text-[#555D53]">
              {freeMaterials.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="font-bold text-[#C97955]">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* BUDGET ALTERNATIVES */}
          <div className="mt-7 rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-[#244B3C]">
              Budget-Friendly Alternatives
            </h2>

            <ul className="mt-5 space-y-3 text-sm leading-7 text-[#646B61]">
              <li>• Use old gift wrapping paper instead of new craft paper.</li>
              <li>• Reuse clean cardboard from delivery boxes.</li>
              <li>• Make paper decorations instead of buying beads.</li>
              <li>• Use supplies you already have at home.</li>
            </ul>
          </div>

          {/* STEP BY STEP */}
          <div className="mt-16">
            <p className="text-xs font-bold tracking-[0.2em] text-[#C97955]">
              LET'S CREATE
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#244B3C]">
              Step-by-Step Instructions
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#777D73]">
              Follow each step carefully to complete your DIY project.
            </p>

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

                    <span className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#244B3C] text-lg font-bold text-white shadow-lg">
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

                    <p className="mt-4 border-l-2 border-[#C97955] pl-3 text-xs italic text-[#777D73]">
                      {step.caption}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
          {/* RELATED PROJECTS */}
          <div className="mt-16">
            <p className="text-xs font-bold tracking-[0.2em] text-[#C97955]">
              KEEP CREATING
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#244B3C]">
              Related DIY Projects
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#777D73]">
              Explore more creative ideas for your home and craft time.
            </p>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <article className="overflow-hidden rounded-2xl bg-white shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=700&q=85"
                  alt="Paper butterfly craft inspiration"
                  className="h-48 w-full object-cover"
                  loading="lazy"
                />
                <div className="p-5">
                  <p className="text-xs font-bold text-[#C97955]">PAPER CRAFT</p>
                  <h3 className="mt-2 text-xl font-bold text-[#244B3C]">
                    DIY Paper Butterfly
                  </h3>
                  <p className="mt-2 text-sm text-[#646B61]">
                    Create colorful butterfly decorations using paper.
                  </p>
                  <span className="mt-4 inline-block text-sm font-bold text-[#244B3C]">
                    Coming Soon
                  </span>
                </div>
              </article>

              <article className="overflow-hidden rounded-2xl bg-white shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=700&q=85"
                  alt="Handmade flower vase inspiration"
                  className="h-48 w-full object-cover"
                  loading="lazy"
                />
                <div className="p-5">
                  <p className="text-xs font-bold text-[#C97955]">HOME DECOR</p>
                  <h3 className="mt-2 text-xl font-bold text-[#244B3C]">
                    Handmade Flower Vase
                  </h3>
                  <p className="mt-2 text-sm text-[#646B61]">
                    Make a decorative vase for your room.
                  </p>
                  <span className="mt-4 inline-block text-sm font-bold text-[#244B3C]">
                    Coming Soon
                  </span>
                </div>
              </article>

              <article className="overflow-hidden rounded-2xl bg-white shadow-sm sm:col-span-2">
                <img
                  src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=700&q=85"
                  alt="Creative wall hanging craft inspiration"
                  className="h-48 w-full object-cover"
                  loading="lazy"
                />
                <div className="p-5">
                <p className="text-xs font-bold text-[#C97955]">WALL DECOR</p>
                  <h3 className="mt-2 text-xl font-bold text-[#244B3C]">
                    Creative Wall Hanging
                  </h3>
                  <p className="mt-2 text-sm text-[#646B61]">
                    Explore handmade decoration ideas for your walls.
                  </p>
                  <span className="mt-4 inline-block text-sm font-bold text-[#244B3C]">
                    Coming Soon
                  </span>
                </div>
              </article>
            </div>
          </div>


          {/* TIPS */}
          <div className="mt-14 rounded-2xl bg-[#e5e9dc] p-7">
            <h2 className="text-2xl font-bold text-[#244B3C]">
              Decoration Tips
            </h2>

            <ul className="mt-5 space-y-3 text-sm leading-7 text-[#555D53]">
              <li>• Try using two or three matching paper colors.</li>
              <li>• Make flowers in different sizes for variety.</li>
              <li>• Arrange the flowers before attaching them.</li>
              <li>• Use a removable, wall-safe attachment method.</li>
            </ul>
          </div>

          {/* SAFETY */}
          <div className="mt-7 rounded-2xl border border-[#e5c8b5] bg-white p-6">
            <h3 className="font-bold text-[#244B3C]">
              Safety Notes
            </h3>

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
              Paper Flower Wall Decor
            </h3>

            <div className="mt-6 space-y-4 text-sm text-[#646B61]">
              <div className="flex justify-between gap-2">
                <span>Difficulty</span>
                <strong className="text-[#244B3C]">Beginner</strong>
              </div>

              <div className="flex justify-between gap-2">
                <span>Time</span>
                <strong className="text-[#244B3C]">30–45 min</strong>
              </div>

              <div className="flex justify-between gap-2">
                <span>Category</span>
                <strong className="text-[#244B3C]">Wall Decor</strong>
              </div>

              <div className="flex justify-between gap-2">
                <span>Estimated Cost</span>
                <strong className="text-[#244B3C]">₹30–130</strong>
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
