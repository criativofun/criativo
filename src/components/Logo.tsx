import logo from "@/assets/brand/logo-horizontal.webp";

const sizes = {
  small: "h-12 md:h-14",
  default: "h-14 md:h-16",
  large: "h-20 md:h-24",
};

const Logo = ({ size = "default" }: { size?: keyof typeof sizes }) => (
  <img src={logo} alt="crIAtivo" className={`${sizes[size]} w-auto select-none`} draggable={false} />
);

export default Logo;
