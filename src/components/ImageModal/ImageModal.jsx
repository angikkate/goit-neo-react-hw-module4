import Modal from 'react-modal';
import css from './ImageModal.module.css';

Modal.setAppElement('#root');

const ImageModal = ({ isOpen, onClose, imageInfo }) => {
 
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      className={css.modal}
      overlayClassName={css.overlay}
      shouldCloseOnEsc
      shouldCloseOnOverlayClick 
    >
      {imageInfo && (
        <div className={css.content}>
          <img src={imageInfo.urls.regular} alt={imageInfo.alt_description} className={css.image} />
          <div className={css.info}>
            <p><strong>Author:</strong> {imageInfo.user.name}</p>
            <p><strong>Likes:</strong> {imageInfo.likes}</p>
            {(imageInfo.description || imageInfo.alt_description) && (
              <p><strong>Description:</strong> {imageInfo.description || imageInfo.alt_description}</p>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
};

export default ImageModal;