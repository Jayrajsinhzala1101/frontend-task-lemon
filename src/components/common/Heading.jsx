export default function Heading({ title }) {
  return (
    <div className="flex justify-center mb-20">
      <h2
        className="
          text-[42px]
          md:text-[56px]
          font-black
          leading-[100%]
          tracking-[-2px]
          text-center
        "
      >
        {title}
      </h2>
    </div>
  );
}
