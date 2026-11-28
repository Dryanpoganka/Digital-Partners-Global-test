interface ICardData {
  img: {
    desktop: "";
    tablet: "";
    mobile: "";
  };
  imgAlt: string;

  name: string;
  floor: string;
  rooms: string;
  size: string;
  info: string;
  price: string;
  priceSale: string;

  link: string;
}

export { ICardData };
