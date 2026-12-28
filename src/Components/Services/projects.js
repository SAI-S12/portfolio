/*
  All project information lives here.
  The Projects page shows a card for each one, and /projects/<slug> shows its details page.
  To add a project: copy one block, change the text and pictures, and give it a new slug.
*/
import shopper from "../../assets/shopper.jpg";
import shopperOffers from "../../assets/shopper-offers.jpg";
import shopperCollection from "../../assets/shopper-collection.jpg";
import jaiBhavani from "../../assets/jaibhavani.jpg";
import jaiBhavaniWhy from "../../assets/jaibhavani-why.jpg";
import jaiBhavaniServices from "../../assets/jaibhavani-services.jpg";
import foodeater from "../../assets/foodeater.jpg";
import foodeaterMenu from "../../assets/foodeater-menu.jpg";
import foodeaterDishes from "../../assets/foodeater-dishes.jpg";

const projects = [
  {
    slug: "shopper",
    title: "Shopper – E-commerce Website",
    type: "E-commerce website",
    link: "https://shopperservice.netlify.app",
    cover: shopper,
    summary:
      "An online clothing store for men, women and kids, with a product collection, latest arrivals, best sellers, search, a shopping cart and sign-in.",
    overview: [
      "Shopper is an online store for everyday clothing. The home page opens with a large \"Latest Arrivals\" banner, then today's offers, the latest collection and the best sellers, each shown as a grid of products with their prices.",
      "Visitors can move between separate pages for the collection, a single product, the cart and signing in, without the page reloading.",
    ],
    features: [
      "Hero banner for the new season with a Shop now button",
      "Today's offers: 50% off banners with a countdown timer",
      "Latest collection and best seller product grids with prices",
      "Separate pages for the collection, product details, cart and sign in",
      "Search and a cart counter in the header",
      "Easy exchange, 7-day return and customer support highlights",
      "Newsletter sign-up with a 20% off offer",
    ],
    pages: ["Home", "Collection", "Product", "Cart", "Sign in", "About", "Contact"],
    tech: ["React", "Vite", "React Router", "React Context", "Axios"],
    gallery: [
      { src: shopperOffers, caption: "Today's offers with countdown timers" },
      { src: shopperCollection, caption: "Latest collection product grid" },
    ],
  },
  {
    slug: "jai-bhavani",
    title: "Jai Bhavani Housekeeping Works",
    type: "Company website",
    link: "https://jaibhavani-facility-services.netlify.app/",
    cover: jaiBhavani,
    summary:
      "A website for a housekeeping and facility management company in Hyderabad, showing its services, staff, machinery and materials, with a quote request form. Built with React and Vite.",
    overview: [
      "Jai Bhavani Housekeeping Works provides housekeeping staff and facility maintenance to schools, colleges, hospitals, offices and hostels in Hyderabad. The website explains, on one page, what one monthly contract includes: the people, the materials and the machines.",
      "It is built to win new clients: clear call and site-visit buttons at the top, the education groups the company already works with, and a quote request form at the end.",
    ],
    features: [
      "One-page layout with a menu that jumps to each section",
      "Call and \"Request a site visit\" buttons at the top",
      "\"Trusted by\" section with the education groups it serves",
      "Why institutions choose us: six reasons in cards",
      "Full list of cleaning services and the kinds of sites covered",
      "Staff roles explained, from supervisor to garden staff",
      "Machinery, materials and quality standards sections",
      "Quote request form",
    ],
    pages: ["Services", "Staff", "Machinery", "Materials", "Standards", "Contact"],
    tech: ["React", "Vite"],
    gallery: [
      { src: jaiBhavaniWhy, caption: "Why institutions choose us" },
      { src: jaiBhavaniServices, caption: "About the company and its services" },
    ],
  },
  {
    slug: "foodeater",
    title: "Foodeater – Food Ordering Website",
    type: "Food ordering website",
    link: "https://foodeaterapp.netlify.app",
    cover: foodeater,
    summary:
      "A food delivery website where you can browse the menu by category, such as salads, rolls, cakes and pasta, see prices and add dishes to a cart.",
    overview: [
      "Foodeater is a food ordering website. Visitors pick a category from the menu, such as salads, rolls, desserts, sandwiches, cakes, pure veg, pasta or noodles, and the list of dishes updates to match.",
      "Each dish has a photo, a rating, a short description, a price and a + button to add it to the cart.",
    ],
    features: [
      "Hero banner with a View menu button",
      "Menu filter by category: tap a category to see its dishes, tap again to see all",
      "32 dishes, each with photo, rating, description and price",
      "Add to cart with the + button on each dish",
      "Cart page and sign-in",
      "Mobile app download section",
    ],
    pages: ["Home", "Menu", "Mobile app", "Contact us", "Cart"],
    tech: ["React", "React Router", "React Context"],
    gallery: [
      { src: foodeaterMenu, caption: "Menu categories and top dishes" },
      { src: foodeaterDishes, caption: "Dish cards with prices and add-to-cart" },
    ],
  },
];

export default projects;
