import React from 'react';
import Header from '@/components/Header';
import BundleCard from '@/components/BundleCard';
import CategoryCard from '@/components/CategoryCard';
import TopSellingCard from '@/components/TopSellingCard';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';
import FertilizerCard from '@/components/FertilizerCard';

export default function Home() {
  const bundles = [
    {
      id: 'bundle-1',
      title: 'Best Seller Large Plants Bundle',
      price: '1050',
      image: 'https://greensouq.ae/cdn/shop/files/bestseller-plants-bundle-areca-palm-11-12m-monstera-deliciosa-10-13m-strelizia-nicolai-10-13m-in-white-ceramic-pot-9500148.jpg?v=1764231276&width=800',
    },
    {
      id: 'bundle-2',
      title: 'Home Decorator Bundle',
      price: '799',
      image: 'https://greensouq.ae/cdn/shop/files/home-decorator-plant-bundle-2783641.webp?v=1761852818&width=800',
    },
    {
      id: 'bundle-3',
      title: 'Urban Jungle Bundle',
      price: '725',
      image: 'https://greensouq.ae/cdn/shop/files/urban-jungle-plants-bundle-in-white-ceramics-pot-monstera-deliciosa-70-90cm-ficus-elastica-80-100cm-dracaena-marginata-90-100cm-9738474.jpg?v=1761543214&width=800',
    },
  ];

  const categories = [
    { id: 1, title: 'Plant Bundles', image: 'https://greensouq.ae/cdn/shop/collections/plant-bundles-2763766_330x323.png?v=1761678200' },
    { id: 2, title: 'Seasonal Flowering Plants', image: 'https://greensouq.ae/cdn/shop/collections/seasonal-flowering-plants-1999444_323x323.jpg?v=1761635420' },
    { id: 3, title: 'Beautiful Indoor Plants', image: 'https://greensouq.ae/cdn/shop/collections/indoor-plants-4002788_323x323.jpg?v=1763033460' },
    { id: 4, title: 'Soil and Fertilizers', image: 'https://greensouq.ae/cdn/shop/files/vermi-tea-organic-liquid-plant-fertilizer-3791963_323x323.jpg?v=1763548176' },
    { id: 5, title: 'Boxed Greenery', image: 'https://greensouq.ae/cdn/shop/collections/boxed-greenery-7691603_323x323.jpg?v=1762510523' },
    { id: 6, title: 'Gardening Pots', image: 'https://greensouq.ae/cdn/shop/files/modern-fiber-reinforced-plastic-pot-frp-dia-46cm-x-height-x-46cm-all-colors-7663475_323x324.jpg?v=1763673207' },
    { id: 7, title: 'Herbs and Vegetables Plants', image: 'https://greensouq.ae/cdn/shop/collections/herbs-and-vegetables-7495223_332x323.webp?v=1762847125' },
    { id: 8, title: 'Outdoor Plants', image: 'https://greensouq.ae/cdn/shop/collections/outdoor-plants-6547462_323x323.jpg?v=1759990487' },
  ];

  const topSelling = [
    { id: 'indoor-1', title: 'Nephrolepis exaltata "Green Lady", Boston Fern', price: 'Dhs. 45.00 - Dhs. 165.00', image: 'https://greensouq.ae/cdn/shop/files/nephrolepis-exaltata-green-lady-boston-fern-or-sword-fern-8544382.jpg?v=1761072412&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/nephrolepis-exaltata-green-lady-boston-fern-or-sword-fern-7830823_138x138.png?v=1763155092', isSale: false },
    { id: 'indoor-2', title: 'Peace Lily or Spathiphyllum', price: 'Dhs. 30.00 - Dhs. 350.00', originalPrice: 'Dhs. 60.00 - Dhs. 650.00', image: 'https://greensouq.ae/cdn/shop/files/peace-lily-or-spathiphyllum-or-znbk-alslam-7266665.jpg?v=1763910108&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/peace-lily-or-spathiphyllum-or-znbk-alslam-4945192.png?v=1763910108&width=180', isSale: true },
    { id: 'indoor-3', title: 'Asplenium Nidus or Bird\'s Nest Fern', price: 'Dhs. 55.00 - Dhs. 90.00', originalPrice: 'Dhs. 200.00 - Dhs. 300.00', image: 'https://greensouq.ae/cdn/shop/files/asplenium-nidus-or-birds-nest-fern-50-60cm-spread-1968903.png?v=1762405469&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/asplenium-nidus-or-birds-nest-fern-50-60cm-spread-1270518.jpg?v=1761049871&width=180', isSale: true },
    { id: 'indoor-4', title: 'Chamaedorea Elegans, Parlour Palm', price: 'Dhs. 25.00 - Dhs. 45.00', image: 'https://greensouq.ae/cdn/shop/files/chamaedorea-elegans-parlour-palm-or-bamboo-palm-6099488.png?v=1761072418&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/chamaedorea-elegans-parlour-palm-or-bamboo-palm-4666480.webp?v=1761072417&width=180', isSale: false },
    { id: 'indoor-5', title: 'Pachira Aquatica twisted (Money Tree)', price: 'Dhs. 55.00 - Dhs. 88.00', originalPrice: 'Dhs. 65.00 - Dhs. 92.00', image: 'https://greensouq.ae/cdn/shop/files/pachira-aquatica-twisted-money-tree-30cm-2913551.png?v=1760984867&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/pachira-aquatica-money-tree-30cm-8349279.webp?v=1760971028&width=180', isSale: true },
    { id: 'indoor-6', title: 'Spider Plant or Air Plant', price: 'Dhs. 35.00 - Dhs. 55.00', originalPrice: 'Dhs. 60.00 - Dhs. 110.00', image: 'https://greensouq.ae/cdn/shop/files/spider-plant-or-air-plant-chlorophytum-comosum-variegatum-3877929.png?v=1763792398&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/spider-plant-or-air-plant-chlorophytum-comosum-variegatum-3877929.jpg?v=1763792398&width=180', isSale: true },
    { id: 'indoor-7', title: 'White Orchids 50-70cm', price: 'Dhs. 95.00 - Dhs. 145.00', image: 'https://greensouq.ae/cdn/shop/files/white-orchids-50-70cm-1589476.jpg?v=1761072410&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/white-orchids-50-70cm-4034968.jpg?v=1761034916&width=180', isSale: false },
    { id: 'indoor-8', title: 'Zamioculcas Zamiifolia, Zanzibar Gem', price: 'Dhs. 85.00', image: 'https://greensouq.ae/cdn/shop/files/zamioculcas-zamiifolia-zanzibar-gem-or-zz-plant-8006729.jpg?v=1764003153&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/zamioculcas-zamiifolia-zanzibar-gem-or-zz-plant-6039048.png?v=1763906597&width=180', isSale: false },
    { id: 'indoor-9', title: 'Opuntia Consolea in White Ceramic Pot', price: 'Dhs. 85.00', image: 'https://greensouq.ae/cdn/shop/files/opuntia-consolea-in-white-ceramic-pot-30-40cm-3521106.jpg?v=1762405581&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/opuntia-consolea-in-white-ceramic-pot-30-40cm-1727602.webp?v=1761157799&width=180', isSale: false },
    { id: 'indoor-10', title: 'Andreanum or The Flamingo Flower', price: 'Dhs. 45.00 - Dhs. 175.00', originalPrice: 'Dhs. 90.00 - Dhs. 350.00', image: 'https://greensouq.ae/cdn/shop/files/andreanum-or-the-flamingo-flower-5440200.png?v=1762461985&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/andreanum-or-the-flamingo-flower-4778845.jpg?v=1762405359&width=180', isSale: true },
  ];

  const topSellingOutdoor = [
    { id: 'outdoor-1', title: 'Bougainvillea Specimen "Single Head"', price: 'Dhs. 220.00 - Dhs. 3,800.00', image: 'https://greensouq.ae/cdn/shop/files/bougainvillea-specimen-single-head-6264324.png?v=1763484707&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/bougainvillea-specimen-single-head-8265064.webp?v=1763484810&width=180', isSale: false },
    { id: 'outdoor-2', title: 'Road Kill Cactus Console - Opuntia Consolea', price: 'Dhs. 30.00 - Dhs. 60.00', originalPrice: 'Dhs. 55.00 - Dhs. 125.00', image: 'https://greensouq.ae/cdn/shop/files/opuntia-consolea-road-kill-cactus-5342448.jpg?v=1761111276&width=800', hoverImage: 'https://greensouq.ae/cdn/shop/files/opuntia-consolea-road-kill-cactus-5342448.jpg?v=1761111276&width=800', isSale: true },
    { id: 'outdoor-3', title: 'Areca Palm 1.2-1.5m Outdoor In Fiber Glass Pot', price: 'Dhs. 550.00 - Dhs. 575.00', originalPrice: 'Dhs. 650.00 - Dhs. 950.00', image: 'https://greensouq.ae/cdn/shop/files/areca-palms-outdoor-in-fiber-glass-pot-grp70x30x30-9758079.jpg?v=1761886296&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/areca-palm-12-15m-outdoor-in-fiber-glass-pot-grp70x30x30-2246705.jpg?v=1761886296&width=180', isSale: true },
    { id: 'outdoor-4', title: 'Portulaca Grandiflora | Rose Moss | 9cm pot', price: 'Dhs. 9.00 - Dhs. 38.00', originalPrice: 'Dhs. 20.00 - Dhs. 52.00', image: 'https://greensouq.ae/cdn/shop/files/portulaca-grandiflora-rose-moss-9cm-pot-8741165.jpg?v=1756309459&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/portulaca-grandiflora-rose-moss-9cm-pot-4848780.jpg?v=1756309460&width=180', isSale: true },
    { id: 'outdoor-5', title: 'Bougainvillea Spectabilis "30 to 160cm" Dark Pink', price: 'Dhs. 14.00 - Dhs. 225.00', originalPrice: 'Dhs. 20.00 - Dhs. 225.00', image: 'https://greensouq.ae/cdn/shop/files/bougainvillea-spectabilis-30-to-160cm-dark-pinkl-5115485.png?v=1761854607&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/bougainvillea-spectabilis-30-to-160cm-dark-pink-9059658.webp?v=1758204414&width=180', isSale: true },
    { id: 'outdoor-6', title: 'Musa Paradisiaca Or Banana Tree "80cm-90cm"', price: 'Dhs. 90.00', image: 'https://greensouq.ae/cdn/shop/files/musa-paradisiaca-or-banana-tree-12m-25m-shjr-almoz-8769761.jpg?v=1758292769&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/musa-paradisiaca-or-banana-tree-12m-25m-shjr-almoz-4655205.jpg?v=1758292769&width=180', isSale: false },
    { id: 'outdoor-7', title: 'Vinca flowers 10 - 15cm', price: 'Dhs. 8.50 - Dhs. 34.00', image: 'https://greensouq.ae/cdn/shop/files/vinca-flowers-10-15cm-2261113.jpg?v=1756308670&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/vinca-flowers-10-15cm-5655922.jpg?v=1756308671&width=180', isSale: false },
    { id: 'outdoor-8', title: 'Arabian Jasmine Motia "Jasminum Sambac"', price: 'Dhs. 20.00 - Dhs. 95.00', originalPrice: 'Dhs. 20.00 - Dhs. 100.00', image: 'https://greensouq.ae/cdn/shop/files/arabian-jasmine-motia-jasminum-sambac-9384830.jpg?v=1756309363&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/arabian-jasmine-motia-jasminum-sambac-3756227.webp?v=1756309363&width=180', isSale: true },
    { id: 'outdoor-9', title: 'Mint Plant or Mentha', price: 'Dhs. 7.00 - Dhs. 10.00', originalPrice: 'Dhs. 15.00 - Dhs. 30.00', image: 'https://greensouq.ae/cdn/shop/files/mint-plant-or-mentha-9258354.png?v=1762461778&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/mint-plant-or-mentha-8948421.jpg?v=1762373747&width=180', isSale: true },
    { id: 'outdoor-10', title: 'Ocimum Tenuiflorum/Tulsi plant/Holy Basil', price: 'Dhs. 12.00 - Dhs. 40.00', originalPrice: 'Dhs. 40.00', image: 'https://greensouq.ae/cdn/shop/files/ocimum-tenuiflorumtulsi-plantholy-basil-9058238.jpg?v=1761333987&width=800', hoverImage: 'https://greensouq.ae/cdn/shop/files/ocimum-tenuiflorumtulsi-plantholy-basil-3298535.webp?v=1761327725&width=180', isSale: true },
  ];

  const newArrivals = [
    { id: 'new-1', title: 'Cute "Mom & Dad" Face Succulent Planters with Glasses (Set of 2) (Best as Gift)', price: 'Dhs. 75.00', image: 'https://greensouq.ae/cdn/shop/files/cute-mom-dad-face-succulent-planters-with-glasses-set-of-2-best-as-gift-4148611.jpg?v=1764365766&width=800', hoverImage: 'https://greensouq.ae/cdn/shop/files/cute-mom-dad-face-succulent-planters-with-glasses-set-of-2-best-as-gift-4148611.jpg?v=1764365766&width=800', isSale: false },
    { id: 'new-2', title: 'Majestic Duo White Orchid Arrangement (Suitable as Gift)', price: 'Dhs. 295.00', image: 'https://greensouq.ae/cdn/shop/files/majestic-duo-white-orchid-arrangement-suitable-as-gift-6554607.jpg?v=1764365765&width=800', hoverImage: 'https://greensouq.ae/cdn/shop/files/majestic-duo-white-orchid-arrangement-suitable-as-gift-6554607.jpg?v=1764365765&width=800', isSale: false },
    { id: 'new-3', title: 'Ceramic Planter/Pot Blue Glazed for Modern Home & Garden', price: 'Dhs. 150.00 - Dhs. 180.00', image: 'https://greensouq.ae/cdn/shop/files/ceramic-planterpot-blue-glazed-for-modern-home-garden-1732525.png?v=1764105967&width=800', hoverImage: 'https://greensouq.ae/cdn/shop/files/ceramic-planterpot-blue-glazed-for-modern-home-garden-1732525.png?v=1764105967&width=800', isSale: false },
    { id: 'new-4', title: 'ORGA STAR PLANIC RTU | Organic Fungicide for Plant Recovery (500ml)', price: 'Dhs. 65.00', originalPrice: 'Dhs. 95.00', image: 'https://greensouq.ae/cdn/shop/files/orga-star-planic-rtu-organic-fungicide-for-plant-recovery-500ml-7444921.jpg?v=1764019409&width=800', hoverImage: 'https://greensouq.ae/cdn/shop/files/orga-star-planic-rtu-organic-fungicide-for-plant-recovery-500ml-7444921.jpg?v=1764019409&width=800', isSale: true },
    { id: 'new-5', title: 'ORGA STAR RTU | Organic Plant Pest Control Spray (500ml)', price: 'Dhs. 65.00', originalPrice: 'Dhs. 95.00', image: 'https://greensouq.ae/cdn/shop/files/orga-star-planic-rtu-organic-fungicide-for-plant-recovery-500ml-2149049.jpg?v=1764019409&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/orga-star-planic-rtu-organic-fungicide-for-plant-recovery-500ml-2149049.jpg?v=1764019409&width=180', isSale: true },
    { id: 'new-6', title: 'Christmas Tree "Nordmann Fir" Europe Super Premium', price: 'Dhs. 400.00 - Dhs. 3,000.00', originalPrice: 'Dhs. 600.00 - Dhs. 7,500.00', image: 'https://greensouq.ae/cdn/shop/files/christmas-tree-nordmann-fir-europe-super-premium-1387318.png?v=1763675243&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/christmas-tree-nordmann-fir-europe-super-premium-1387318.png?v=1763675243&width=180', isSale: true },
    { id: 'new-7', title: 'Green Plastic Garden Twist Ties without Wire - Durable Reusable Plant Support & General Purpose Fastener(3mm x 50M)', price: 'Dhs. 40.00', image: 'https://greensouq.ae/cdn/shop/files/1.jpg?v=1763637951&width=800', hoverImage: 'https://greensouq.ae/cdn/shop/files/1.jpg?v=1763637951&width=800', isSale: false },
    { id: 'new-8', title: 'Green Plastic Garden Twist Ties with Wire - Durable Reusable Plant Support & General Purpose Fastener(4mm x 50M)', price: 'Dhs. 80.00', image: 'https://greensouq.ae/cdn/shop/files/1.jpg?v=1763637951&width=800', hoverImage: 'https://greensouq.ae/cdn/shop/files/1.jpg?v=1763637951&width=800', isSale: false },
    { id: 'new-9', title: 'Modern Fiber Reinforced Plastic Pot | FRP (Dia 46cm x Height x 46cm)- All Colors', price: 'Dhs. 150.00', originalPrice: 'Dhs. 599.00', image: 'https://greensouq.ae/cdn/shop/files/modern-fiber-reinforced-plastic-pot-frp-dia-46cm-x-height-x-46cm-all-colors-7663475.jpg?v=1763673207&width=800', hoverImage: 'https://greensouq.ae/cdn/shop/files/modern-fiber-reinforced-plastic-pot-frp-dia-46cm-x-height-x-46cm-all-colors-7663475.jpg?v=1763673207&width=800', isSale: true },
    { id: 'new-10', title: 'Carving Kit/Tool/Cutting Tool', price: 'Dhs. 20.00', originalPrice: 'Dhs. 30.00', image: 'https://greensouq.ae/cdn/shop/files/carving-kit-4547002.jpg?v=1757953064&width=800', hoverImage: 'https://greensouq.ae/cdn/shop/files/carving-kit-4547002.jpg?v=1757953064&width=800', isSale: true },
  ];

  const gardeningAccessories = [
    { id: 'acc-1', title: 'Watering Can 5liters and 12 liters', price: 'Dhs. 25.00 - Dhs. 45.00', originalPrice: 'Dhs. 40.00 - Dhs. 60.00', image: 'https://greensouq.ae/cdn/shop/files/watering-can-5liters-and-12-liters-6615957.jpg?v=1756305201&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/watering-can-5liters-and-12-liters-9575308.jpg?v=1756305202&width=180', isSale: true },
    { id: 'acc-2', title: '3 Piece Set Gardening Hand Tools', price: 'Dhs. 45.00', image: 'https://greensouq.ae/cdn/shop/files/3-piece-set-gardening-hand-tools-9975950.jpg?v=1756305201&width=800', hoverImage: 'https://greensouq.ae/cdn/shop/files/3-piece-set-gardening-hand-tools-9975950.jpg?v=1756305201&width=800', isSale: false },
    { id: 'acc-3', title: 'Garden Bamboo Reed Privacy Fence, durable outdoor privacy, balcony privacy fence, boundry privacy fence', price: 'Dhs. 145.00 - Dhs. 320.00', originalPrice: 'Dhs. 195.00 - Dhs. 395.00', image: 'https://greensouq.ae/cdn/shop/files/garden-bamboo-reed-privacy-fence-durable-outdoor-privacy-balcony-privacy-fence-boundry-privacy-fence-5809996.jpg?v=1756305134&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/garden-bamboo-reed-privacy-fence-durable-outdoor-privacy-balcony-privacy-fence-boundry-privacy-fence-3751510.jpg?v=1756305134&width=180', isSale: true },
    { id: 'acc-4', title: 'Garden Shade Net 73% with 6 Years Warranty "Made in Korea"', price: 'Dhs. 16.00 - Dhs. 1,160.00', originalPrice: 'Dhs. 20.00 - Dhs. 1,350.00', image: 'https://greensouq.ae/cdn/shop/files/garden-shade-net-73-with-6-years-warranty-made-in-korea-4918022.jpg?v=1756308669&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/garden-shade-net-73-with-6-years-warranty-made-in-korea-5888751.jpg?v=1756308669&width=180', isSale: true },
    { id: 'acc-5', title: 'Garden Gloves with Claws "Hands Protection, Garden Safety Gloves, Easy Seeding and Garden Works"', price: 'Dhs. 12.50', originalPrice: 'Dhs. 14.00', image: 'https://greensouq.ae/cdn/shop/files/garden-gloves-with-claws-hands-protection-garden-safety-gloves-easy-seeding-and-garden-works-4371406.jpg?v=1756305133&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/garden-gloves-with-claws-hands-protection-garden-safety-gloves-easy-seeding-and-garden-works-5564127.jpg?v=1756305133&width=180', isSale: true },
  ];

  const potsPlanters = [
    { id: 'pot-1', title: 'Rectangular Planter All Sizes/ GRP Pot Modern Durable Outdoor Planter Box', price: 'Dhs. 100.00 - Dhs. 785.00', originalPrice: 'Dhs. 120.00 - Dhs. 950.00', image: 'https://greensouq.ae/cdn/shop/files/rectangular-planter-all-sizes-grp-pot-modern-durable-outdoor-planter-box-3539378.png?v=1763587247&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/rectangular-grp-pot-different-sizes-modern-durable-outdoor-planter-box-4982615.jpg?v=1763486221&width=180', isSale: true },
    { id: 'pot-2', title: 'GRP Square Pot All Sizes', price: 'Dhs. 60.00 - Dhs. 1,700.00', originalPrice: 'Dhs. 80.00 - Dhs. 1,900.00', image: 'https://greensouq.ae/cdn/shop/files/grp-square-pot-all-sizes-1620678.png?v=1764020083&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/grp-square-pot-6031477.png?v=1763969429&width=180', isSale: true },
    { id: 'pot-3', title: 'GRP Round Flower Pot All Sizes/ GRP Planter', price: 'Dhs. 35.00 - Dhs. 2,920.00', image: 'https://greensouq.ae/cdn/shop/files/grp-round-flower-pot-all-sizes-grp-planter-7677095.png?v=1764019710&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/grp-round-flower-pot-all-sizes-grp-planter-6538291.png?v=1764019710&width=180', isSale: false },
    { id: 'pot-4', title: 'Modern Fiber Reinforced Plastic Pot | FRP (Dia 46cm x Height x 46cm)- All Colors', price: 'Dhs. 150.00', originalPrice: 'Dhs. 600.00', image: 'https://greensouq.ae/cdn/shop/files/modern-fiber-reinforced-plastic-pot-frp-dia-46cm-x-height-x-46cm-all-colors-7663475.jpg?v=1763673207&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/modern-fiber-reinforced-plastic-pot-frp-dia-46cm-x-height-x-46cm-all-colors-5721241.jpg?v=1763673208&width=180', isSale: true },
    { id: 'pot-5', title: 'Cubbies Round GRP Pot "Fiber glass"', price: 'Dhs. 165.00 - Dhs. 780.00', image: 'https://greensouq.ae/cdn/shop/files/cubbies-round-grp-pot-fiber-glass-1922304.jpg?v=1762372386&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/cubbies-round-grp-pot-fiber-glass-4860757.jpg?v=1762372386&width=180', isSale: false },
  ];

  const soilFertilisers = [
    { id: 'soil-1', title: 'Snow White Pebbles 20KG | Natural Decorative Rocks for Garden plants succulents Vase Landscape Outdoor stones', price: 'Dhs. 24.00 - Dhs. 26.00', originalPrice: 'Dhs. 40.00', image: 'https://greensouq.ae/cdn/shop/files/snow-white-pebbles-20kg-natural-decorative-rocks-for-garden-plants-succulents-vase-landscape-outdoor-stones-4805984.jpg?v=1756308811&width=800', hoverImage: 'https://greensouq.ae/cdn/shop/files/snow-white-pebbles-20kg-natural-decorative-rocks-for-garden-plants-succulents-vase-landscape-outdoor-stones-4805984.jpg?v=1756308811&width=800', isSale: true },
    { id: 'soil-2', title: 'Garden Sweet Sand "Sweet Soil"', price: 'Dhs. 15.00', originalPrice: 'Dhs. 25.00', image: 'https://greensouq.ae/cdn/shop/files/garden-sweet-sand-sweet-soil-5756399.png?v=1763913279&width=800', hoverImage: 'https://greensouq.ae/cdn/shop/files/garden-sweet-sand-sweet-soil-5756399.png?v=1763913279&width=800', isSale: true },
    { id: 'soil-3', title: 'GARDENER\'S Planting mix potting soil', price: 'Dhs. 15.00 - Dhs. 40.00', image: 'https://greensouq.ae/cdn/shop/files/gardeners-planting-mix-potting-soil-6711818.jpg?v=1763538931&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/gardeners-planting-mix-potting-soil-8869007.jpg?v=1763538931&width=180', isSale: false },
    { id: 'soil-4', title: 'Organic Potting Soil By Shalimar', price: 'Dhs. 18.00 - Dhs. 120.00', originalPrice: 'Dhs. 18.00 - Dhs. 175.00', image: 'https://greensouq.ae/cdn/shop/files/organic-potting-soil-by-shalimar-6856829.jpg?v=1762807208&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/organic-potting-soil-by-shalimar-5863987.webp?v=1762771945&width=180', isSale: true },
    { id: 'soil-5', title: 'Agricultural Clay | Garden soil | Clay Soil Bag التربة الطينيه', price: 'Dhs. 25.00 - Dhs. 115.00', originalPrice: 'Dhs. 30.00 - Dhs. 140.00', image: 'https://greensouq.ae/cdn/shop/files/agricultural-clay-garden-soil-clay-soil-bag-altrbth-altynyth-6566134.jpg?v=1756307239&width=180', hoverImage: 'https://greensouq.ae/cdn/shop/files/agricultural-clay-garden-soil-clay-soil-bag-altrbth-altynyth-1527635.jpg?v=1756307240&width=180', isSale: true },
  ];

  return (
    <main className="min-h-screen bg-white flex flex-col pt-[90px]">
      <Header />

      {/* Banner */}
      <div className="w-full">
        <img
          src="https://greensouq.ae/cdn/shop/files/8000x1000_2000x.png?v=1763725737"
          alt="GreenSouq Banner"
          className="w-full h-[250px] md:h-[650px] object-cover"
        />
      </div>

      <div className="w-full max-w-[1400px] mx-auto pt-10 space-y-24">

        {/* Bundle Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-2">
          {bundles.map((bundle) => (
            <BundleCard
              key={bundle.id}
              id={bundle.id}
              title={bundle.title}
              price={bundle.price}
              image={bundle.image}
            />
          ))}
        </div>

        {/* Top Categories Section */}
        <div className="space-y-8">
          <h2 className="text-2xl md:text-3xl font-medium text-center text-gray-900">Top Categories this Week</h2>
          <div className="grid grid-cols-3 md:grid-cols-4 gap-4 md:gap-12">
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                title={category.title}
                image={category.image}
              />
            ))}
          </div>
        </div>

        {/* Top Selling Indoor Plants */}
        <div className="space-y-8">
          <h2 className="text-2xl md:text-3xl font-medium text-center text-gray-900">Top Selling Indoor Plants</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {topSelling.map((item) => (
              <TopSellingCard
                key={item.id}
                id={item.id}
                title={item.title}
                price={item.price}
                originalPrice={item.originalPrice}
                image={item.image}
                hoverImage={(item as any).hoverImage}
                isSale={item.isSale}
              />
            ))}
          </div>
          <div className="flex justify-center pt-4">
            <button className="bg-black text-white px-8 py-3 text-sm font-bold uppercase tracking-wide hover:bg-gray-800 transition-colors">
              Shop collection
            </button>
          </div>
        </div>

        {/* Top Selling Outdoor Plants */}
        <div className="space-y-8">
          <h2 className="text-2xl md:text-3xl font-medium text-center text-gray-900">Top Selling Outdoor Plants</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {topSellingOutdoor.map((item) => (
              <TopSellingCard
                key={item.id}
                id={item.id}
                title={item.title}
                price={item.price}
                originalPrice={item.originalPrice}
                image={item.image}
                hoverImage={(item as any).hoverImage}
                isSale={item.isSale}
              />
            ))}
          </div>
          <div className="flex justify-center pt-4">
            <button className="bg-black text-white px-8 py-3 text-sm font-bold uppercase tracking-wide hover:bg-gray-800 transition-colors">
              Shop collection
            </button>
          </div>
        </div>

        {/* New Arrivals */}
        <div className="space-y-8">
          <h2 className="text-2xl md:text-3xl font-medium text-center text-gray-900">New Arrivals</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {newArrivals.map((item) => (
              <TopSellingCard
                key={item.id}
                id={item.id}
                title={item.title}
                price={item.price}
                originalPrice={item.originalPrice}
                image={item.image}
                hoverImage={(item as any).hoverImage}
                isSale={item.isSale}
              />
            ))}
          </div>
          <div className="flex justify-center pt-4">
            <button className="bg-black text-white px-8 py-3 text-sm font-bold uppercase tracking-wide hover:bg-gray-800 transition-colors">
              Shop collection
            </button>
          </div>
        </div>

        {/* Gardening Accessories */}
        <div className="space-y-8">
          <h2 className="text-2xl md:text-3xl font-medium text-center text-gray-900">Gardening Accessories</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {gardeningAccessories.map((item) => (
              <TopSellingCard
                key={item.id}
                id={item.id}
                title={item.title}
                price={item.price}
                originalPrice={item.originalPrice}
                image={item.image}
                hoverImage={(item as any).hoverImage}
                isSale={item.isSale}
              />
            ))}
          </div>
          <div className="flex justify-center pt-4">
            <button className="bg-black text-white px-8 py-3 text-sm font-bold uppercase tracking-wide hover:bg-gray-800 transition-colors">
              Shop collection
            </button>
          </div>
        </div>

        {/* Top Selling Pots & Planters */}
        <div className="space-y-8">
          <h2 className="text-2xl md:text-3xl font-medium text-center text-gray-900">Top Selling Pots & Planters</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {potsPlanters.map((item) => (
              <TopSellingCard
                key={item.id}
                id={item.id}
                title={item.title}
                price={item.price}
                originalPrice={item.originalPrice}
                image={item.image}
                hoverImage={(item as any).hoverImage}
                isSale={item.isSale}
              />
            ))}
          </div>
          <div className="flex justify-center pt-4">
            <button className="bg-black text-white px-8 py-3 text-sm font-bold uppercase tracking-wide hover:bg-gray-800 transition-colors">
              Shop collection
            </button>
          </div>
        </div>

        {/* Best Selling Soil & Fertilisers */}
        <div className="space-y-8">
          <h2 className="text-2xl md:text-3xl font-medium text-center text-gray-900">Best Selling Soil & Fertilisers</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {soilFertilisers.map((item) => (
              <FertilizerCard
                key={item.id}
                id={item.id}
                title={item.title}
                price={item.price}
                image={item.image}
              />
            ))}
          </div>
          <div className="flex justify-center pt-4">
            <button className="bg-black text-white px-8 py-3 text-sm font-bold uppercase tracking-wide hover:bg-gray-800 transition-colors">
              Shop collection
            </button>
          </div>
        </div>

        {/* Newsletter */}
        <Newsletter />
      </div>
      <Footer />
    </main>
  );
}
