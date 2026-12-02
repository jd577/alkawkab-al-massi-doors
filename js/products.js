/**
 * Shared product catalogue.
 * Edit this file to change product names, prices, descriptions, images or
 * WhatsApp inquiry wording across the whole website.
 */
(function () {
  'use strict';

  var WHATSAPP_NUMBER = '971582360038';
  var WHATSAPP_BASE_URL = 'https://wa.me/' + WHATSAPP_NUMBER;

  var PRODUCTS = [
    {
      id: 'cast-aluminum-door',
      name: 'Cast Aluminum Door',
      size: 'Standard & Custom Sizes',
      price: 'AED 1,200',
      priceNote: 'per square meter',
      description: 'Explore cast aluminum entry-door samples from our Sharjah catalogue. Listed at AED 1,200 per square meter, with standard and custom sizes. Contact us to ask about designs and a quotation for supply and installation across the UAE.',
      image: 'assets/images/doors/cast-aluminum-door.jpg',
      imageWidth: 588,
      imageHeight: 1050,
      alt: 'Bronze cast aluminum double entry doors with slim vertical handles and a black frame',
      category: 'Aluminum',
      featured: true,
      inquiryMessage: 'Hello, I am interested in your Cast Aluminum Door. Please share more details and quotation information.'
    },
    {
      id: 'aluminum-main-gate',
      name: 'Aluminum Main Gate',
      size: 'Standard & Custom Sizes',
      price: 'Price on request',
      priceNote: '',
      description: 'This sample shows a black double-leaf aluminum main gate with gold-colored decorative details. Standard and custom sizes are available; price is on request. Contact our Sharjah shop for other designs and a quotation.',
      image: 'assets/images/doors/aluminum-main-gate.jpg',
      imageWidth: 798,
      imageHeight: 720,
      alt: 'Black double-leaf aluminum main gate with ornate gold-colored details at a cream-colored entrance',
      category: 'Main Gate',
      featured: true,
      inquiryMessage: 'Hello, I am interested in your Aluminum Main Gate. Please share the price and quotation information.'
    },
    {
      id: 'wpc-simple-door',
      name: 'WPC Doors (Simple)',
      size: 'Standard & Custom Sizes',
      price: 'AED 1,200',
      priceNote: '',
      description: 'A sample of the simple WPC door range, shown in grey with a slim geometric silver inlay. Listed at AED 1,200, with standard and custom sizes. Contact us about WPC door designs and a quotation in the UAE.',
      image: 'assets/images/doors/wpc-simple-door.jpg',
      imageWidth: 820,
      imageHeight: 1360,
      alt: 'Grey WPC door with a slim geometric silver inlay and a lever handle',
      category: 'WPC',
      featured: true,
      inquiryMessage: 'Hello, I am interested in your WPC Doors (Simple). Please share more details and quotation information.'
    },
    {
      id: 'wpc-long-sheet-door',
      name: 'WPC Doors (Long Sheet Both Sides)',
      size: 'Standard & Custom Sizes',
      price: 'AED 1,300',
      priceNote: '',
      description: 'A WPC door sample with a long-sheet design on both sides. Listed at AED 1,300, with standard and custom sizes. Ask our Sharjah team about available designs and supply and installation across the UAE.',
      image: 'assets/images/doors/wpc-long-sheet-door.jpg',
      imageWidth: 743,
      imageHeight: 1600,
      alt: 'Taupe WPC door with a long-sheet finish and a higher panel above the door leaf',
      category: 'WPC',
      featured: false,
      inquiryMessage: 'Hello, I am interested in your WPC Doors (Long Sheet Both Sides). Please share more details and quotation information.'
    },
    {
      id: 'simple-aluminum-door',
      name: 'Simple Aluminum Door',
      size: 'Standard & Custom Sizes',
      price: 'AED 900',
      priceNote: '',
      description: 'Explore simple aluminum door samples, including this dark charcoal design with frosted-glass panels. Listed at AED 900, with standard and custom sizes. Contact us for designs and a quotation from our Sharjah shop.',
      image: 'assets/images/doors/simple-aluminum-door.jpg',
      imageWidth: 672,
      imageHeight: 1539,
      alt: 'Dark charcoal aluminum door with frosted glass panels and a silver lever handle',
      category: 'Aluminum',
      featured: false,
      inquiryMessage: 'Hello, I am interested in your Simple Aluminum Door. Please share more details and quotation information.'
    },
    {
      id: 'folding-door',
      name: 'Folding Door',
      size: 'Standard & Custom Sizes',
      price: 'AED 1,800',
      priceNote: '',
      description: 'Browse folding door samples for interior spaces. This photo shows a warm wood-look finish with narrow vertical slats. Listed at AED 1,800, with standard and custom sizes; contact us for a quotation.',
      image: 'assets/images/doors/folding-door.jpg',
      imageWidth: 470,
      imageHeight: 796,
      alt: 'Warm wooden folding door with narrow vertical slats and small top pulls',
      category: 'Folding',
      featured: false,
      inquiryMessage: 'Hello, I am interested in your Folding Door. Please share more details and quotation information.'
    },
    {
      id: 'hidden-door',
      name: 'Hidden Door',
      size: 'Standard & Custom Sizes',
      price: 'AED 2,500',
      priceNote: '',
      description: 'Explore hidden door samples designed to sit discreetly within a surrounding wall. Listed at AED 2,500, with standard and custom sizes. Contact Al Kawkab Al Massi Doors in Sharjah for designs and a UAE quotation.',
      image: 'assets/images/doors/hidden-door.jpg',
      imageWidth: 1400,
      imageHeight: 987,
      alt: 'Woodgrain wall with a concealed door opened beside a marked invisible-door plaque',
      category: 'Hidden',
      featured: true,
      inquiryMessage: 'Hello, I am interested in your Hidden Door. Please share more details and quotation information.'
    },
    {
      id: 'sliding-single-door',
      name: 'Sliding Door Single',
      size: 'Standard & Custom Sizes',
      price: 'AED 1,800',
      priceNote: '',
      description: 'Browse the single sliding door category. The displayed sliding-door photograph is a representative sample. Listed at AED 1,800, with standard and custom sizes; contact us for other designs and a quotation.',
      image: 'assets/images/doors/sliding-single-door.jpg',
      imageWidth: 899,
      imageHeight: 624,
      alt: 'Grey sliding door panel with a slim recessed black pull, shown as a representative sliding-door image',
      category: 'Sliding',
      featured: false,
      inquiryMessage: 'Hello, I am interested in your Sliding Door Single. Please share more details and quotation information.'
    },
    {
      id: 'sliding-double-door',
      name: 'Sliding Door Double',
      size: 'Standard & Custom Sizes',
      price: 'AED 3,000',
      priceNote: '',
      description: 'Explore double sliding door samples, including this pair of dark grey panels. Listed at AED 3,000, with standard and custom sizes. Contact us in Sharjah for designs and a supply and installation quotation across the UAE.',
      image: 'assets/images/doors/sliding-double-door.jpg',
      imageWidth: 899,
      imageHeight: 624,
      alt: 'Two dark grey sliding door panels parted in the centre of a wide opening',
      category: 'Sliding',
      featured: true,
      inquiryMessage: 'Hello, I am interested in your Sliding Door Double. Please share more details and quotation information.'
    }
  ];

  function buildWhatsAppUrl(message) {
    if (!message) {
      return WHATSAPP_BASE_URL;
    }
    return WHATSAPP_BASE_URL + '?text=' + encodeURIComponent(message);
  }

  function getProductById(id) {
    return PRODUCTS.find(function (product) {
      return product.id === id;
    }) || null;
  }

  window.DOOR_CATALOGUE = {
    products: PRODUCTS,
    whatsappNumber: WHATSAPP_NUMBER,
    whatsappBaseUrl: WHATSAPP_BASE_URL,
    buildWhatsAppUrl: buildWhatsAppUrl,
    getProductById: getProductById
  };
})();
