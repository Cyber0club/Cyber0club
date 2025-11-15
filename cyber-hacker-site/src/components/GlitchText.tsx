interface GlitchTextProps {
  text: string;
  className?: string;
}

const GlitchText = ({ text, className = '' }: GlitchTextProps) => {
  return (
    <h1
      className={`glitch-text relative ${className}`}
      data-text={text}
    >
      {text}
    </h1>
  );
};

export default GlitchText;
