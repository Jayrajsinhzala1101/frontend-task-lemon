import Container from "../common/Container";

import logo from "../../assets/logo-icon.png";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-20">
      <Container className="py-20">
        <div className="grid lg:grid-cols-3 gap-16">
          <div>
            <div className="flex items-center gap-3">
              <img src={logo} alt="" className="w-10" />

              <h2 className="text-4xl font-black">Planto.</h2>
            </div>

            <p className="text-white/50 leading-8 mt-6 max-w-sm">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-8">Quick Link's</h3>

            <div className="flex flex-col gap-4 text-white/60">
              <a href="#">Home</a>
              <a href="#">Type's</a>
              <a href="#">Contact</a>
              <a href="#">Privacy</a>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-8">For Every Update.</h3>

            <div className="flex overflow-hidden rounded-2xl border border-white/10">
              <input
                type="text"
                placeholder="Enter Email"
                className="bg-transparent h-14 px-5 outline-none flex-1"
              />

              <button className="bg-[#C1FF72] text-black px-7 font-bold">
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-16 pt-8 text-center text-white/40">
          Planto © All Rights Reserved
        </div>
      </Container>
    </footer>
  );
}
