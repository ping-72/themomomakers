/**
 * Translations for The Momo Makers website.
 * Supported languages: en (English), hi (Hindi), kn (Kannada)
 */
export const translations = {
  en: {
    // Navbar
    nav: {
      menu:     'Menu',
      story:    'Our Story',
      features: 'Why Us',
      location: 'Visit Us',
      findUs:   'Find Us 📍',
    },

    // Hero
    hero: {
      badge:    'Street Food | Handmade with Love',
      headline1: 'Hot.',
      headline2: 'Fresh.',
      headline3: 'Handmade',
      headline4: 'Momos.',
      tagline:   'Taste the magic at',
      brand:     'The Momo Makers.',
      ctaMenu:   '🥟 See Our Menu',
      ctaFind:   '📍 Find Us',
      stats: [
        { value: '5+',   label: 'Momo Varieties'  },
        { value: '500+', label: 'Happy Customers'  },
        { value: '100%', label: 'Handmade Daily'   },
      ],
    },

    // Products Section
    products: {
      eyebrow:  '🥟 Our Momos',
      title1:   'Something for',
      title2:   'Everyone',
      subtitle: 'Each momo is crafted fresh every morning. No frozen stuff — ever.',
      note:     '🌿 All ingredients are sourced fresh daily. Prices inclusive of chutney.',
      perPlate: 'per plate',
      items: [
        {
          name:        'Veg Momos',
          description: 'Fresh seasonal veggies wrapped in hand-rolled dough, steamed to soft perfection. Light, healthy & absolutely delicious.',
          badge:       'Best Seller',
        },
        {
          name:        'Paneer Momos',
          description: 'Creamy cottage cheese mixed with aromatic spices, stuffed into delicate dough pockets. A vegetarian indulgence.',
          badge:       'Fan Favourite',
        },
        {
          name:        'Chicken Momos',
          description: 'Juicy minced chicken seasoned with ginger, garlic & fresh herbs. Served steaming hot with our signature red chutney.',
          badge:       null,
        },
        {
          name:        'Fried Momos',
          description: 'Classic steamed momos deep-fried to golden crispy perfection. The crunch you can hear from a mile away!',
          badge:       'Crispy Pick',
        },
        {
          name:        'Tandoori Momos',
          description: 'Smoky, charred momos marinated in rich tandoori spices. A bold street-food experience in every bite.',
          badge:       'Spicy 🌶️',
        },
      ],
    },

    // Owner Section
    owner: {
      eyebrow:   '👨‍🍳 Our Story',
      title1:    'Meet the',
      title2:    'Momo Maker',
      p1:        'It all started with a small cart, a borrowed recipe, and a big dream. <strong>The heart behind every fold and filling</strong> — our founder grew up watching his grandmother make momos in their tiny kitchen.',
      p2:        'Years ago, he brought that tradition to the streets. Today, <strong>The Momo Makers</strong> isn\'t just a stall — it\'s a community spot where neighbors, students, and foodies come together over steaming hot plates.',
      quote:     '"Every momo I make carries a piece of my grandmother\'s love. That\'s the secret ingredient that no recipe can teach."',
      founderTitle: 'Founder, The Momo Makers',
      yearsLabel:   'Years of Love',
    },

    // Features Section
    features: {
      eyebrow:  '⭐ Why People Love Us',
      title1:   'More than just',
      title2:   'momos',
      subtitle: 'We care deeply about what goes into every bite — and the smile it creates.',
      items: [
        { title: 'Fresh Ingredients', description: 'Only the freshest veggies, spices, and meat sourced every single morning. No shortcuts.' },
        { title: 'Handmade Daily',    description: 'Every momo is folded by hand — just the way grandma used to do it. No machines, all love.' },
        { title: 'Authentic Taste',   description: 'Recipes passed down through generations. That real homestyle flavour you can\'t fake.' },
        { title: 'Pocket Friendly',   description: 'Premium quality momos starting at just ₹60. Because everyone deserves a great meal.' },
        { title: 'Hot & Fast',        description: 'Steamed fresh to order in minutes. You never wait long for something this good.' },
      ],
      ctaTitle:    'Come Taste for Yourself',
      ctaBody:     'Words don\'t do justice. You have to taste one to believe us.',
      ctaButton:   '📍 Find Our Stall',
    },

    // Location Section
    location: {
      eyebrow:   '📍 Visit Us',
      title1:    'Come Find',
      title2:    'The Magic',
      subtitle:  'We\'re parked right in the heart of the street food scene. You\'ll smell us before you see us!',
      address: {
        title:  'Our Address',
        lines:  ['Near HDFC Bank, Brookfield', 'Bengaluru – 560037, Karnataka, India'],
      },
      hours: {
        title:  'Opening Hours',
        badge:  'Open Now',
        rows: [
          { day: 'Monday – Saturday', time: '4:00 PM – 8:30 PM' },
          { day: 'Sunday',            time: 'Closed' },
        ],
      },
      phone: {
        title: 'Call / WhatsApp',
      },
      insta: {
        title: 'Follow Our Journey',
        handle: '@themomomakers',
      },
      map: {
        pinLabel:    'The Momo Makers',
        pinSub:      'Near HDFC Bank, Brookfield',
        directions:  'Get Directions on Maps',
      },
    },

    // Footer
    footer: {
      tagline:    'Taste the magic. Handmade momos crafted daily with fresh ingredients and a whole lot of love.',
      ctaTitle:   'Cravings don\'t wait.',
      ctaBody:    'Come find us at Attibele — we\'ll have a plate ready for you.',
      ctaButton:  '📍 Find Our Stall',
      quickLinks: 'Quick Links',
      followUs:   'Follow Us',
      tagUs:      'Tag us in your momo photos!',
      copyright:  '© {year} The Momo Makers. All rights reserved.',
      madeWith:   'Made with',
      momoLovers: 'for momo lovers everywhere',
      links: [
        { label: 'Menu',       href: '#menu'     },
        { label: 'Our Story',  href: '#story'    },
        { label: 'Why Us',     href: '#features' },
        { label: 'Visit Us',   href: '#location' },
      ],
    },
  },

  // ─────────────────────── HINDI ───────────────────────
  hi: {
    nav: {
      menu:     'मेनू',
      story:    'हमारी कहानी',
      features: 'क्यों हम?',
      location: 'हमसे मिलें',
      findUs:   'ढूंढें 📍',
    },

    hero: {
      badge:    'स्ट्रीट फूड | हाथ से बना, प्यार से बना',
      headline1: 'गर्म।',
      headline2: 'ताज़ा।',
      headline3: 'हाथ से बने',
      headline4: 'मोमो।',
      tagline:   'जादू का स्वाद लें',
      brand:     'द मोमो मेकर्स में।',
      ctaMenu:   '🥟 मेनू देखें',
      ctaFind:   '📍 ढूंढें',
      stats: [
        { value: '5+',   label: 'मोमो वैरायटी'   },
        { value: '500+', label: 'खुश ग्राहक'      },
        { value: '100%', label: 'रोज़ हाथ से बने' },
      ],
    },

    products: {
      eyebrow:  '🥟 हमारे मोमो',
      title1:   'सबके लिए',
      title2:   'कुछ खास',
      subtitle: 'हर मोमो हर सुबह ताज़ा बनाया जाता है। कोई फ्रोज़न चीज़ नहीं — कभी नहीं।',
      note:     '🌿 सभी सामग्री रोज़ ताज़ी लाई जाती है। कीमत चटनी सहित है।',
      perPlate: 'प्रति प्लेट',
      items: [
        {
          name:        'वेज मोमो',
          description: 'ताज़ी मौसमी सब्ज़ियाँ हाथ से बेले आटे में लपेटकर, नरम परफेक्शन तक भाप में पकाई गई। हल्के, स्वस्थ और बिल्कुल स्वादिष्ट।',
          badge:       'बेस्ट सेलर',
        },
        {
          name:        'पनीर मोमो',
          description: 'सुगंधित मसालों के साथ मिश्रित क्रीमी पनीर, नाज़ुक आटे की जेबों में भरा गया। एक शाकाहारी व्यंजन।',
          badge:       'फ़ैन फेवरेट',
        },
        {
          name:        'चिकन मोमो',
          description: 'अदरक, लहसुन और ताज़ी जड़ी-बूटियों के साथ पका रसीला कीमा। हमारी खास लाल चटनी के साथ गर्म परोसा जाता है।',
          badge:       null,
        },
        {
          name:        'फ्राइड मोमो',
          description: 'क्लासिक भाप के मोमो को सुनहरी कुरकुरी परफेक्शन तक तला गया। वो कुरकुराहट जो मीलों दूर से सुनाई दे!',
          badge:       'क्रिस्पी पिक',
        },
        {
          name:        'तंदूरी मोमो',
          description: 'समृद्ध तंदूरी मसालों में मैरीनेट किए हुए धुएँदार, चार्ड मोमो। हर बाइट में एक साहसी स्ट्रीट-फूड अनुभव।',
          badge:       'स्पाइसी 🌶️',
        },
      ],
    },

    owner: {
      eyebrow:   '👨‍🍳 हमारी कहानी',
      title1:    'मिलिए',
      title2:    'मोमो मेकर से',
      p1:        'यह सब एक छोटी गाड़ी, एक उधार लिया हुआ नुस्खा और एक बड़े सपने से शुरू हुआ। <strong>हर तह और भराई के पीछे दिल</strong> — हमारे संस्थापक अपनी दादी को उनकी छोटी रसोई में मोमो बनाते हुए देखते हुए बड़े हुए।',
      p2:        'साल पहले, वह उस परंपरा को सड़कों पर ले आए। आज, <strong>द मोमो मेकर्स</strong> सिर्फ एक स्टॉल नहीं है — यह एक सामुदायिक स्थान है जहाँ पड़ोसी, छात्र और खाने के शौकीन भाप से भरी गर्म प्लेटों पर एक साथ आते हैं।',
      quote:     '"मेरे द्वारा बनाया गया हर मोमो मेरी दादी के प्यार का एक टुकड़ा ले जाता है। यही वो गुप्त सामग्री है जो कोई नुस्खा नहीं सिखा सकता।"',
      founderTitle: 'संस्थापक, द मोमो मेकर्स',
      yearsLabel:   'साल का प्यार',
    },

    features: {
      eyebrow:  '⭐ लोग हमें क्यों पसंद करते हैं',
      title1:   'सिर्फ',
      title2:   'मोमो से ज़्यादा',
      subtitle: 'हम हर बाइट में जाने वाली चीज़ की गहरी परवाह करते हैं — और उससे बनने वाली मुस्कान की भी।',
      items: [
        { title: 'ताज़ी सामग्री',    description: 'केवल सबसे ताज़ी सब्ज़ियाँ, मसाले और मांस हर सुबह लाए जाते हैं। कोई शॉर्टकट नहीं।' },
        { title: 'रोज़ हाथ से बने', description: 'हर मोमो हाथ से मोड़ा जाता है — जैसे दादी करती थीं। कोई मशीन नहीं, सिर्फ प्यार।' },
        { title: 'असली स्वाद',      description: 'पीढ़ियों से चली आ रही रेसिपी। वो असली घर जैसा स्वाद जिसे नकली नहीं बनाया जा सकता।' },
        { title: 'सस्ता और अच्छा',  description: 'प्रीमियम क्वालिटी के मोमो सिर्फ ₹60 से शुरू। क्योंकि हर कोई बढ़िया खाने का हकदार है।' },
        { title: 'गर्म और फास्ट',   description: 'मिनटों में ताज़ा भाप में पकाकर ऑर्डर पर। इतनी अच्छी चीज़ के लिए कभी ज़्यादा इंतज़ार नहीं।' },
      ],
      ctaTitle:  'खुद आकर चखें',
      ctaBody:   'शब्द न्याय नहीं कर सकते। विश्वास करने के लिए एक बाइट लेनी होगी।',
      ctaButton: '📍 हमारा स्टॉल खोजें',
    },

    location: {
      eyebrow:  '📍 हमसे मिलें',
      title1:   'आएं खोजें',
      title2:   'वो जादू',
      subtitle: 'हम स्ट्रीट फूड सीन के दिल में हैं। आप हमें देखने से पहले सूंघ लेंगे!',
      address: {
        title: 'हमारा पता',
        lines: ['HDFC बैंक के पास, ब्रुकफील्ड', 'बेंगलुरु – 560037, कर्नाटक, भारत'],
      },
      hours: {
        title: 'खुलने का समय',
        badge: 'अभी खुला है',
        rows: [
          { day: 'सोमवार – शनिवार', time: '4:00 PM – 8:30 PM' },
          { day: 'रविवार',          time: 'बंद' },
        ],
      },
      phone: { title: 'कॉल / व्हाट्सएप' },
      insta: { title: 'हमें फॉलो करें', handle: '@themomomakers' },
      map: {
        pinLabel: 'द मोमो मेकर्स',
        pinSub:   'HDFC बैंक के पास, ब्रुकफील्ड',
        directions: 'Maps पर रास्ता देखें',
      },
    },

    footer: {
      tagline:    'जादू का स्वाद चखें। हर रोज़ ताज़ी सामग्री और ढेर सारे प्यार से हाथ से बने मोमो।',
      ctaTitle:   'क्रेविंग इंतज़ार नहीं करती।',
      ctaBody:    'अट्टीबेले में आएं — हम आपके लिए एक प्लेट तैयार रखेंगे।',
      ctaButton:  '📍 हमारा स्टॉल खोजें',
      quickLinks: 'त्वरित लिंक',
      followUs:   'हमें फॉलो करें',
      tagUs:      'अपनी मोमो फोटो में हमें टैग करें!',
      copyright:  '© {year} द मोमो मेकर्स। सर्वाधिकार सुरक्षित।',
      madeWith:   'बनाया गया',
      momoLovers: 'मोमो प्रेमियों के लिए',
      links: [
        { label: 'मेनू',        href: '#menu'     },
        { label: 'हमारी कहानी', href: '#story'    },
        { label: 'क्यों हम?',   href: '#features' },
        { label: 'हमसे मिलें',  href: '#location' },
      ],
    },
  },

  // ─────────────────────── KANNADA ───────────────────────
  kn: {
    nav: {
      menu:     'ಮೆನು',
      story:    'ನಮ್ಮ ಕಥೆ',
      features: 'ಏಕೆ ನಾವು?',
      location: 'ಭೇಟಿ ನೀಡಿ',
      findUs:   'ನಮ್ಮನ್ನು ಹುಡುಕಿ 📍',
    },

    hero: {
      badge:    'ಬೀದಿ ಆಹಾರ | ಕೈಯಾರೆ, ಪ್ರೀತಿಯಿಂದ',
      headline1: 'ಬಿಸಿ.',
      headline2: 'ತಾಜಾ.',
      headline3: 'ಕೈಯಾರೆ ಮಾಡಿದ',
      headline4: 'ಮೊಮೊ.',
      tagline:   'ಮಾಂತ್ರಿಕ ರುಚಿ ಅನುಭವಿಸಿ',
      brand:     'ದ ಮೋಮೋ ಮೇಕರ್ಸ್‌ನಲ್ಲಿ.',
      ctaMenu:   '🥟 ಮೆನು ನೋಡಿ',
      ctaFind:   '📍 ನಮ್ಮನ್ನು ಹುಡುಕಿ',
      stats: [
        { value: '5+',   label: 'ಮೊಮೊ ವಿಧಗಳು'     },
        { value: '500+', label: 'ಸಂತಸದ ಗ್ರಾಹಕರು'   },
        { value: '100%', label: 'ಪ್ರತಿದಿನ ಕೈಯಾರೆ'  },
      ],
    },

    products: {
      eyebrow:  '🥟 ನಮ್ಮ ಮೊಮೊ',
      title1:   'ಪ್ರತಿಯೊಬ್ಬರಿಗೂ',
      title2:   'ಏನಾದರೂ ಇದೆ',
      subtitle: 'ಪ್ರತಿ ಮೊಮೊ ಪ್ರತಿ ಬೆಳಿಗ್ಗೆ ತಾಜಾವಾಗಿ ತಯಾರಿಸಲಾಗುತ್ತದೆ. ಫ್ರೋಜನ್ ಎಂದಿಗೂ ಇಲ್ಲ.',
      note:     '🌿 ಎಲ್ಲ ಪದಾರ್ಥಗಳನ್ನು ಪ್ರತಿದಿನ ತಾಜಾವಾಗಿ ತರಲಾಗುತ್ತದೆ. ಬೆಲೆ ಚಟ್ನಿ ಸಹಿತ.',
      perPlate: 'ಪ್ರತಿ ಪ್ಲೇಟ್',
      items: [
        {
          name:        'ವೆಜ್ ಮೊಮೊ',
          description: 'ಕೈಯಾರೆ ಸುತ್ತಿದ ಹಿಟ್ಟಿನಲ್ಲಿ ಸುತ್ತಿದ ತಾಜಾ ತರಕಾರಿಗಳು, ಮೃದುವಾಗಿ ಆವಿ ಮಾಡಲಾಗಿದೆ. ಹಗುರವಾಗಿ, ಆರೋಗ್ಯಕರ ಮತ್ತು ರುಚಿಕರ.',
          badge:       'ಬೆಸ್ಟ್ ಸೆಲ್ಲರ್',
        },
        {
          name:        'ಪನೀರ್ ಮೊಮೊ',
          description: 'ಸುಗಂಧಿತ ಮಸಾಲೆಗಳೊಂದಿಗೆ ಬೆರೆಸಿದ ಕ್ರೀಮಿ ಪನೀರ್, ನಾಜೂಕಾದ ಹಿಟ್ಟಿನ ಚೀಲಗಳಲ್ಲಿ ತುಂಬಿ. ಸಸ್ಯಾಹಾರಿ ಸಂತೋಷ.',
          badge:       'ಅಭಿಮಾನಿ ಮೆಚ್ಚಿನ',
        },
        {
          name:        'ಚಿಕನ್ ಮೊಮೊ',
          description: 'ಶುಂಠಿ, ಬೆಳ್ಳುಳ್ಳಿ ಮತ್ತು ತಾಜಾ ಗಿಡಮೂಲಿಕೆಗಳೊಂದಿಗೆ ಮಸಾಲೆ ಹಾಕಿದ ರಸವತ್ತಾದ ಕೀಮಾ. ನಮ್ಮ ಸ್ಪೆಷಲ್ ರೆಡ್ ಚಟ್ನಿಯೊಂದಿಗೆ ಬಿಸಿಯಾಗಿ ಬಡಿಸಲಾಗುತ್ತದೆ.',
          badge:       null,
        },
        {
          name:        'ಫ್ರೈಡ್ ಮೊಮೊ',
          description: 'ಕ್ಲಾಸಿಕ್ ಆವಿ ಮೊಮೊಗಳನ್ನು ಸುವರ್ಣ ಕರಿದ ಪರಿಪೂರ್ಣತೆಗೆ ಕರಿದಿದೆ. ಮೈಲಿ ದೂರದಿಂದ ಕೇಳಬಹುದಾದ ಕ್ರಿಸ್ಪಿ ಶಬ್ದ!',
          badge:       'ಕ್ರಿಸ್ಪಿ ಆಯ್ಕೆ',
        },
        {
          name:        'ತಂದೂರಿ ಮೊಮೊ',
          description: 'ಶ್ರೀಮಂತ ತಂದೂರಿ ಮಸಾಲೆಗಳಲ್ಲಿ ಮ್ಯಾರಿನೇಟ್ ಮಾಡಿದ ಹೊಗೆಯಾಡಿದ ಮೊಮೊ. ಪ್ರತಿ ತುತ್ತಿನಲ್ಲಿ ಧೈರ್ಯಶಾಲಿ ಬೀದಿ-ಆಹಾರ ಅನುಭವ.',
          badge:       'ಖಾರ 🌶️',
        },
      ],
    },

    owner: {
      eyebrow:   '👨‍🍳 ನಮ್ಮ ಕಥೆ',
      title1:    'ಭೇಟಿ ಮಾಡಿ',
      title2:    'ಮೊಮೊ ಮೇಕರ್‌ಗೆ',
      p1:        'ಒಂದು ಸಣ್ಣ ಗಾಡಿ, ಎರವಲು ತೆಗೆದ ಪಾಕವಿಧಾನ ಮತ್ತು ದೊಡ್ಡ ಕನಸಿನಿಂದ ಎಲ್ಲವೂ ಪ್ರಾರಂಭವಾಯಿತು. <strong>ಪ್ರತಿ ಮಡಿಕೆ ಮತ್ತು ತುಂಬುವಿಕೆಯ ಹಿಂದಿನ ಹೃದಯ</strong> — ನಮ್ಮ ಸಂಸ್ಥಾಪಕರು ತಮ್ಮ ಅಜ್ಜಿಯನ್ನು ಅವರ ಸಣ್ಣ ಅಡುಗೆಮನೆಯಲ್ಲಿ ಮೊಮೊ ಮಾಡುವುದನ್ನು ನೋಡುತ್ತಾ ಬೆಳೆದರು.',
      p2:        'ವರ್ಷಗಳ ಹಿಂದೆ, ಅವರು ಆ ಸಂಪ್ರದಾಯವನ್ನು ಬೀದಿಗಳಿಗೆ ತಂದರು. ಇಂದು, <strong>ದ ಮೋಮೋ ಮೇಕರ್ಸ್</strong> ಕೇವಲ ಸ್ಟಾಲ್ ಅಲ್ಲ — ಇದು ನೆರೆಹೊರೆಯವರು, ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಆಹಾರ ಪ್ರಿಯರು ಬಿಸಿ ಮೊಮೊ ಪ್ಲೇಟ್‌ಗಳ ಸುತ್ತ ಒಟ್ಟಾಗುವ ಸಮುದಾಯ ತಾಣ.',
      quote:     '"ನಾನು ಮಾಡುವ ಪ್ರತಿ ಮೊಮೊ ನನ್ನ ಅಜ್ಜಿಯ ಪ್ರೀತಿಯ ತುಣುಕನ್ನು ಹೊತ್ತಿರುತ್ತದೆ. ಯಾವ ಪಾಕವಿಧಾನವೂ ಕಲಿಸಲಾಗದ ರಹಸ್ಯ ಪದಾರ್ಥ ಅದೇ."',
      founderTitle: 'ಸಂಸ್ಥಾಪಕ, ದ ಮೋಮೋ ಮೇಕರ್ಸ್',
      yearsLabel:   'ವರ್ಷಗಳ ಪ್ರೀತಿ',
    },

    features: {
      eyebrow:  '⭐ ಜನರು ನಮ್ಮನ್ನು ಏಕೆ ಪ್ರೀತಿಸುತ್ತಾರೆ',
      title1:   'ಕೇವಲ ಮೊಮೊಗಿಂತ',
      title2:   'ಹೆಚ್ಚು',
      subtitle: 'ಪ್ರತಿ ತುತ್ತಿನಲ್ಲಿ ಏನು ಹೋಗುತ್ತದೆ ಎಂಬುದರ ಬಗ್ಗೆ ನಾವು ಆಳವಾಗಿ ಕಾಳಜಿ ವಹಿಸುತ್ತೇವೆ — ಮತ್ತು ಅದು ಸೃಷ್ಟಿಸುವ ಮುಗುಳ್ನಗೆಯ ಬಗ್ಗೆಯೂ.',
      items: [
        { title: 'ತಾಜಾ ಪದಾರ್ಥಗಳು', description: 'ಪ್ರತಿ ಬೆಳಿಗ್ಗೆ ಕೇವಲ ತಾಜಾ ತರಕಾರಿಗಳು, ಮಸಾಲೆಗಳು ಮತ್ತು ಮಾಂಸ ತರಲಾಗುತ್ತದೆ. ಯಾವ ಶಾರ್ಟ್‌ಕಟ್ ಇಲ್ಲ.' },
        { title: 'ಪ್ರತಿದಿನ ಕೈಯಾರೆ', description: 'ಪ್ರತಿ ಮೊಮೊ ಕೈಯಾರೆ ಮಡಚಲಾಗುತ್ತದೆ — ಅಜ್ಜಿ ಮಾಡುತ್ತಿದ್ದಂತೆ. ಯಾವ ಯಂತ್ರವಿಲ್ಲ, ಕೇವಲ ಪ್ರೀತಿ.' },
        { title: 'ಅಸಲಿ ರುಚಿ',       description: 'ತಲೆಮಾರುಗಳಿಂದ ಬಂದ ಪಾಕವಿಧಾನಗಳು. ನಕಲಿ ಮಾಡಲು ಸಾಧ್ಯವಾಗದ ಆ ನಿಜವಾದ ಮನೆ ರುಚಿ.' },
        { title: 'ಜೇಬಿಗೆ ತಕ್ಕಂತೆ',  description: 'ಕೇವಲ ₹60 ರಿಂದ ಶ್ರೇಷ್ಠ ಗುಣಮಟ್ಟದ ಮೊಮೊ. ಏಕೆಂದರೆ ಎಲ್ಲರೂ ಉತ್ತಮ ಊಟಕ್ಕೆ ಅರ್ಹರು.' },
        { title: 'ಬಿಸಿ ಮತ್ತು ಫಾಸ್ಟ್', description: 'ನಿಮಿಷಗಳಲ್ಲಿ ಆರ್ಡರ್‌ಗೆ ತಾಜಾ ಆವಿ ಮಾಡಲಾಗುತ್ತದೆ. ಇಷ್ಟು ಒಳ್ಳೆಯ ವಿಷಯಕ್ಕಾಗಿ ನೀವೆಂದೂ ತುಂಬಾ ಕಾಯಬೇಕಾಗಿಲ್ಲ.' },
      ],
      ctaTitle:  'ಸ್ವತಃ ರುಚಿ ನೋಡಿ',
      ctaBody:   'ಮಾತುಗಳು ನ್ಯಾಯ ಮಾಡಲಾರವು. ನೀವು ನಂಬಲು ಒಂದು ತಿನ್ನಬೇಕು.',
      ctaButton: '📍 ನಮ್ಮ ಸ್ಟಾಲ್ ಹುಡುಕಿ',
    },

    location: {
      eyebrow:  '📍 ಭೇಟಿ ನೀಡಿ',
      title1:   'ಬನ್ನಿ ಹುಡುಕಿ',
      title2:   'ಆ ಮಾಂತ್ರಿಕತೆ',
      subtitle: 'ನಾವು ಬೀದಿ ಆಹಾರ ದೃಶ್ಯದ ಹೃದಯದಲ್ಲಿ ಇದ್ದೇವೆ. ನೀವು ನಮ್ಮನ್ನು ನೋಡುವ ಮೊದಲು ವಾಸನೆ ಗ್ರಹಿಸುತ್ತೀರಿ!',
      address: {
        title: 'ನಮ್ಮ ವಿಳಾಸ',
        lines: ['HDFC ಬ್ಯಾಂಕ್ ಹತ್ತಿರ, ಬ್ರೂಕ್‌ಫೀಲ್ಡ್', 'ಬೆಂಗಳೂರು – 560037, ಕರ್ನಾಟಕ, ಭಾರತ'],
      },
      hours: {
        title: 'ತೆರೆದಿರುವ ಸಮಯ',
        badge: 'ಈಗ ತೆರೆದಿದೆ',
        rows: [
          { day: 'ಸೋಮವಾರ – ಶನಿವಾರ', time: '4:00 PM – 8:30 PM' },
          { day: 'ಭಾನುವಾರ',          time: 'ಮುಚ್ಚಿರುತ್ತದೆ' },
        ],
      },
      phone: { title: 'ಕರೆ / WhatsApp' },
      insta: { title: 'ನಮ್ಮನ್ನು ಅನುಸರಿಸಿ', handle: '@themomomakers' },
      map: {
        pinLabel: 'ದ ಮೋಮೋ ಮೇಕರ್ಸ್',
        pinSub:   'HDFC ಬ್ಯಾಂಕ್ ಹತ್ತಿರ, ಬ್ರೂಕ್‌ಫೀಲ್ಡ್',
        directions: 'Maps ನಲ್ಲಿ ದಿಕ್ಕುಗಳನ್ನು ಪಡೆಯಿರಿ',
      },
    },

    footer: {
      tagline:    'ಮಾಂತ್ರಿಕ ರುಚಿ ಅನುಭವಿಸಿ. ಪ್ರತಿದಿನ ತಾಜಾ ಪದಾರ್ಥಗಳು ಮತ್ತು ಸಾಕಷ್ಟು ಪ್ರೀತಿಯಿಂದ ಕೈಯಾರೆ ಮಾಡಿದ ಮೊಮೊ.',
      ctaTitle:   'ಕ್ರೇವಿಂಗ್ ಕಾಯುವುದಿಲ್ಲ.',
      ctaBody:    'ಅಟ್ಟಿಬೆಲೆಯಲ್ಲಿ ಬನ್ನಿ — ನಾವು ನಿಮಗಾಗಿ ಒಂದು ಪ್ಲೇಟ್ ಸಿದ್ಧ ಮಾಡಿರುತ್ತೇವೆ.',
      ctaButton:  '📍 ನಮ್ಮ ಸ್ಟಾಲ್ ಹುಡುಕಿ',
      quickLinks: 'ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು',
      followUs:   'ನಮ್ಮನ್ನು ಅನುಸರಿಸಿ',
      tagUs:      'ನಿಮ್ಮ ಮೊಮೊ ಫೋಟೋಗಳಲ್ಲಿ ನಮ್ಮನ್ನು ಟ್ಯಾಗ್ ಮಾಡಿ!',
      copyright:  '© {year} ದ ಮೋಮೋ ಮೇಕರ್ಸ್. ಎಲ್ಲ ಹಕ್ಕುಗಳೂ ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',
      madeWith:   'ಮಾಡಿದ್ದು',
      momoLovers: 'ಮೊಮೊ ಪ್ರಿಯರಿಗಾಗಿ',
      links: [
        { label: 'ಮೆನು',          href: '#menu'     },
        { label: 'ನಮ್ಮ ಕಥೆ',     href: '#story'    },
        { label: 'ಏಕೆ ನಾವು?',    href: '#features' },
        { label: 'ಭೇಟಿ ನೀಡಿ',    href: '#location' },
      ],
    },
  },
}

export const langMeta = {
  en: { label: 'EN', full: 'English' },
  hi: { label: 'HI', full: 'हिंदी'   },
  kn: { label: 'ಕನ', full: 'ಕನ್ನಡ'   },
}
