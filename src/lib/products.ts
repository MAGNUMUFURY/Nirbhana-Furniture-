function photoPath(productId: string, number: number) {
  const fileNumber = String(number).padStart(2, "0");
  return `/images/products/${productId}/${productId}-${fileNumber}.png`;
}

export const products = [
  {
    id: "dining-table",
    name: "Dining Table",
    category: "Dining Room",
    material: "Teak wood",
    finishing : "Natural oil",
    description: "A gathering place for everyday meals and family occasions.",
    image: photoPath("dining-table", 1),
    imageAlt: "Teak dining table with a rectangular top and tapered legs",
    gallery: [2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => ({
      src: photoPath("dining-table", number),
      alt: `Teak dining table, view ${number}`,
    })),
  },
  {
    id: "lounge-chair",
    name: "Lounge Chair",
    category: "Living Room",
    material: "Teak wood",
    finishing : "Natural oil",
    description: "A comfortable corner for reading, resting, and slowing down.",
    image: photoPath("lounge-chair", 1),
    imageAlt: "Teak lounge chair with cream seat and back cushions",
    gallery: [2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => ({
      src: photoPath("lounge-chair", number),
      alt: `Teak lounge chair, view ${number}`,
    })),
  },
  {
    id: "sideboard",
    name: "Sideboard",
    category: "Storage",
    material: "Teak wood",
    finishing : "Natural oil",
    description: "A place to keep tableware close and display favorite pieces.",
    image: photoPath("sideboard", 1),
    imageAlt: "Low teak sideboard with three cabinet doors",
    gallery: [2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => ({
      src: photoPath("sideboard", number),
      alt: `Teak sideboard, view ${number}`,
    }
    ))
  },

   {
    id: "coffe-table",
    name: "nakas",
    category: "Storage",
    material: "Teak wood",
    finishing : "Natural oil",
    description: "A place to keep tableware close and display favorite pieces.",
    image: photoPath("coffe-table", 1),
    imageAlt: "Low teak coffe table with three cabinet doors",
    gallery: [2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => ({
      src: photoPath("coffe-table", number),
      alt: `Teak coffe table, view ${number}`,
    }
    ))
  },
  {
   id: "coffe-table",
    name: "nakas",
    category: "Storage",
    material: "Teak wood",
    finishing : "Natural oil",
    description: "A place to keep tableware close and display favorite pieces.",
    image: photoPath("coffe-table", 1),
    imageAlt: "Low teak coffe table with three cabinet doors",
    gallery: [2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => ({
      src: photoPath("coffe-table", number),
      alt: `Teak coffe table, view ${number}`,
    }
    ))
  },
  {
   id: "coffe-table",
    name: "nakas",
    category: "Storage",
    material: "Teak wood",
    finishing : "Natural oil",
    description: "A place to keep tableware close and display favorite pieces.",
    image: photoPath("coffe-table", 1),
    imageAlt: "Low teak coffe table with three cabinet doors",
    gallery: [2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => ({
      src: photoPath("coffe-table", number),
      alt: `Teak coffe table, view ${number}`,
    }
    ))
  },
{
   id: "coffe-table",
    name: "nakas",
    category: "Storage",
    material: "Teak wood",
    finishing : "Natural oil",
    description: "A place to keep tableware close and display favorite pieces.",
    image: photoPath("coffe-table", 1),
    imageAlt: "Low teak coffe table with three cabinet doors",
    gallery: [2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => ({
      src: photoPath("coffe-table", number),
      alt: `Teak coffe table, view ${number}`,
    }
    ))
  },
{
   id: "coffe-table",
    name: "nakas",
    category: "Storage",
    material: "Teak wood",
    finishing : "Natural oil",
    description: "A place to keep tableware close and display favorite pieces.",
    image: photoPath("coffe-table", 1),
    imageAlt: "Low teak coffe table with three cabinet doors",
    gallery: [2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => ({
      src: photoPath("coffe-table", number),
      alt: `Teak coffe table, view ${number}`,
    }
    ))
  },
{
   id: "coffe-table",
    name: "nakas",
    category: "Storage",
    material: "Teak wood",
    finishing : "Natural oil",
    description: "A place to keep tableware close and display favorite pieces.",
    image: photoPath("coffe-table", 1),
    imageAlt: "Low teak coffe table with three cabinet doors",
    gallery: [2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => ({
      src: photoPath("coffe-table", number),
      alt: `Teak coffe table, view ${number}`,
    }
    ))
  },
{
   id: "coffe-table",
    name: "nakas",
    category: "Storage",
    material: "Teak wood",
    finishing : "Natural oil",
    description: "A place to keep tableware close and display favorite pieces.",
    image: photoPath("coffe-table", 1),
    imageAlt: "Low teak coffe table with three cabinet doors",
    gallery: [2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => ({
      src: photoPath("coffe-table", number),
      alt: `Teak coffe table, view ${number}`,
    }
    ))
  },
{
   id: "coffe-table",
    name: "nakas",
    category: "Storage",
    material: "Teak wood",
    finishing : "Natural oil",
    description: "A place to keep tableware close and display favorite pieces.",
    image: photoPath("coffe-table", 1),
    imageAlt: "Low teak coffe table with three cabinet doors",
    gallery: [2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => ({
      src: photoPath("coffe-table", number),
      alt: `Teak coffe table, view ${number}`,
    }
    ))
  },
{
   id: "coffe-table",
    name: "nakas",
    category: "Storage",
    material: "Teak wood",
    finishing : "Natural oil",
    description: "A place to keep tableware close and display favorite pieces.",
    image: photoPath("coffe-table", 1),
    imageAlt: "Low teak coffe table with three cabinet doors",
    gallery: [2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => ({
      src: photoPath("coffe-table", number),
      alt: `Teak coffe table, view ${number}`,
    }
    ))
  },
{
   id: "coffe-table",
    name: "nakas",
    category: "Storage",
    material: "Teak wood",
    finishing : "Natural oil",
    description: "A place to keep tableware close and display favorite pieces.",
    image: photoPath("coffe-table", 1),
    imageAlt: "Low teak coffe table with three cabinet doors",
    gallery: [2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => ({
      src: photoPath("coffe-table", number),
      alt: `Teak coffe table, view ${number}`,
    }
    ))
  },
{
   id: "coffe-table",
    name: "nakas",
    category: "Storage",
    material: "Teak wood",
    finishing : "Natural oil",
    description: "A place to keep tableware close and display favorite pieces.",
    image: photoPath("coffe-table", 1),
    imageAlt: "Low teak coffe table with three cabinet doors",
    gallery: [2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => ({
      src: photoPath("coffe-table", number),
      alt: `Teak coffe table, view ${number}`,
    }
    ))
  },
  {
    id : "coffe-table",
    name: "nakas",
    category: "Storage",
    material: "Teak wood",
    finishing : "Natural oil",
    description: "A place to keep tableware close and display favorite pieces.",
    image: photoPath("coffe-table", 1),
    imageAlt: "Low teak coffe table with three cabinet doors",
    gallery: [2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => ({
      src: photoPath("coffe-table", number),
      alt: `Teak coffe table, view ${number}`,
    }
    ))
  }
];

 
    
  