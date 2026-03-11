// src/components/Modal.tsx

import { createPortal } from "react-dom";
import css from "./Modal.module.css";

interface ModalProps {
  onClose: () => void;
}

// ! ЗАКРИТТЯ ПО ФОНУ

export default function Modal({ onClose }: ModalProps) {
  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return createPortal(
    <div
      className={css.backdrop}
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
    >
      <div className={css.modal}>
        <button
          className={css.closeButton}
          onClick={onClose}
          aria-label="Close modal"
        >
          &times;
        </button>

        <h2>Modal Title</h2>
        <p>This is some content inside the modal.</p>
      </div>
    </div>,
    document.body,
  );
}

// ! ЗАКРИТТЯ ПО ESCAPE

// export default function Modal({ onClose }: ModalProps) {
//   const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
//     if (event.target === event.currentTarget) {
//       onClose();
//     }
//   };

// useEffect(() => {
// 	const handleKeyDown = (e: KeyboardEvent) => {
// 	  if (e.key === "Escape") {
// 	    onClose();
// 	  }
// 	};

// 	document.addEventListener("keydown", handleKeyDown);
// 	document.body.style.overflow = "hidden";

// 	return () => {
// 	  document.removeEventListener("keydown", handleKeyDown);
// 	  document.body.style.overflow = "";
// 	};
// }, [onClose]);

//   return createPortal(
//     <div
//       className={css.backdrop}
//       onClick={handleBackdropClick}
//       role="dialog"
//       aria-modal="true"
//     >
//       <div className={css.modal}>
//         <button
//           className={css.closeButton}
//           onClick={onClose}
//           aria-label="Close modal"
//         >
//           &times;
//         </button>

//         <h2>Modal Title</h2>
//         <p>This is some content inside the modal.</p>
//       </div>
//     </div>,
//     document.body,
//   );
// }

// ! ВИКОРИСТАННЯ CHILDREN ДЛЯ РЕНДЕРУ ВМІСТУ

// interface ModalProps {
//   children: React.ReactNode;
// }

// src/components/Modal.tsx

// import { createPortal } from 'react-dom';
// import css from './Modal.module.css';

// interface ModalProps {
//  onClose: () => void;
//? Додаємо пропс children і типізуємо його
//  children: React.ReactNode;
// }

// export default function Modal({ onClose, children }: ModalProps) {
//   /* Решта коду */
//  return createPortal(
//  <div
//  className={css.backdrop}
//  onClick={handleBackdropClick}
//  role="dialog"
//  aria-modal="true"
//  >
//  <div className={css.modal}>
//  <button className={css.closeButton} onClick={onClose} aria-label="Close modal">
//  &times;
//  </button>
//?  {/ Тут рендериться переданий вміст із пропса children */}
//  {children}
//  </div>
//  </div>,
//  document.body
// );
// }

// import { useState } from "react";
// import Modal from "./Modal";

// export default function App() {
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const openModal = () => setIsModalOpen(true);

//   const closeModal = () => setIsModalOpen(false);

//   return (
//     <div>
//        <h1>Main content of the page</h1>{" "}
//       <button onClick={openModal}>Open modal</button>{" "}
//       {isModalOpen && (
//         <Modal onClose={closeModal}>
//           <h2>Custom Modal Content</h2>  {" "}
//           <p>This is a reusable modal with dynamic content.</p>  {" "}
//         </Modal>
//       )}
//      {" "}
//     </div>
//   );
// }
