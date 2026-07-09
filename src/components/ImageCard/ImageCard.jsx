import css from './ImageCard.module.css';

const ImageCard = ({ item, onImageClick }) => {
  const { urls, alt_description} = item;

  return (
    <img className={css.image} 
      src={urls.small} 
      alt={alt_description} 
      onClick={() => onImageClick(item)}/>
  );
};

export default ImageCard;