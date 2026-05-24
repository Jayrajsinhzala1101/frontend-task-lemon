import { motion } from "framer-motion";

import Container from "../common/Container";
import Heading from "../common/Heading";
import GlassCard from "../common/GlassCard";
import leftVector from "../../assets/vector-left.svg";
import rightVector from "../../assets/vector-right.svg";
import { products } from "../../constants/products";

import bagIcon from "../../assets/shopping-bag-icon.png";

export default function ProductsSection() {
  return (
    <section className="py-28">
      <Container>
        <div className="relative flex justify-center items-center mb-20">
          {/* LEFT VECTOR */}
          <img
            src={leftVector}
            alt=""
            className="
      absolute
      left-[5%]
      md:left-[12%]
      lg:left-[18%]
      top-1/2
      -translate-y-1/2
      w-[45px]
      md:w-[60px]
      lg:w-[74px]
      opacity-90
      pointer-events-none
    "
          />

          <div className="relative z-10 px-16">
            <Heading title="Our Top Selling" />
          </div>

          <img
            src={rightVector}
            alt=""
            className="
      absolute
      right-[5%]
      md:right-[12%]
      lg:right-[18%]
      top-1/2
      -translate-y-1/2
      w-[45px]
      md:w-[60px]
      lg:w-[74px]
      opacity-90
      pointer-events-none
    "
          />
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {products.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <GlassCard
                className="
                  p-8
                  hover:-translate-y-2
                  duration-500
                  group
                "
              >
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="
                    h-[220px]
                    w-full
                    object-contain
                    transition-transform
                    duration-500
                    group-hover:scale-105
                  "
                />

                <div className="mt-5">
                  <h3 className="text-3xl font-semibold">{item.name}</h3>

                  <p className="text-white/50 mt-3 leading-7">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  </p>

                  <div className="mt-7 flex items-center justify-between">
                    <h4 className="text-4xl font-bold">{item.price}</h4>

                    <button
                      className="
                        w-14
                        h-14
                        rounded-2xl
                        border
                        border-white/20
                        flex
                        items-center
                        justify-center
                        hover:bg-white/10
                        transition
                      "
                    >
                      <img
                        src={bagIcon}
                        alt="bag"
                        className="w-5 object-contain"
                      />
                    </button>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
