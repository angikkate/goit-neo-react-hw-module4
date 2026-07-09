import { RotateLoader } from 'react-spinners';
import css from './Loader.module.css';

const Loader = () => {
  return (
    <div className={css.loader}>
      <RotateLoader color="#2196f3" />
    </div>
  );
};

export default Loader;