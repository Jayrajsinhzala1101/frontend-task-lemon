import Container from "../common/Container";

import logo from "../../assets/logo-icon.png";
import searchIcon from "../../assets/search-icon.png";
import bagIcon from "../../assets/shopping-bag-icon.png";

export default function Navbar() {
  return (
    <header
      className="
        sticky
        top-0
        z-50
        backdrop-blur-xl
        bg-black/10
        border-b
        border-white/5
      "
    >
      <Container className="h-24 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={logo} alt="logo" className="w-10 object-contain" />

          <h1 className="text-3xl font-bold">Planto.</h1>
        </div>

        <nav className="hidden lg:flex items-center gap-14 text-white/80">
          <a href="#">Home</a>
          <a href="#">Plant Type's</a>
          <a href="#">More</a>
          <a href="#">Contact</a>
        </nav>

        <div className="flex items-center gap-5">
          <img src={searchIcon} alt="" className="w-5 cursor-pointer" />

          <img src={bagIcon} alt="" className="w-5 cursor-pointer" />
        </div>
      </Container>
    </header>
  );
}
