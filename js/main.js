/**
 * Site-wide behaviour: navigation, header state, product cards, detail dialog
 * and general WhatsApp/email links. No external libraries required.
 */
(function () {
  'use strict';

  var catalogue = window.DOOR_CATALOGUE;
  if (!catalogue) {
    return;
  }

  var products = catalogue.products;
  var buildWhatsAppUrl = catalogue.buildWhatsAppUrl;
  var CARD_IMAGE_SIZES = '(max-width: 600px) calc(100vw - 2rem), (max-width: 1000px) calc(50vw - 2rem), (max-width: 1100px) calc(33vw - 2rem), 390px';

  function getProductWebpSrcset(product) {
    var stem = product.image.replace(/\.(?:jpe?g)$/i, '');
    var width = Number(product.imageWidth || 800);
    var candidates = [];
    if (width > 480) {
      candidates.push(stem + '-480w.webp 480w');
    }
    if (width > 800) {
      candidates.push(stem + '-800w.webp 800w');
    }
    candidates.push(stem + '.webp ' + width + 'w');
    return candidates.join(', ');
  }

  /* ------------------------------------------------------------------ */
  /* Mobile navigation                                                   */
  /* ------------------------------------------------------------------ */
  function setupNavigation() {
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.getElementById('primary-nav');

    if (!toggle || !nav) {
      return;
    }

    function setMenu(open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      document.body.classList.toggle('nav-open', open);
    }

    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        setMenu(false);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      if (open && !nav.contains(event.target) && !toggle.contains(event.target)) {
        setMenu(false);
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900 && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /* Sticky header compact state                                         */
  /* ------------------------------------------------------------------ */
  function setupHeader() {
    var header = document.querySelector('.site-header');
    if (!header) {
      return;
    }
    var update = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  /* ------------------------------------------------------------------ */
  /* Product card creation (safe DOM construction, no HTML injection)    */
  /* ------------------------------------------------------------------ */
  function makeLink(text, href, className, attributes) {
    var link = document.createElement('a');
    link.textContent = text;
    link.className = className;
    link.href = href;
    if (attributes) {
      Object.keys(attributes).forEach(function (key) {
        link.setAttribute(key, attributes[key]);
      });
    }
    return link;
  }

  function makeButton(text, className, dataset) {
    var button = document.createElement('button');
    button.type = 'button';
    button.textContent = text;
    button.className = className;
    if (dataset) {
      Object.keys(dataset).forEach(function (key) {
        button.dataset[key] = dataset[key];
      });
    }
    return button;
  }

  function createProductCard(product, withWhatsAppButton) {
    var article = document.createElement('article');
    article.className = 'product-card';
    article.dataset.productId = product.id;

    var media = document.createElement('div');
    media.className = 'product-card__media';

    var picture = document.createElement('picture');
    picture.className = 'product-card__picture';
    var source = document.createElement('source');
    source.srcset = getProductWebpSrcset(product);
    source.sizes = CARD_IMAGE_SIZES;
    source.type = 'image/webp';
    picture.appendChild(source);

    var image = document.createElement('img');
    image.src = product.image;
    image.alt = product.alt;
    image.loading = 'lazy';
    image.decoding = 'async';
    image.width = product.imageWidth || 800;
    image.height = product.imageHeight || 1000;
    picture.appendChild(image);
    media.appendChild(picture);

    var tag = document.createElement('span');
    tag.className = 'product-card__tag';
    tag.textContent = product.category;
    media.appendChild(tag);
    article.appendChild(media);

    var body = document.createElement('div');
    body.className = 'product-card__body';

    var title = document.createElement('h3');
    title.textContent = product.name;
    body.appendChild(title);

    var price = document.createElement('p');
    price.className = 'product-card__price';
    price.textContent = product.price + (product.priceNote ? ' ' + product.priceNote : '');
    body.appendChild(price);

    var size = document.createElement('p');
    size.className = 'product-card__size';
    size.textContent = 'Size: ' + product.size;
    body.appendChild(size);

    var description = document.createElement('p');
    description.className = 'product-card__description';
    description.textContent = product.description;
    body.appendChild(description);

    var actions = document.createElement('div');
    actions.className = 'product-card__actions';

    actions.appendChild(makeButton('View Details', 'btn btn--small btn--dark', { action: 'details', productId: product.id }));
    actions.appendChild(makeLink(
      'Request a Quote',
      'contact.html',
      'btn btn--small btn--gold',
      { 'aria-label': 'Request a quote for ' + product.name + ' through the contact form' }
    ));

    if (withWhatsAppButton) {
      actions.appendChild(makeLink(
        'WhatsApp Inquiry',
        buildWhatsAppUrl(product.inquiryMessage),
        'btn btn--small btn--outline-dark',
        { target: '_blank', rel: 'noopener noreferrer', 'aria-label': 'Send a WhatsApp inquiry about ' + product.name }
      ));
    }

    body.appendChild(actions);
    article.appendChild(body);
    return article;
  }

  function renderProductGrids() {
    var allGrid = document.getElementById('all-products-grid');
    if (allGrid && !allGrid.querySelector('.product-card')) {
      products.forEach(function (product) {
        allGrid.appendChild(createProductCard(product, true));
      });
    }

    var featuredGrid = document.getElementById('featured-products-grid');
    if (featuredGrid && !featuredGrid.querySelector('.product-card')) {
      products.filter(function (product) {
        return product.featured;
      }).forEach(function (product) {
        featuredGrid.appendChild(createProductCard(product, true));
      });
    }
  }

  /* ------------------------------------------------------------------ */
  /* Accessible product detail dialog                                    */
  /* ------------------------------------------------------------------ */
  function setupProductDialog() {
    var dialog = document.getElementById('product-dialog');
    if (!dialog) {
      return;
    }

    var image = document.getElementById('dialog-image');
    var imageWebp = document.getElementById('dialog-image-webp');
    var title = document.getElementById('dialog-title');
    var price = document.getElementById('dialog-price');
    var size = document.getElementById('dialog-size');
    var description = document.getElementById('dialog-description');
    var inquiry = document.getElementById('dialog-inquiry');
    var quote = document.getElementById('dialog-quote');
    var closeButton = dialog.querySelector('[data-close-dialog]');

    function openDialog(product) {
      if (!product) {
        return;
      }
      if (imageWebp) {
        imageWebp.srcset = getProductWebpSrcset(product);
        imageWebp.sizes = '(max-width: 768px) 90vw, 40vw';
      }
      image.src = product.image;
      image.alt = product.alt;
      image.width = product.imageWidth || 800;
      image.height = product.imageHeight || 1000;
      title.textContent = product.name;
      price.textContent = product.price + (product.priceNote ? ' ' + product.priceNote : '');
      if (size) {
        size.textContent = 'Size: ' + product.size;
      }
      description.textContent = product.description;
      inquiry.href = buildWhatsAppUrl(product.inquiryMessage);
      quote.href = 'contact.html';
      quote.removeAttribute('target');
      quote.removeAttribute('rel');
      inquiry.setAttribute('aria-label', 'Send a WhatsApp inquiry about ' + product.name);
      quote.setAttribute('aria-label', 'Request a quote for ' + product.name + ' through the contact form');

      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    }

    function closeDialog() {
      if (typeof dialog.close === 'function' && dialog.open) {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
    }

    document.addEventListener('click', function (event) {
      var trigger = event.target.closest('[data-action="details"]');
      if (trigger) {
        openDialog(catalogue.getProductById(trigger.dataset.productId));
      }
      if (event.target.closest('[data-close-dialog]')) {
        closeDialog();
      }
    });

    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) {
        closeDialog();
      }
    });

    dialog.addEventListener('close', function () {
      if (closeButton) {
        closeButton.blur();
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /* General contact links                                               */
  /* ------------------------------------------------------------------ */
  function setupGeneralLinks() {
    var generalMessage = 'Hello, I would like to discuss my door requirements. Please share more information.';
    document.querySelectorAll('[data-general-whatsapp]').forEach(function (element) {
      element.href = buildWhatsAppUrl(generalMessage);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Footer year                                                         */
  /* ------------------------------------------------------------------ */
  function setupFooterYear() {
    var year = document.getElementById('current-year');
    if (year) {
      year.textContent = String(new Date().getFullYear());
    }
  }

  renderProductGrids();
  setupNavigation();
  setupHeader();
  setupProductDialog();
  setupGeneralLinks();
  setupFooterYear();
})();
