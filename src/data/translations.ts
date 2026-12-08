import { Language } from '../types/loft';

export const UI_COPY: Record<
  Language,
  {
    nav: {
      home: string;
      about: string;
      racing: string;
      fancy: string;
      breeds: string;
      available: string;
      contact: string;
      admin: string;
    };
    hero: {
      exploreCta: string;
      whatsappCta: string;
      stripLocationLabel: string;
      stripBloodlinesLabel: string;
      stripBloodlinesValue: string;
      stripOwnerLabel: string;
      stripPhoneLabel: string;
    };
    about: {
      kicker: string;
      pillar1Title: string;
      pillar1Desc: string;
      pillar2Title: string;
      pillar2Desc: string;
      pillar3Title: string;
      pillar3Desc: string;
    };
    showcase: {
      racingKicker: string;
      racingTitle: string;
      fancyKicker: string;
      fancyTitle: string;
      viewRacingStock: string;
      viewFancyStock: string;
      racingTraits: string[];
      fancyTraits: string[];
    };
    breeds: {
      kicker: string;
      title: string;
      subtitle: string;
      allFilter: string;
      racingFilter: string;
      fancyFilter: string;
      originLabel: string;
      plumageLabel: string;
      filterStockBtn: string;
    };
    catalog: {
      kicker: string;
      title: string;
      subtitle: string;
      demoNoticeTitle: string;
      demoNoticeBody: string;
      filterAll: string;
      filterRacing: string;
      filterFancy: string;
      statusAll: string;
      statusAvailable: string;
      statusSold: string;
      searchPlaceholder: string;
      availableBadge: string;
      soldBadge: string;
      demoTag: string;
      ageLabel: string;
      breedLabel: string;
      ringLabel: string;
      plumageLabel: string;
      viewDetails: string;
      inquireWhatsapp: string;
      emptyTitle: string;
      emptyBody: string;
      resetFilters: string;
      closeModal: string;
    };
    contact: {
      kicker: string;
      title: string;
      subtitle: string;
      ownerLabel: string;
      phoneLabel: string;
      locationLabel: string;
      callNow: string;
      whatsappDirect: string;
      formTitle: string;
      nameField: string;
      namePlaceholder: string;
      phoneField: string;
      phonePlaceholder: string;
      pigeonSelectLabel: string;
      generalInquiryOption: string;
      messageField: string;
      messagePlaceholder: string;
      sendWhatsappBtn: string;
      copyMessageBtn: string;
      copiedConfirmation: string;
    };
    footer: {
      rights: string;
      ownerPortal: string;
    };
    admin: {
      title: string;
      subtitle: string;
      signInPrompt: string;
      emailLabel: string;
      passwordLabel: string;
      emailSignInBtn: string;
      orDivider: string;
      signInBtn: string;
      signOutBtn: string;
      verifyEmailTitle: string;
      verifyEmailBody: string;
      sendVerificationBtn: string;
      sendingVerification: string;
      verificationSent: string;
      refreshVerificationBtn: string;
      unauthorizedTitle: string;
      unauthorizedBody: string;
      tabInventory: string;
      tabContent: string;
      addNewBtn: string;
      editBtn: string;
      deleteBtn: string;
      markSold: string;
      markAvailable: string;
      seedDemoBtn: string;
      seeding: string;
      saveListing: string;
      cancel: string;
      uploadPhoto: string;
      uploading: string;
      photoUrlLabel: string;
      presetLabel: string;
      saveContentBtn: string;
      savedSuccess: string;
      confirmDelete: string;
      liveCountLabel: string;
      availableCountLabel: string;
      soldCountLabel: string;
    };
  }
> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      racing: 'Racing',
      fancy: 'Fancy',
      breeds: 'Breeds',
      available: 'For Sale',
      contact: 'Contact',
      admin: 'Owner Admin',
    },
    hero: {
      exploreCta: 'Explore Available Pigeons',
      whatsappCta: 'WhatsApp +94770108615',
      stripLocationLabel: 'Loft Location',
      stripBloodlinesLabel: 'Specialties',
      stripBloodlinesValue: 'Racing Homers & Fancy Breeds',
      stripOwnerLabel: 'Loft Owner',
      stripPhoneLabel: 'Phone & WhatsApp',
    },
    about: {
      kicker: 'About AASH LOFT',
      pillar1Title: 'Coastal Endurance Conditioning',
      pillar1Desc: 'Birds mature in Pesalai sea breezes, developing strong wing cadence and reliable orientation.',
      pillar2Title: 'Clean Ventilated Teak Loft',
      pillar2Desc: 'Daily hygiene, mineral grit, and balanced multi-grain feeding preserve vibrant feather sheen.',
      pillar3Title: 'Transparent Lineage & Guidance',
      pillar3Desc: 'Honest age, ring records, and after-care advice directly from P. Anthonythas.',
    },
    showcase: {
      racingKicker: 'Performance Homers',
      racingTitle: 'Racing Pigeons',
      fancyKicker: 'Ornamental Show Lines',
      fancyTitle: 'Fancy Pigeons',
      viewRacingStock: 'Browse Racing Pigeons',
      viewFancyStock: 'Browse Fancy Pigeons',
      racingTraits: [
        'Blue-bar, dark checker, charcoal slate & ash-red mealy lines',
        'Iridescent emerald-violet neck plumage & clear orange-pearl eyes',
        'Compact muscular keel built for Sri Lankan coastal routes',
      ],
      fancyTraits: [
        'Bronze-laced Oriental Frill, Modena, Lahore & Archangel varieties',
        'Balanced crest symmetry, clean feather lacing & calm aviary nature',
        'Raised in clean shaded bays with individual health monitoring',
      ],
    },
    breeds: {
      kicker: 'Breed Encyclopedia',
      title: 'Different Pigeon Breeds',
      subtitle:
        'Explore the distinct racing homing strains and ornamental fancy breeds represented in Sri Lankan aviculture.',
      allFilter: 'All Breeds',
      racingFilter: 'Racing Strains',
      fancyFilter: 'Fancy Breeds',
      originLabel: 'Lineage',
      plumageLabel: 'Plumage',
      filterStockBtn: 'Check Availability',
    },
    catalog: {
      kicker: 'Loft Directory',
      title: 'Available Pigeons for Sale',
      subtitle: 'Inspect photos, breed lineage, age, and pricing in Sri Lankan Rupees (LKR).',
      demoNoticeTitle: 'Sample Demo Listings Shown',
      demoNoticeBody:
        'These initial listings are sample demonstration profiles so you can preview the layout. Live loft inventory can be added or updated anytime from the Owner Admin Dashboard.',
      filterAll: 'All Categories',
      filterRacing: 'Racing Pigeons',
      filterFancy: 'Fancy Pigeons',
      statusAll: 'All Status',
      statusAvailable: 'Available',
      statusSold: 'Sold',
      searchPlaceholder: 'Search by pigeon name or breed...',
      availableBadge: 'Available',
      soldBadge: 'Sold',
      demoTag: 'Sample Demo',
      ageLabel: 'Age',
      breedLabel: 'Breed',
      ringLabel: 'Ring No',
      plumageLabel: 'Plumage',
      viewDetails: 'Details',
      inquireWhatsapp: 'Inquire on WhatsApp',
      emptyTitle: 'No pigeons match these filters',
      emptyBody: 'Try switching categories or clearing your search text to view more listings.',
      resetFilters: 'Reset Filters',
      closeModal: 'Close',
    },
    contact: {
      kicker: 'Direct Loft Inquiries',
      title: 'Contact Us',
      subtitle:
        'Speak directly with owner P. Anthonythas for current availability, loft visits in Pesalai, Mannar, or transport arrangements across Sri Lanka.',
      ownerLabel: 'Owner',
      phoneLabel: 'Phone / WhatsApp',
      locationLabel: 'Location',
      callNow: 'Call 0770108615',
      whatsappDirect: 'Chat on WhatsApp',
      formTitle: 'Send a Direct WhatsApp Inquiry',
      nameField: 'Your Name',
      namePlaceholder: 'Enter your full name',
      phoneField: 'Your Phone Number',
      phonePlaceholder: 'e.g. 077 123 4567',
      pigeonSelectLabel: 'Pigeon / Topic of Interest',
      generalInquiryOption: 'General Loft & Availability Inquiry',
      messageField: 'Message',
      messagePlaceholder: 'Ask about availability, bloodline, or transport...',
      sendWhatsappBtn: 'Open in WhatsApp',
      copyMessageBtn: 'Copy Inquiry Text',
      copiedConfirmation: 'Inquiry text copied!',
    },
    footer: {
      rights: 'AASH LOFT PESALAI, MANNAR · Sri Lanka',
      ownerPortal: 'Owner Admin Dashboard',
    },
    admin: {
      title: 'Owner Admin Dashboard',
      subtitle: 'Manage pigeon listings, availability, photos, and bilingual website content.',
      signInPrompt:
        'Sign in with an authorized administrator Email & Password or Google account to manage pigeon listings and website content.',
      emailLabel: 'Email Address',
      passwordLabel: 'Password',
      emailSignInBtn: 'Sign in with Email',
      orDivider: 'or',
      signInBtn: 'Sign in with Google',
      signOutBtn: 'Sign Out',
      verifyEmailTitle: 'Email Verification Required',
      verifyEmailBody:
        'Please verify your email address before accessing the Admin Dashboard. Click the button below to receive a verification link, open the link in your inbox, then refresh your status.',
      sendVerificationBtn: 'Send Verification Email',
      sendingVerification: 'Sending...',
      verificationSent:
        'Verification email sent. Please check your inbox (and spam folder), click the link, then click Refresh Status.',
      refreshVerificationBtn: 'Refresh Verification Status',
      unauthorizedTitle: 'Access Restricted to Loft Owner',
      unauthorizedBody:
        'This account is not listed as an authorized administrator for AASH LOFT PESALAI, MANNAR.',
      tabInventory: 'Pigeon Listings',
      tabContent: 'Website Content',
      addNewBtn: 'Add New Pigeon',
      editBtn: 'Edit',
      deleteBtn: 'Delete',
      markSold: 'Mark Sold',
      markAvailable: 'Mark Available',
      seedDemoBtn: 'Load Sample Demo Listings to Database',
      seeding: 'Loading...',
      saveListing: 'Save Pigeon Listing',
      cancel: 'Cancel',
      uploadPhoto: 'Upload Photo',
      uploading: 'Uploading...',
      photoUrlLabel: 'Photo URL or Asset Path',
      presetLabel: 'Or Choose Loft Studio Photo',
      saveContentBtn: 'Save Website Content',
      savedSuccess: 'Saved to Firebase successfully.',
      confirmDelete: 'Delete this pigeon listing permanently?',
      liveCountLabel: 'Total Listings',
      availableCountLabel: 'Available',
      soldCountLabel: 'Sold',
    },
  },
  ta: {
    nav: {
      home: 'முகப்பு',
      about: 'எங்களைப் பற்றி',
      racing: 'பந்தயப் புறாக்கள்',
      fancy: 'அழகுப் புறாக்கள்',
      breeds: 'இனங்கள்',
      available: 'விற்பனைக்கு',
      contact: 'தொடர்பு',
      admin: 'நிர்வாகம்',
    },
    hero: {
      exploreCta: 'விற்பனைப் புறாக்களைப் பார்க்க',
      whatsappCta: 'WhatsApp +94770108615',
      stripLocationLabel: 'இடம்',
      stripBloodlinesLabel: 'சிறப்புப் பிரிவுகள்',
      stripBloodlinesValue: 'பந்தய ஹோமர் & அழகு புறாக்கள்',
      stripOwnerLabel: 'உரிமையாளர்',
      stripPhoneLabel: 'தொலைபேசி & WhatsApp',
    },
    about: {
      kicker: 'ஆஷ் லாஃப்ட் பற்றி',
      pillar1Title: 'கடற்கரைக் காற்றில் பறப்பு பயிற்சி',
      pillar1Desc: 'பேசாலையின் கடற்கரைக் காற்றில் வளர்வதால் வலுவான இறக்கை வலிமையும் திசை அறியும் திறனும் உருவாகிறது.',
      pillar2Title: 'சுத்தமான காற்றோட்டமான கூண்டு',
      pillar2Desc: 'தினசரி சுத்தம், கனிம உணவுகள் மற்றும் சமச்சீர் தானியங்களால் ஆரோக்கியமும் இறகு மினுமினுப்பும் காக்கப்படுகிறது.',
      pillar3Title: 'நேர்மையான வழித்தோன்றல் தகவல்',
      pillar3Desc: 'வயது, வளைய எண் மற்றும் வளர்ப்பு ஆலோசனைகள் உரிமையாளர் பி. அந்தோணிதாஸ் அவர்களால் நேரடியாக வழங்கப்படுகிறது.',
    },
    showcase: {
      racingKicker: 'திறன்மிகு ஹோமர் வரிசை',
      racingTitle: 'பந்தயப் புறாக்கள்',
      fancyKicker: 'அழகு மற்றும் காட்சி இனங்கள்',
      fancyTitle: 'அழகுப் புறாக்கள்',
      viewRacingStock: 'பந்தயப் புறாக்களைப் பார்க்க',
      viewFancyStock: 'அழகுப் புறாக்களைப் பார்க்க',
      racingTraits: [
        'நீலப் பட்டை, கருப்பு செக்கர், சிலேட் மற்றும் செம்பழுப்பு மீலி இனங்கள்',
        'பச்சை-ஊதா கழுத்து மினுமினுப்பும் தெளிவான ஆரஞ்சு-முத்து கண்களும்',
        'இலங்கை கடற்கரைப் பாதைகளுக்கு ஏற்ற வலுவான மார்பு அமைப்பு',
      ],
      fancyTraits: [
        'வெண்கல ஓரியண்டல் ஃபிரில், மொடெனா, லாகூர் மற்றும் ஆர்க்கேஞ்சல் இனங்கள்',
        'அழகிய கொண்டை அமைப்பு, சீரான இறகு அலங்காரம் மற்றும் அமைதியான குணம்',
        'சுத்தமான நிழலான கூண்டுகளில் தனிப்பட்ட ஆரோக்கியக் கண்காணிப்புடன் வளர்ப்பு',
      ],
    },
    breeds: {
      kicker: 'புறா இனக் களஞ்சியம்',
      title: 'பல்வேறு புறா இனங்கள்',
      subtitle:
        'இலங்கை புறா வளர்ப்பில் பிரபலமான பல்வேறு பந்தய ஹோமர் மற்றும் அழகு புறா இனங்களை அறிந்து கொள்ளுங்கள்.',
      allFilter: 'அனைத்து இனங்களும்',
      racingFilter: 'பந்தய இனங்கள்',
      fancyFilter: 'அழகு இனங்கள்',
      originLabel: 'வம்சாவளி',
      plumageLabel: 'இறகு நிறம்',
      filterStockBtn: 'கையிருப்பு பார்க்க',
    },
    catalog: {
      kicker: 'புறாக்கள் பட்டியல்',
      title: 'விற்பனைக்கு உள்ள புறாக்கள்',
      subtitle: 'புகைப்படங்கள், இனம், வயது மற்றும் இலங்கை ரூபாய் (LKR) விலையைப் பார்வையிடுங்கள்.',
      demoNoticeTitle: 'மாதிரிப் புறாப் பட்டியல் (Demo)',
      demoNoticeBody:
        'தற்போது காட்டப்படும் பதிவுகள் வடிவமைப்பைப் பார்வையிடுவதற்கான மாதிரிப் பதிவுகளாகும். உரிமையாளர் நிர்வாகப் பகுதியின் மூலம் உண்மையான புறாக்களைச் சேர்க்கலாம் அல்லது மாற்றலாம்.',
      filterAll: 'அனைத்தும்',
      filterRacing: 'பந்தயப் புறாக்கள்',
      filterFancy: 'அழகுப் புறாக்கள்',
      statusAll: 'அனைத்து நிலைகளும்',
      statusAvailable: 'விற்பனைக்கு உள்ளது',
      statusSold: 'விற்பனையானது',
      searchPlaceholder: 'புறாவின் பெயர் அல்லது இனத்தைத் தேடுங்கள்...',
      availableBadge: 'விற்பனைக்கு உள்ளது',
      soldBadge: 'விற்பனையானது',
      demoTag: 'மாதிரிப் பதிவு',
      ageLabel: 'வயது',
      breedLabel: 'இனம்',
      ringLabel: 'வளைய எண்',
      plumageLabel: 'நிறம்',
      viewDetails: 'முழு விபரம்',
      inquireWhatsapp: 'WhatsApp மூலம் கேட்க',
      emptyTitle: 'தேடலுக்குப் பொருந்தும் புறாக்கள் இல்லை',
      emptyBody: 'வகைப் பிரிவுகளை மாற்றி அல்லது தேடலை அழித்து மீண்டும் பார்க்கவும்.',
      resetFilters: 'வடிகட்டிகளை மீட்டமை',
      closeModal: 'மூடுக',
    },
    contact: {
      kicker: 'நேரடித் தொடர்பு',
      title: 'எங்களைத் தொடர்பு கொள்ள',
      subtitle:
        'தற்போதைய புறாக்கள், பேசாலை மன்னார் கூண்டுப் பார்வை மற்றும் இலங்கை முழுவதுமான போக்குவரத்து விவரங்களுக்கு உரிமையாளர் பி. அந்தோணிதாஸ் அவர்களைத் தொடர்பு கொள்ளவும்.',
      ownerLabel: 'உரிமையாளர்',
      phoneLabel: 'தொலைபேசி / WhatsApp',
      locationLabel: 'இடம்',
      callNow: 'அழைக்க 0770108615',
      whatsappDirect: 'WhatsApp-இல் பேச',
      formTitle: 'நேரடி WhatsApp செய்தி அனுப்புக',
      nameField: 'உங்கள் பெயர்',
      namePlaceholder: 'உங்கள் பெயரை உள்ளிடவும்',
      phoneField: 'உங்கள் தொலைபேசி எண்',
      phonePlaceholder: 'உதா: 077 123 4567',
      pigeonSelectLabel: 'விருப்பமான புறா / தலைப்பு',
      generalInquiryOption: 'பொதுவான புறா & கையிருப்பு விசாரணை',
      messageField: 'செய்தி',
      messagePlaceholder: 'விலை, இனம் அல்லது போக்குவரத்து குறித்து கேளுங்கள்...',
      sendWhatsappBtn: 'WhatsApp-இல் அனுப்பு',
      copyMessageBtn: 'செய்தியை நகலெடு',
      copiedConfirmation: 'செய்தி நகலெடுக்கப்பட்டது!',
    },
    footer: {
      rights: 'ஆஷ் லாஃப்ட் பேசாலை, மன்னார் · இலங்கை',
      ownerPortal: 'உரிமையாளர் நிர்வாகப் பகுதி',
    },
    admin: {
      title: 'உரிமையாளர் நிர்வாகப் பகுதி',
      subtitle: 'புறா பட்டியல்கள், விலை, விற்பனை நிலை, புகைப்படங்கள் மற்றும் இணையதள தகவல்களை நிர்வகிக்கவும்.',
      signInPrompt:
        'புறா பட்டியல்கள் மற்றும் இணையதள தகவல்களை நிர்வகிக்க அங்கீகரிக்கப்பட்ட நிர்வாகி மின்னஞ்சல்/கடவுச்சொல் அல்லது Google கணக்கு மூலம் உள்நுழையவும்.',
      emailLabel: 'மின்னஞ்சல் முகவரி',
      passwordLabel: 'கடவுச்சொல்',
      emailSignInBtn: 'மின்னஞ்சல் மூலம் உள்நுழையவும்',
      orDivider: 'அல்லது',
      signInBtn: 'Google மூலம் உள்நுழையவும்',
      signOutBtn: 'வெளியேறு',
      verifyEmailTitle: 'மின்னஞ்சல் உறுதிப்படுத்தல் தேவை',
      verifyEmailBody:
        'நிர்வாகப் பகுதியை அணுக உங்கள் மின்னஞ்சல் முகவரியை உறுதிப்படுத்த வேண்டும். கீழே உள்ள பொத்தானை அழுத்தி உறுதிப்படுத்தல் இணைப்பைப் பெற்று, மின்னஞ்சலில் உள்ள இணைப்பைக் கிளிக் செய்த பின் நிலையைப் புதுப்பிக்கவும்.',
      sendVerificationBtn: 'உறுதிப்படுத்தல் மின்னஞ்சலை அனுப்பு',
      sendingVerification: 'அனுப்பப்படுகிறது...',
      verificationSent:
        'உறுதிப்படுத்தல் மின்னஞ்சல் அனுப்பப்பட்டது. உங்கள் இன்பாக்ஸ் அல்லது ஸ்பேம் கோப்புறையைச் சரிபார்த்து இணைப்பைக் கிளிக் செய்த பின் புதுப்பிக்கவும்.',
      refreshVerificationBtn: 'உறுதிப்படுத்தல் நிலையைப் புதுப்பி',
      unauthorizedTitle: 'உரிமையாளருக்கு மட்டுமே அனுமதி',
      unauthorizedBody: 'இந்தக் கணக்கிற்கு ஆஷ் லாஃப்ட் பேசாலை, மன்னார் நிர்வாக அனுமதி இல்லை.',
      tabInventory: 'புறாக்கள் பட்டியல்',
      tabContent: 'இணையதள தகவல்கள்',
      addNewBtn: 'புதிய புறா சேர்க்க',
      editBtn: 'திருத்து',
      deleteBtn: 'நீக்கு',
      markSold: 'விற்பனையானது எனக் குறி',
      markAvailable: 'விற்பனைக்கு உள்ளது எனக் குறி',
      seedDemoBtn: 'மாதிரிப் புறாக்களை தரவுத்தளத்தில் ஏற்றவும்',
      seeding: 'ஏற்றப்படுகிறது...',
      saveListing: 'புறா விபரத்தை சேமி',
      cancel: 'ரத்து செய்',
      uploadPhoto: 'புகைப்படம் பதிவேற்று',
      uploading: 'பதிவேற்றப்படுகிறது...',
      photoUrlLabel: 'புகைப்பட இணைப்பு (URL)',
      presetLabel: 'அல்லது ஸ்டுடியோ புகைப்படத்தைத் தேர்ந்தெடுக்கவும்',
      saveContentBtn: 'இணையதள தகவல்களை சேமி',
      savedSuccess: 'Firebase-இல் வெற்றிகரமாக சேமிக்கப்பட்டது.',
      confirmDelete: 'இந்தப் புறா பதிவை நிரந்தரமாக நீக்கவா?',
      liveCountLabel: 'மொத்த புறாக்கள்',
      availableCountLabel: 'விற்பனைக்கு',
      soldCountLabel: 'விற்பனையானவை',
    },
  },
};
