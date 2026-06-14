export default function Role({forwardedRef}) {
  return (
    <section ref={forwardedRef} id="about" className="select-none flex my-20 md:my-[12%] py-10 flex-col items-center justify-center overflow-hidden nav-change" aria-label="">
      <div className="flex w-full items-center space-x-20">
        <h1 className="text-heading-1 font-medium text-accent-400 leading-[1.25em] md:leading-[1.08em] mix-blend-difference">
        I engineer AI & Machine Learning solutions, building agentic orchestrations, RAG pipelines, and production-grade ML models.
        </h1>
      </div>
    </section>
  );
}
