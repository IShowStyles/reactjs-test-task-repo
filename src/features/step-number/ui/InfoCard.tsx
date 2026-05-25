import './InfoCard.css';

interface InfoCardProps {
  icon?: string;
  title: string;
  description: string;
}

export function InfoCard({ icon = '⚡', title, description }: InfoCardProps) {
  return (
    <div className="info-card">
      <span className="info-card__icon" role="img" aria-hidden="true">{icon}</span>
      <div className="info-card__body">
        <p className="info-card__title">{title}</p>
        <p className="info-card__description">{description}</p>
      </div>
    </div>
  );
}
