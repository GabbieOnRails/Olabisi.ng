interface SectionLabelProps {
  text: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionLabel({ text, centered = true, light = false }: SectionLabelProps) {
  return (
    <p
      className={`font-sans uppercase ${centered ? 'text-center' : ''}`}
      style={{
        fontSize: 11,
        letterSpacing: '0.2em',
        color: light ? '#C9A96E' : '#C9A96E',
        marginBottom: 16,
      }}
    >
      {text}
    </p>
  );
}
