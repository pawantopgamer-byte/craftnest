
const categories = [
  {
    name: "Wall Decor",
    description: "Beautiful handmade wall ideas",
    image:
      "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=700&q=85",
    number: "01",
  },
  {
    name: "Room Decor",
    description: "Give your room a fresh look",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=700&q=85",
    number: "02",
  },
  {
    name: "Paper Crafts",
    description: "Creative paper craft projects",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=700&q=85",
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

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F0E6] text-[#303630]">

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-[#244B3C]/10 bg-[#F5F0E6]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="/" className="text-2xl font-extrabold text-[#244B3C]">
            CraftNest<span className="text-[#C97955]">.</span>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-semibold md:flex">
            <a href="/">Home</a>
            <a href="#categories">Categories</a>
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
          </nav>

          <a href="#projects" className="rounded-full bg-[#244B3C] px-5 py-3 text-sm font-bold text-white hover:bg-[#C97955]">
            Explore Projects
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div>
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-[#C97955]">
            Create • Decorate • Inspire
          </p>

          <h1 className="text-5xl font-extrabold leading-tight text-[#244B3C] md:text-7xl">
            Make Your Space
            <span className="block text-[#C97955]">Beautifully Yours.</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-[#555B53]">
            Discover simple DIY crafts and creative home decoration ideas.
            Turn everyday materials into something beautiful.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#projects" className="rounded-full bg-[#244B3C] px-7 py-4 font-bold text-white hover:bg-[#C97955]">
              Explore DIY Projects →
            </a>
            <a href="#about" className="rounded-full border border-[#244B3C] px-7 py-4 font-bold text-[#244B3C] hover:bg-[#244B3C] hover:text-white">
              Learn More
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-[2rem]">
          <img
            src="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=1000&q=90"
            alt="Creative DIY craft workspace"
            className="h-[420px] w-full object-cover md:h-[540px]"
          />
        </div>
      </section>

      {/* CATEGORIES */}
      <section id="categories" className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#C97955]">
              Explore by Category
            </p>
            <h2 className="mt-3 text-4xl font-extrabold text-[#244B3C]">
              Find Your Creative Corner
            </h2>
            <p className="mt-4 text-[#666B64]">
              Choose a category and start creating something special.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {categories.map((category) => (
              <a href="#projects" key={category.number} className="group overflow-hidden rounded-2xl bg-[#F5F0E6]">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="p-6">
                  <p className="text-xs font-bold tracking-widest text-[#C97955]">
                    CATEGORY {category.number}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-[#244B3C]">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#666B64]">
                    {category.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR PROJECTS */}
      <section id="projects" className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#C97955]">
                Handpicked For You
              </p>
              <h2 className="mt-3 text-4xl font-extrabold text-[#244B3C]">
                Popular DIY Projects
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#666B64]">
              Simple, creative and budget-friendly projects to make your home
              more beautiful.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {projects.map((project) => (
              <article key={project.title} className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-64 w-full object-cover"
                />
                <div className="p-6">
                  <p className="text-xs font-bold tracking-widest text-[#C97955]">
                    {project.category}
                  </p>
                  <h3 className="mt-3 text-2xl font-bold text-[#244B3C]">
                    {project.title}
                  </h3>
                  <div className="mt-4 flex gap-4 text-xs font-semibold text-[#777]">
                    <span>◷ {project.time}</span>
                    <span>✦ {project.level}</span>
                  </div>
                  <a href={project.link} className="mt-6 inline-block text-sm font-bold text-[#244B3C] hover:text-[#C97955]">
                    View Project →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="about" className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#C97955]">
              Simple Process
            </p>
            <h2 className="mt-3 text-4xl font-extrabold text-[#244B3C]">
              How CraftNest Works
            </h2>
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Choose a Project",
                description: "Find a DIY idea that matches your interests.",
              },
              {
                number: "02",
                title: "Follow the Guide",
                description: "Use our step-by-step instructions and materials list.",
              },
              {
                number: "03",
                title: "Create Something",
                description: "Enjoy making something beautiful with your own hands.",
              },
            ].map((item) => (
              <div key={item.number} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#244B3C] text-xl font-extrabold text-white">
                  {item.number}
                </div>
                <h3 className="mt-5 text-xl font-bold text-[#244B3C]">
                  {item.title}
                </h3>
                <p className="mx-auto mt-3 max-w-xs leading-7 text-[#666B64]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl rounded-[2rem] bg-[#244B3C] px-8 py-16 text-center text-white md:px-16">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#E9B18F]">
            Your Creativity Starts Here
          </p>
          <h2 className="mt-4 text-4xl font-extrabold md:text-5xl">
            Ready to Make Something Beautiful?
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-white/75">
            Explore creative DIY ideas and transform simple materials into
            wonderful handmade creations.
          </p>
          <a href="#projects" className="mt-8 inline-block rounded-full bg-[#C97955] px-8 py-4 font-bold text-white hover:bg-white hover:text-[#244B3C]">
            Start Creating →
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#303630] px-6 py-12 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row">
          <div>
            <a href="/" className="text-3xl font-extrabold">
              CraftNest<span className="text-[#C97955]">.</span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-7 text-white/60">
              A place for creative DIY crafts and beautiful home decoration ideas.
            </p>
          </div>

          <div>
            <h3 className="font-bold">Quick Links</h3>
            <div className="mt-4 flex flex-col gap-3 text-sm text-white/60">
              <a href="/">Home</a>
              <a href="#categories">Categories</a>
              <a href="#projects">Projects</a>
              <a href="#about">About</a>
            </div>
          </div>

          <div>
            <h3 className="font-bold">Contact</h3>
            <a href="mailto:hello@craftnest.example" className="mt-4 inline-block text-sm text-white/60 hover:text-white">
              hello@craftnest.example
            </a>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-center text-xs text-white/50">
          © {new Date().getFullYear()} CraftNest. All rights reserved.
        </div>
      </footer>

    </main>
  );
}
