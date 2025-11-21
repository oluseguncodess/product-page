import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

export default function ProductModal({ active, children, onClose }) {
  const dialog = useRef();

  useEffect(() => {
    if (active) {
      dialog.current.showModal();
    } else {
      dialog.current.close();
    }
  }, [active]);

  return createPortal(
    <dialog className='bg-transparent w-full h-screen mx-auto justify-center items-center outline-none border-none backdrop:bg-dark-blue/70 hidden md:flex' ref={dialog} onClose={onClose}>
      {active ? children : null}
    </dialog>,
    document.getElementById('modal')
  );
}
