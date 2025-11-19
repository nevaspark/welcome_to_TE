import { useState } from "react";

const GenericBlock = ({ mouseEnterCallbak, children }) => {
  const [isActive, setActive] = useState(false);

  const mouseEnterHandler = () => {
    setActive(true);
    mouseEnterCallbak();
  };

  return (
    <div onMouseEnter={mouseEnterHandler} className={isActive ? "active" : ""}>
      {children}
    </div>
  );
};

export const Block1 = ({ mouseEnterCallbak, imgSrc, imgAlt }) => (
  <GenericBlock mouseEnterCallbak={mouseEnterCallbak}>
    <img src={imgSrc} alt={imgAlt} />
  </GenericBlock>
);

export const Block2 = ({ mouseEnterCallbak, content }) => (
  <GenericBlock mouseEnterCallbak={mouseEnterCallbak}>
    <p>{content}</p>
  </GenericBlock>
);

export const Block3 = ({ mouseEnterCallbak, userData }) => (
  <GenericBlock mouseEnterCallbak={mouseEnterCallbak}>
    <address>
      country: {userData.country}, street: {userData.street}
    </address>
  </GenericBlock>
);
