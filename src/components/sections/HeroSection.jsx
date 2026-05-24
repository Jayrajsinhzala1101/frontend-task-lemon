import Container from "../common/Container";
import GlassCard from "../common/GlassCard";
import Button from "../common/Button";

import heroBg from "../../assets/green-topiary-tree.jpg";
import heroPlant from "../../assets/bird-of-paradise.png";
import floatingPlant from "../../assets/dieffenbachia.png";

export default function HeroSection() {
  return (
    <section
      className="
        relative
        min-h-screen
        bg-cover
        bg-center
        pt-24
        pb-32
      "
      style={{
        backgroundImage: `url(${heroBg})`,
      }}
    >
      <Container>
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h1
              className="
                text-[56px]
                md:text-[72px]
                xl:text-[96px]
                font-black
                leading-[100%]
                tracking-[-2px]
                max-w-[620px]
              "
            >
              Breath Natural
            </h1>

            <p
              className="
                text-white/60
                text-[18px]
                leading-[32px]
                mt-8
                max-w-[520px]
              "
            >
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Doloremque voluptatem magni exercitationem.
            </p>

            <Button className="mt-10">Explore</Button>
          </div>

          <div className="relative">
            <img
              src={heroPlant}
              alt=""
              className="
                w-[320px]
                sm:w-[420px]
                md:w-[520px]
                xl:w-[620px]
                object-contain
                mx-auto
              "
            />

            <GlassCard
              className="
                absolute
                right-0
                bottom-0
                w-[280px]
                p-6
              "
            >
              <img src={floatingPlant} alt="" className="w-40 mx-auto" />

              <p className="text-white/50 mt-4">Trendy House Plant</p>

              <h3 className="text-3xl font-bold mt-2">Dieffenbachia</h3>

              <Button className="w-full mt-6">Buy Now</Button>
            </GlassCard>
          </div>
        </div>
      </Container>
    </section>
  );
}
