interface CarSilhouetteProps {
  className?: string;
}

const CarSilhouette = ({ className = '' }: CarSilhouetteProps) => (
  <svg viewBox="0 0 200 80" fill="none" className={className} aria-hidden="true">
    <path
      d="M10 55 C10 45 20 40 35 40 L55 25 C60 20 68 17 78 17 L128 17 C140 17 149 22 157 32 L176 40 C186 42 191 48 191 55 L191 58 L10 58 Z"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <circle cx="55" cy="60" r="12" stroke="currentColor" strokeWidth="3" />
    <circle cx="150" cy="60" r="12" stroke="currentColor" strokeWidth="3" />
  </svg>
);

export default CarSilhouette;
