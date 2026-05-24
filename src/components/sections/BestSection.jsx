import { motion } from "framer-motion";

import best from "../../assets/green-topiary-tree.jpg";

import Container from "../common/Container";
import Heading from "../common/Heading";
import GlassCard from "../common/GlassCard";
import Button from "../common/Button";

export default function BestSection() {
  return (
    <section className="py-28">
      <Container>
        <Heading title="Our Best O2" />

        <GlassCard className="p-10 lg:p-16">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src={best}
                alt="best plant"
                className="w-full max-w-[450px] mx-auto"
                loading="lazy"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl font-bold leading-tight">
                We Have Small <br />
                And Best O2 Plants Collection's
              </h2>

              <p className="text-white/60 mt-7 leading-8">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad
                voluptates accusamus illum.
              </p>

              <Button className="mt-10">Explore</Button>
            </motion.div>
          </div>
        </GlassCard>
      </Container>
    </section>
  );
}
