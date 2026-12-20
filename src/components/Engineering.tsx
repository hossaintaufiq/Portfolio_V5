import Chapter from "./Chapter";
import SystemMap from "./SystemMap";

export default function Engineering() {
  return (
    <section id="engineering" aria-label="Engineering" className="px-5 py-20 sm:px-10 md:py-24">
      <Chapter index="03 / Engineering" title={<>Break the<br /><span className="outline">system</span></>} note="Fail a service and watch the evidence come in." />
      <div className="mx-auto flex min-h-[34rem] max-w-5xl flex-col">
        <SystemMap />
      </div>
    </section>
  );
}
