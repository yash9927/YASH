export default function Section({ children, className = '', bg = 'white', id }) {
  const bgClass = bg === 'white' ? 'bg-white' : 'bg-vertex-bg';
  
  return (
    <section id={id} className={`py-16 md:py-24 ${bgClass} ${className}`}>
      <div className="container mx-auto px-6 max-w-7xl">
        {children}
      </div>
    </section>
  );
}
