import useInView from "../../hooks/useInView";

export default function Section({ children, id, className = "" }) {
  const [ref, visible] = useInView();

  return (
    <section
      id={id}
      ref={ref}
      className={`
        transition-all duration-700 ease-out
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
        ${className}
      `}
    >
      {children}
    </section>
  );
}