
const categories = [
  {
    name: "Wall Decor",
    description: "Beautiful handmade wall ideas",
    image:
      "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=800&q=85",
    number: "01",
  },
  {
    name: "Room Decor",
    description: "Give your room a fresh new look",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=85",
    number: "02",
  },
  {
    name: "Paper Crafts",
    description: "Creative paper craft projects",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=85",
    number: "03",
  },
];

const projects = [
  {
    title: "Paper Flower Wall Decor",
    category: "WALL DECOR",
    time: "30–45 min",
    level: "Beginner",
    image:
      "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=800&q=85",
    link: "/projects/paper-flower-wall-decoration",
  },
  {
    title: "Beautiful Room Decoration",
    category: "ROOM DECOR",
    time: "45 min",
    level: "Beginner",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=85",
    link: "/projects/beautiful-room-decoration",
  },
  {
    title: "Creative Art & Paper Craft",
    category: "PAPER CRAFTS",
    time: "30 min",
    level: "Easy",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=85",
    link: "/projects/diy-paper-butterfly",
  },
];

const steps = [
  {
    number: "01",
    title: "Choose a Project",
    description: "Explore creative ideas and find something you love.",
  },
  {
    number: "02",
    title: "Follow the Guide",
    description: "Gather materials and follow our simple instructions.",
  },
  {
    number: "03",
    title: "Create Something",
    description: "Turn simple materials into beautiful handmade creations.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F5F0E6] text-[#303630]">

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-[#244B3C]/10 bg-[#F5F0E6]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">

          <a href="/" className="text-2xl font-extrabold tracking-tight text-[#244B3C]">
            CraftNest<span className="text-[#C97955]">.</span>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-semibold md:flex">
            <a href="/" className="text-[#C97955]">Home</a>
            <a href="#categories" className="transition hover:text-[#C97955]">Categories</a>
            <a href="#projects" className="transition hover:text-[#C97955]">Projects</a>
            <a href="/shop" className="transition hover:text-[#C97955]">Shop</a>
            <a href="#about" className="transition hover:text-[#C97955]">About</a>
          </nav>

          <a
            href="/shop"
            className="rounded-full bg-[#244B3C] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#C97955]"
          >
            Explore Shop →
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:px-8 md:py-24">

        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C97955]/30 bg-white/60 px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#C97955]">
            <span>✦</span>
            Create • Decorate • Inspire
          </div>

          <h1 className="max-w-2xl text-5xl font-extrabold leading-[1.12] tracking-tight text-[#244B3C] md:text-7xl">
            Make Your Space
            <span className="mt-2 block text-[#C97955]">
              Beautifully Yours.
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-[#62675F] md:text-lg">
            Discover simple DIY crafts and creative home decoration ideas.
            Turn everyday materials into something beautiful with CraftNest.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-[#244B3C] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#244B3C]/15 transition hover:-translate-y-1 hover:bg-[#C97955]"
            >
              Explore DIY Projects →
            </a>

            <a
              href="/shop"
              className="rounded-full border border-[#244B3C]/30 px-7 py-4 text-sm font-bold text-[#244B3C] transition hover:bg-[#244B3C] hover:text-white"
            >
              Visit Our Shop
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-8 border-t border-[#244B3C]/10 pt-7">
            <div>
              <p className="text-2xl font-extrabold text-[#244B3C]">DIY</p>
              <p className="mt-1 text-xs text-[#777]">Creative Projects</p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-[#244B3C]">Easy</p>
              <p className="mt-1 text-xs text-[#777]">Step-by-Step Guides</p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-[#244B3C]">Ideas</p>
              <p className="mt-1 text-xs text-[#777]">For Every Space</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-[#C97955]/15 blur-2xl" />

          <div className="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-[#244B3C]/10">
            <img
              src="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=1100&q=90"
              alt="Creative DIY craft workspace"
              className="h-[390px] w-full object-cover md:h-[550px]"
            />
          </div>

          <div className="absolute -bottom-5 left-5 rounded-2xl bg-white p-5 shadow-xl md:left-[-25px]">
            <p className="text-xs font-bold uppercase tracking-widest text-[#C97955]">
              Make it yourself
            </p>
            <p className="mt-1 text-lg font-extrabold text-[#244B3C]">
              Create Something Beautiful
            </p>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section id="categories" className="bg-white px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#C97955]">
              Explore By Category
            </p>
            <h2 className="mt-4 text-3xl font-extrabold text-[#244B3C] md:text-5xl">
              Find Your Creative Corner
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#777]">
              Discover inspiration, explore handmade ideas and make your
              favourite spaces more beautiful.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {categories.map((category) => (
              <a
                href="#projects"
                key={category.number}
                className="group overflow-hidden rounded-2xl bg-[#F5F0E6]"
              >
                <div className="overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="h-64 w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                </div>

                <div className="p-6">
                  <p className="text-xs font-bold tracking-widest text-[#C97955]">
                    CATEGORY {category.number}
                  </p>
                  <h3 className="mt-3 text-2xl font-extrabold text-[#244B3C]">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#777]">
                    {category.description}
                  </p>
                  <p className="mt-5 text-sm font-bold text-[#244B3C] transition group-hover:text-[#C97955]">
                    Explore Category →
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#C97955]">
                Handpicked For You
              </p>
              <h2 className="mt-4 text-3xl font-extrabold text-[#244B3C] md:text-5xl">
                Popular DIY Projects
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-[#777]">
              Simple, creative and budget-friendly projects to make your
              home more beautiful.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-64 w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <p className="text-xs font-bold tracking-widest text-[#C97955]">
                    {project.category}
                  </p>

                  <h3 className="mt-3 text-xl font-extrabold text-[#244B3C]">
                    {project.title}
                  </h3>

                  <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold text-[#777]">
                    <span>◷ {project.time}</span>
                    <span>✦ {project.level}</span>
                  </div>

                  <a
                    href={project.link}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#244B3C] transition hover:text-[#C97955]"
                  >
                    View Project <span>→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SHOP PROMOTION */}
      <section className="bg-white px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 overflow-hidden rounded-[2rem] bg-[#EAE4D8] p-8 md:grid-cols-2 md:p-14">

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#C97955]">
              CraftNest Digital Store
            </p>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#244B3C] md:text-5xl">
              Learn, Create & Make It Yourself.
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-8 text-[#62675F]">
              Explore our digital DIY guides with useful materials lists
              and step-by-step instructions for your next creative project.
            </p>

            <a
              href="/shop"
              className="mt-8 inline-block rounded-full bg-[#244B3C] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#C97955]"
            >
              Explore PDF Guides →
            </a>
          </div>

          <div className="relative overflow-hidden rounded-2xl">
            <img
              src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1000&q=90"
              alt="Creative craft supplies and artwork"
              className="h-72 w-full object-cover md:h-96"
            />
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="about" className="px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#C97955]">
              Simple Process
            </p>
            <h2 className="mt-4 text-3xl font-extrabold text-[#244B3C] md:text-5xl">
              How CraftNest Works
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#777]">
              Starting a creative project is easier than you think.
            </p>
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {steps.map((item) => (
              <div key={item.number} className="text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#244B3C] text-xl font-extrabold text-white shadow-lg shadow-[#244B3C]/15">
                  {item.number}
                </div>

                <h3 className="mt-6 text-xl font-extrabold text-[#244B3C]">
                  {item.title}
                </h3>

                <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-[#777]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-16 md:px-8 md:py-20">
        <div className="mx-auto max-w-6xl rounded-[2rem] bg-[#244B3C] px-7 py-16 text-center text-white md:px-16">

          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#E9B18F]">
            Your Creativity Starts Here
          </p>

          <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-extrabold leading-tight md:text-5xl">
            Ready to Make Something Beautiful?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-white/70">
            Explore creative DIY ideas and transform simple materials into
            wonderful handmade creations.
          </p>

          <a
            href="#projects"
            className="mt-9 inline-block rounded-full bg-[#C97955] px-8 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#244B3C]"
          >
            Start Creating →
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#303630] px-5 py-14 text-white md:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 md:grid-cols-3">

          <div>
            <a href="/" className="text-3xl font-extrabold">
              CraftNest<span className="text-[#C97955]">.</span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-8 text-white/60">
              A place for creative DIY crafts, handmade projects and beautiful
              home decoration ideas.
            </p>
          </div>

          <div>
            <h3 className="font-bold">Quick Links</h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-white/60">
              <a href="/" className="hover:text-white">Home</a>
              <a href="#categories" className="hover:text-white">Categories</a>
              <a href="#projects" className="hover:text-white">Projects</a>
              <a href="/shop" className="hover:text-white">Shop</a>
              <a href="#about" className="hover:text-white">About</a>
            </div>
          </div>

          <div>
            <h3 className="font-bold">Explore CraftNest</h3>
            <p className="mt-5 text-sm leading-7 text-white/60">
              Find inspiration, learn new skills and create something special.
            </p>
            <a
              href="/shop"
              className="mt-5 inline-block text-sm font-bold text-[#E9B18F] hover:text-white"
            >
              Explore Digital Guides →
            </a>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-7 text-center text-xs text-white/40">
          © {new Date().getFullYear()} CraftNest. All rights reserved.
        </div>
      </footer>

    </main>
  );
}
