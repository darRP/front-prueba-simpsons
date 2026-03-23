import { Link } from 'react-router-dom';
import { cdnImageUrl, type CdnImageSize } from '../utils/cdnImageUrl';

interface Props {
  to: string;
  title: string;
  subtitle: string;
  image: string;
  imageSize?: CdnImageSize;
}

export function CardItem({ to, title, subtitle, image, imageSize = 200 }: Props) {
  return (
    <Link className="card" to={to}>
      <img src={cdnImageUrl(image, imageSize)} alt={title} loading="lazy" decoding="async" />
      <div className="card-body">
        <h3>{title}</h3>
        <p className="card-subtitle">{subtitle}</p>
      </div>
    </Link>
  );
}
