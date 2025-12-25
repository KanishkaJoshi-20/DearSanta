const Snowfall = () => {
  const snowflakes = Array.from({ length: 50 });

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-50">
      {snowflakes.map((_, i) => (
        <span
          key={i}
          className="snowflake"
          style={{
            left: `${Math.random() * 100}vw`,
            animationDuration: `${5 + Math.random() * 10}s`,
            animationDelay: `${Math.random() * 5}s`,
            opacity: Math.random(),
            transform: `scale(${Math.random()})`,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
};

export default Snowfall;
