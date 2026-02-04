import { BusinessInfo, MenuItem, OperatingHours, Review } from './types';

export const BUSINESS_INFO: BusinessInfo = {
  name: "Pie In the Sky",
  address: "223 Seward St",
  city: "Juneau",
  state: "AK",
  zip: "99801",
  phone: "(907) 523-9135",
  phoneSecondary: "(907) 523-9133",
  yearsInBusiness: 17,
  website: "http://pieintheskyak.localsearch.com",
  description: "A beloved local bakery and cafe located in Downtown Juneau. We specialize in comforting classics, savory delights, and sweet treats."
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'm1',
    name: "Buche De Noel (Yule Log)",
    description: "Our signature holiday sponge cake roll, filled with rich buttercream and covered in chocolate ganache to resemble a yule log.",
    price: "$45.00",
    image: "https://loremflickr.com/600/400/chocolate,cake,log?random=1",
    category: 'Dessert'
  },
  {
    id: 'm2',
    name: "Classic Quiche",
    description: "Flaky buttery crust filled with a savory egg custard, cheese, and fresh seasonal vegetables.",
    price: "$12.50",
    image: "https://loremflickr.com/600/400/quiche,food?random=2",
    category: 'Main'
  },
  {
    id: 'm3',
    name: "Smoked Alaskan King Salmon Wedge",
    description: "A generous wedge of premium locally smoked King Salmon. A true taste of Alaska.",
    price: "$24.00",
    image: "https://loremflickr.com/600/400/smoked,salmon,food?random=3",
    category: 'Specialty'
  },
  {
    id: 'm4',
    name: "Fresh Berry Tart",
    description: "Seasonal berries atop a vanilla pastry cream in a sweet crust shell.",
    price: "$8.75",
    image: "https://loremflickr.com/600/400/fruit,tart,berry?random=4",
    category: 'Dessert'
  },
  {
    id: 'm5',
    name: "Sourdough Bread Bowl",
    description: "Freshly baked sourdough hollowed out and filled with the soup of the day.",
    price: "$14.00",
    image: "https://loremflickr.com/600/400/soup,bread?random=5",
    category: 'Main'
  }
];

export const HOURS: OperatingHours[] = [
  { day: "Monday", hours: "9:00 am - 4:00 pm" },
  { day: "Tuesday", hours: "9:00 am - 4:00 pm" },
  { day: "Wednesday", hours: "9:00 am - 4:00 pm" },
  { day: "Thursday", hours: "9:00 am - 4:00 pm" },
  { day: "Friday", hours: "9:00 am - 4:00 pm" },
  { day: "Saturday", hours: "Closed" },
  { day: "Sunday", hours: "Closed" },
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 1,
    author: "Sarah J.",
    rating: 5,
    text: "First-class! The Yule Log is absolutely to die for. A gem in Downtown Juneau.",
    date: "2 weeks ago"
  },
  {
    id: 2,
    author: "Mike T.",
    rating: 4,
    text: "Great spot for a quick lunch. The salmon was fresh and the atmosphere is very cozy.",
    date: "1 month ago"
  }
];