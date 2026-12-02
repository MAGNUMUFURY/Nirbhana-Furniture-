export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-stone-900 px-8 py-16 text-stone-50 lg:px-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 md:gap-16">
        <div>
          <p className="mb-4 text-xs font-semibold tracking-[0.3em] text-amber-300">
            ABOUT US
          </p>

          <h2
            id="about-heading"
            className="max-w-md text-4xl font-semibold leading-tight md:text-5xl"
          >
            Meet the family behind Nirbhana Furniture.
          </h2>
        </div>

        <div className="max-w-xl self-center border-l border-amber-700 pl-6">
          <p className="text-lg leading-8 text-stone-200">
            Nirbhana Furniture is our family business. To us, furniture is
            personal. A dining table is where everyone gathers, and a favorite
            chair can turn a quiet corner into a place of your own.
          </p>
        </div>
      </div>
    </section>
  );
}