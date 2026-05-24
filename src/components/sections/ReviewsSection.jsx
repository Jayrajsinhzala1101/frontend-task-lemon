import { motion } from "framer-motion";

import Container from "../common/Container";
import Heading from "../common/Heading";
import GlassCard from "../common/GlassCard";

import { reviews } from "../../constants/reviews";

export default function ReviewsSection() {
  return (
    <section className="py-28">
      <Container>
        <Heading title="Customer Review" />

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {reviews.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <GlassCard className="p-8 h-full">
                <div className="flex items-center gap-4">
                  <div
                    className="
                      w-16
                      h-16
                      rounded-full
                      bg-white/10
                      border
                      border-white/10
                    "
                  />

                  <div>
                    <h3 className="text-2xl font-semibold">{item.name}</h3>

                    <p className="text-[#C1FF72]">{item.role}</p>
                  </div>
                </div>

                <p
                  className="
                    text-white/60
                    leading-8
                    mt-8
                  "
                >
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Veniam minima quasi doloremque.
                </p>

                <div className="mt-6 text-yellow-400 text-xl">★★★★★</div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
