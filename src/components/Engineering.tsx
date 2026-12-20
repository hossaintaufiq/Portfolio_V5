import Chapter from "./Chapter";
import SystemMap from "./SystemMap";

export default function Engineering() {
  return (
    <section id="engineering" aria-label="Engineering" className="overflow-hidden px-5 py-20 sm:px-10 md:py-24">
      <Chapter index="03 / Engineering" title={<>Break the<br /><span className="outline">system</span></>} note="Knock out a pillar. The agent goes looking for why." />
      <SystemMap />
    </section>
  );
}
