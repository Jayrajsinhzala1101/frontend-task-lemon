import { motion } from "framer-motion";

import aloePlant from "../../assets/aloe-vera.png";
import bagIcon from "../../assets/shopping-bag-icon.png";
import leftVector from "../../assets/vector-left.svg";
import rightVector from "../../assets/vector-right.svg";
import Container from "../common/Container";
import Heading from "../common/Heading";
import GlassCard from "../common/GlassCard";
import Button from "../common/Button";

export default function TrendingSection() {
  return (
    <section className="py-24 relative">
      <Container>
        <div className="relative flex justify-center items-center mb-20">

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
    <Heading title="Our Trendy  Plants" />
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

        <GlassCard className="p-10 lg:p-16 overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src={aloePlant}
                alt="Aloe Vera Plant"
                loading="lazy"
                className="
                  w-full
                  max-w-[450px]
                  mx-auto
                  object-contain
                "
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2
                className="
                  text-[42px]
                  md:text-[56px]
                  font-black
                  leading-[110%]
                  tracking-[-2px]
                "
              >
                For Small Desk <br />
                Ai Plant
              </h2>

              <p
                className="
                  text-white/60
                  leading-8
                  mt-6
                  max-w-[520px]
                "
              >
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Molestias reprehenderit saepe repellat.
              </p>

              <h3 className="text-6xl font-black mt-8">Rs. 599/-</h3>

              <div className="flex items-center gap-5 mt-10">
                <Button>Buy Now</Button>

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
                  <img src={bagIcon} alt="bag" className="w-5 object-contain" />
                </button>
              </div>
            </motion.div>
          </div>
        </GlassCard>
      </Container>
    </section>
  );
}
