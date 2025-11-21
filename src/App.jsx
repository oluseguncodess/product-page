import { useState } from 'react';
import Header from './components/Header';
import ImageSelector from './components/ImageSelector';
import ProductDescription from './components/ProductDescription';
import StoreProvider from './contexts/StoreProvider';
import ProductModal from './components/ProductModal';
import Previous from './assets/images/icon-previous.svg?react';
import Next from './assets/images/icon-next.svg?react';
import ProductModalComponent from './components/ProductModalComponent';

function App() {
  const [open, setOpen] = useState(false);

  function handleOpenModal() {
    setOpen((open) => !open);
  }

  return (
    <StoreProvider>
      <ProductModal active={open}>
        <ProductModalComponent Click={handleOpenModal}/>
      </ProductModal>
      <div className='font-display mx-auto relative bg-white h-screen'>
        <Header />
        <div className='flex md:justify-between md:flex-row flex-col w-full max-w-[1000px] mx-auto gap-5'>
          <ImageSelector Click={handleOpenModal} />
          <ProductDescription />
        </div>
      </div>
    </StoreProvider>
  );
}

export default App;
