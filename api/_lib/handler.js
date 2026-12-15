var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// src/catalog/products.ts
var HERO_IMAGE, DAISY_TOTE_IMAGE, TULIP_BOUQUET_IMAGE, LAVENDER_CARDIGAN_IMAGE, TEDDY_PLUSHIE_IMAGE, ACCESSORIES_FLATLAY_IMAGE, FEATURED_CATEGORIES, TRENDING_COLLECTIONS, PRODUCTS, INSTAGRAM_GALLERY;
var init_products = __esm({
  "src/catalog/products.ts"() {
    HERO_IMAGE = "/src/assets/images/hero_crochet_boutique_1795971580208.jpg";
    DAISY_TOTE_IMAGE = "/src/assets/images/product_daisy_tote_1795971580619.jpg";
    TULIP_BOUQUET_IMAGE = "/src/assets/images/product_tulip_bouquet_1795971581348.jpg";
    LAVENDER_CARDIGAN_IMAGE = "/src/assets/images/product_lavender_cardigan_1795971581030.jpg";
    TEDDY_PLUSHIE_IMAGE = "/src/assets/images/product_teddy_plushie_1795971581919.jpg";
    ACCESSORIES_FLATLAY_IMAGE = "/src/assets/images/product_coquette_accessories_1795971582532.jpg";
    FEATURED_CATEGORIES = [
      {
        id: "bags",
        name: "Crochet Bags",
        subtitle: "Daisy totes, granny carryalls & coquette pouches",
        motif: "daisy-tote",
        accentHex: "#E8B8C8",
        image: DAISY_TOTE_IMAGE
      },
      {
        id: "flowers",
        name: "Crochet Flowers",
        subtitle: "Everlasting tulip bouquets, roses & daisies",
        motif: "tulip-bouquet",
        accentHex: "#CBB9E2",
        image: TULIP_BOUQUET_IMAGE
      },
      {
        id: "clothing",
        name: "Crochet Clothing",
        subtitle: "Breezy halter tops, shrugs & meadow skirts",
        motif: "halter-top",
        accentHex: "#E5B7C5"
      },
      {
        id: "sweaters",
        name: "Crochet Sweaters",
        subtitle: "Heirloom granny cardigans & cloud pullovers",
        motif: "cardigan",
        accentHex: "#BFAAD9",
        image: LAVENDER_CARDIGAN_IMAGE
      },
      {
        id: "gloves",
        name: "Crochet Gloves",
        subtitle: "Cozy scalloped fingerless mittens & wristlets",
        motif: "gloves",
        accentHex: "#CFAAC0"
      },
      {
        id: "accessories",
        name: "Crochet Accessories",
        subtitle: "Coquette bows, bucket hats & floral clips",
        motif: "hair-bow",
        accentHex: "#DF9EB2",
        image: ACCESSORIES_FLATLAY_IMAGE
      },
      {
        id: "plushies",
        name: "Crochet Plushies",
        subtitle: "Heirloom teddy bears, bunnies & amigurumi",
        motif: "teddy-bear",
        accentHex: "#E8D5C4",
        image: TEDDY_PLUSHIE_IMAGE
      },
      {
        id: "home-decor",
        name: "Crochet Home Decor",
        subtitle: "Pastel cushions, scalloped coasters & throws",
        motif: "cushion",
        accentHex: "#C6B6DC"
      }
    ];
    TRENDING_COLLECTIONS = [
      {
        id: "crochet-fashion",
        name: "Crochet Fashion",
        description: "Granny square cardigans, oversized sweaters, airy crop tops, shrugs, skirts, bucket hats & leg warmers."
      },
      {
        id: "crochet-bags",
        name: "Crochet Bags",
        description: "Daisy totes, pastel granny bags, mini shoulder bags, clutches, flower market & heart-shaped bags."
      },
      {
        id: "crochet-accessories",
        name: "Crochet Accessories",
        description: "Fingerless gloves, headbands, coquette hair bows, scrunchies, flower clips, phone charms & butterflies."
      },
      {
        id: "crochet-flowers",
        name: "Crochet Flowers",
        description: "Everlasting tulip bouquets, sunlit sunflowers, velvet-feel roses, daisies, lavender sprigs & mixed bouquets."
      },
      {
        id: "crochet-plushies",
        name: "Crochet Plushies",
        description: "Mini teddy bears, floppy-ear bunnies, sleepy cats, pocket ducks, strawberry plushies & custom amigurumi."
      },
      {
        id: "crochet-home-decor",
        name: "Crochet Home Decor",
        description: "Heirloom cushion covers, petal coasters, mini plant pot wraps, throws, table runners & hanging vines."
      }
    ];
    PRODUCTS = [
      // ================= BEST SELLERS & FLAGSHIP PIECES =================
      {
        id: "crochet-daisy-tote-bag",
        slug: "crochet-daisy-tote-bag",
        name: "Crochet Daisy Tote Bag",
        category: "bags",
        categoryLabel: "Crochet Bags",
        collection: "crochet-bags",
        collectionLabel: "Crochet Bags",
        price: 3850,
        shortDescription: "Hand-joined cream cotton tote adorned with raised pastel daisy granny squares.",
        description: "Woven stitch by stitch using soft 100% combed cotton yarn, this roomy daisy tote brings effortless cottagecore charm to everyday errands, university days, and weekend coffee runs. Features reinforced wide straps and a breathable cotton lining.",
        colors: [
          { name: "Blush & Cream", hex: "#F2B8C6", accentHex: "#F4D160" },
          { name: "Lavender & Ivory", hex: "#C6B3E0", accentHex: "#F4D160" },
          { name: "Dusty Rose & Oat", hex: "#C78A9B", accentHex: "#F7E7CE" }
        ],
        sizes: ['Standard (14" \xD7 13")', 'Oversized (16" \xD7 15")'],
        motif: "daisy-tote",
        primaryImage: DAISY_TOTE_IMAGE,
        secondaryLifestyleImage: HERO_IMAGE,
        preparationTime: "4\u20136 business days",
        yarnMaterial: "100% Combed Milk Cotton with soft cotton lining",
        careInstructions: "Spot clean or hand wash cold with mild soap; dry flat away from direct sunlight.",
        isBestSeller: true,
        isNewArrival: false,
        dimensions: "36 cm \xD7 33 cm, 26 cm strap drop"
      },
      {
        id: "handmade-tulip-bouquet",
        slug: "handmade-tulip-bouquet",
        name: "Handmade Tulip Bouquet",
        category: "flowers",
        categoryLabel: "Crochet Flowers",
        collection: "crochet-flowers",
        collectionLabel: "Crochet Flowers",
        price: 2600,
        shortDescription: "Everlasting pastel pink, lavender, and cream crocheted tulips wrapped with satin ribbon.",
        description: "Flowers that never wilt. Each tulip petal and sage-green leaf is tightly sculpted by hand around flexible floral stems, wrapped in textured parchment paper and finished with a dusty rose satin ribbon\u2014a keepsake gift for birthdays, anniversaries, or bedside styling.",
        colors: [
          { name: "Pastel Trio", hex: "#EFAEC0", accentHex: "#C3B1E1" },
          { name: "Lavender Fields", hex: "#C2AEE0", accentHex: "#94AE89" },
          { name: "Blush Rose", hex: "#E39AAE", accentHex: "#F3E8D9" }
        ],
        sizes: ["5 Stems", "9 Stems (Featured)", "12 Stems"],
        motif: "tulip-bouquet",
        primaryImage: TULIP_BOUQUET_IMAGE,
        secondaryLifestyleImage: HERO_IMAGE,
        preparationTime: "2\u20134 business days",
        yarnMaterial: "4-ply Milk Cotton yarn with bendable wire stems",
        careInstructions: "Dust lightly with a soft brush; keep dry to preserve crisp petal shaping.",
        isBestSeller: true,
        isNewArrival: true,
        dimensions: "Approx. 34 cm height"
      },
      {
        id: "lavender-granny-square-cardigan",
        slug: "lavender-granny-square-cardigan",
        name: "Lavender Granny Square Cardigan",
        category: "sweaters",
        categoryLabel: "Crochet Sweaters",
        collection: "crochet-fashion",
        collectionLabel: "Crochet Fashion",
        price: 6850,
        shortDescription: "Cozy hand-pieced granny square cardigan in soft lavender, dusty rose, sage & cream.",
        description: "Over 42 individual floral granny squares are crocheted, blocked, and invisibly joined by hand to create this relaxed-fit heirloom cardigan. Finished with ribbed ivory cuffs, cozy balloon sleeves, and a soft drape made for cool evenings.",
        colors: [
          { name: "Lavender Meadow", hex: "#B9A3D6", accentHex: "#D598A8" },
          { name: "Dusty Rose & Cream", hex: "#CF93A6", accentHex: "#F5EDE4" },
          { name: "Soft Lilac & Sage", hex: "#C7B6DE", accentHex: "#9BB095" }
        ],
        sizes: ["S / M (Relaxed)", "M / L (Oversized)", "XL"],
        motif: "cardigan",
        primaryImage: LAVENDER_CARDIGAN_IMAGE,
        secondaryLifestyleImage: HERO_IMAGE,
        preparationTime: "7\u201310 business days",
        yarnMaterial: "Ultra-soft Anti-Pill Cotton-Acrylic Blend",
        careInstructions: "Hand wash cool and lay flat on a towel to dry; never hang wet.",
        isBestSeller: true,
        isNewArrival: false,
        dimensions: "Length 58 cm, relaxed drop shoulder"
      },
      {
        id: "coquette-crochet-hair-bow",
        slug: "coquette-crochet-hair-bow",
        name: "Coquette Crochet Hair Bow",
        category: "accessories",
        categoryLabel: "Crochet Accessories",
        collection: "crochet-accessories",
        collectionLabel: "Crochet Accessories",
        price: 750,
        shortDescription: "Delicate scalloped-edge crochet hair bow mounted on a snug alligator clip.",
        description: "Romantic, dainty, and textured\u2014this coquette hair bow features fine picot scalloped edges and a wrapped center knot for crisp structure without stiffness. Clips effortlessly onto half-up hairstyles, braids, or tote straps.",
        colors: [
          { name: "Dusty Rose", hex: "#D992A6", accentHex: "#F6E8EC" },
          { name: "Soft Lavender", hex: "#BFAAD9", accentHex: "#EFEAF6" },
          { name: "Vanilla Cream", hex: "#EFE5DA", accentHex: "#D992A6" }
        ],
        sizes: ["Classic (12 cm)", "Oversized Ribbon (16 cm)"],
        motif: "hair-bow",
        secondaryLifestyleImage: ACCESSORIES_FLATLAY_IMAGE,
        preparationTime: "1\u20132 business days",
        yarnMaterial: "Mercerized Fine Cotton & stainless hair clip",
        careInstructions: "Spot clean gently with damp cloth.",
        isBestSeller: true,
        isNewArrival: true,
        dimensions: "12 cm \xD7 9 cm"
      },
      {
        id: "crochet-fingerless-gloves",
        slug: "crochet-fingerless-gloves",
        name: "Crochet Fingerless Gloves",
        category: "gloves",
        categoryLabel: "Crochet Gloves",
        collection: "crochet-accessories",
        collectionLabel: "Crochet Accessories",
        price: 1450,
        shortDescription: "Textured puff-stitch fingerless wrist warmers with ribbed cuffs in soft mauve.",
        description: "Crafted in plush cluster stitches with stretchy ribbed wrists and thumb gussets so your hands stay warm while typing, sketching, or sipping tea. Soft against sensitive skin with zero itch.",
        colors: [
          { name: "Soft Mauve", hex: "#C7A2B6", accentHex: "#EFE5EA" },
          { name: "Lavender Mist", hex: "#C2B1DC", accentHex: "#F3EFF9" },
          { name: "Blush Pink", hex: "#EAB9C8", accentHex: "#FCF4F6" }
        ],
        sizes: ["S / M", "M / L"],
        motif: "gloves",
        secondaryLifestyleImage: ACCESSORIES_FLATLAY_IMAGE,
        preparationTime: "2\u20133 business days",
        yarnMaterial: "Cashmere-touch Cotton-Acrylic Blend",
        careInstructions: "Hand wash cold, reshape and dry flat.",
        isBestSeller: true,
        isNewArrival: false,
        dimensions: "19 cm length"
      },
      {
        id: "floral-crochet-bucket-hat",
        slug: "floral-crochet-bucket-hat",
        name: "Floral Crochet Bucket Hat",
        category: "accessories",
        categoryLabel: "Crochet Accessories",
        collection: "crochet-fashion",
        collectionLabel: "Crochet Fashion",
        price: 2250,
        shortDescription: "Breathable cream and lavender floral granny-square bucket hat with gentle brim.",
        description: "Sun-dappled floral squares frame the crown of this structured yet foldable bucket hat, edged with an airy filet crochet band and wide cream brim. Packs flat into a weekend bag without losing its sweet bell shape.",
        colors: [
          { name: "Cream & Lavender", hex: "#C5B1DC", accentHex: "#93AB8B" },
          { name: "Ivory & Blush Rose", hex: "#E5A8BA", accentHex: "#93AB8B" },
          { name: "Buttercream & Sage", hex: "#EFE3B8", accentHex: "#93AB8B" }
        ],
        sizes: ["Standard (56\u201358 cm)", "Relaxed (59\u201360 cm)"],
        motif: "bucket-hat",
        secondaryLifestyleImage: ACCESSORIES_FLATLAY_IMAGE,
        preparationTime: "3\u20134 business days",
        yarnMaterial: "100% Breathable Cotton Yarn",
        careInstructions: "Hand wash cold; air dry over a rounded bowl to hold brim shape.",
        isBestSeller: true,
        isNewArrival: true,
        dimensions: "57 cm inner circumference"
      },
      {
        id: "mini-crochet-teddy-bear",
        slug: "mini-crochet-teddy-bear",
        name: "Mini Crochet Teddy Bear",
        category: "plushies",
        categoryLabel: "Crochet Plushies",
        collection: "crochet-plushies",
        collectionLabel: "Crochet Plushies",
        price: 1650,
        shortDescription: "Pocket-sized amigurumi teddy bear in warm cream cotton with a dusty rose ribbon bow.",
        description: "Tightly stitched amigurumi teddy stuffed with hypoallergenic cloud fiberfill and finished with hand-embroidered nose details and a soft grosgrain dusty rose bow. Made as a comforting desk companion or nursery keepsake.",
        colors: [
          { name: "Oat Cream & Rose", hex: "#EADCC9", accentHex: "#D193A4" },
          { name: "Soft Cocoa & Lilac", hex: "#C9B19F", accentHex: "#C0ACD9" },
          { name: "Blush Bear", hex: "#F1D4DD", accentHex: "#B68395" }
        ],
        sizes: ["Mini (14 cm)", "Cuddle Size (22 cm)"],
        motif: "teddy-bear",
        primaryImage: TEDDY_PLUSHIE_IMAGE,
        preparationTime: "3\u20135 business days",
        yarnMaterial: "Organic Milk Cotton & hypoallergenic fiberfill",
        careInstructions: "Gentle surface wipe with damp cloth.",
        isBestSeller: true,
        isNewArrival: false,
        dimensions: "14 cm seated height"
      },
      {
        id: "crochet-shoulder-bag",
        slug: "crochet-shoulder-bag",
        name: "Crochet Shoulder Bag",
        category: "bags",
        categoryLabel: "Crochet Bags",
        collection: "crochet-bags",
        collectionLabel: "Crochet Bags",
        price: 3200,
        shortDescription: "Slouchy scalloped mini shoulder bag in pastel mauve with pearl-button closure.",
        description: "Curved underarm silhouette crafted in dense herringbone stitch so keys, phone, and lip gloss rest securely without stretching. Features a braided shoulder strap and satin-lined interior.",
        colors: [
          { name: "Muted Mauve", hex: "#C9A4B8", accentHex: "#F7F0F3" },
          { name: "Soft Lavender", hex: "#C4B1DC", accentHex: "#F7F4FB" },
          { name: "Ivory Pearl", hex: "#F2EAE2", accentHex: "#D8A2B2" }
        ],
        sizes: ["Mini Shoulder"],
        motif: "shoulder-bag",
        preparationTime: "3\u20135 business days",
        yarnMaterial: "Heavyweight Corded Cotton Yarn",
        careInstructions: "Hand wash cold; dry flat.",
        isBestSeller: true,
        isNewArrival: true,
        dimensions: "26 cm \xD7 16 cm \xD7 7 cm"
      },
      // ================= A. CROCHET FASHION (remaining items) =================
      {
        id: "cloud-nine-oversized-sweater",
        slug: "cloud-nine-oversized-sweater",
        name: "Cloud Nine Oversized Sweater",
        category: "sweaters",
        categoryLabel: "Crochet Sweaters",
        collection: "crochet-fashion",
        collectionLabel: "Crochet Fashion",
        price: 7400,
        shortDescription: "Dreamy pastel striped chunky crochet pullover with wide balloon sleeves.",
        description: "Softly textured stripes of blush pink, lavender cloud, and warm ivory come together in a cozy dropped-shoulder silhouette designed to layer effortlessly over dresses or denim.",
        colors: [
          { name: "Blush & Lavender", hex: "#E6BCCB", accentHex: "#C5B4DF" },
          { name: "Cream & Mauve", hex: "#EFE5DC", accentHex: "#BA93A7" }
        ],
        sizes: ["S / M", "M / L", "Oversized XL"],
        motif: "sweater",
        preparationTime: "8\u201312 business days",
        yarnMaterial: "Soft Milk Cotton & Merino-touch Acrylic",
        careInstructions: "Hand wash cold; dry flat.",
        isNewArrival: true
      },
      {
        id: "blush-scallop-crop-top",
        slug: "blush-scallop-crop-top",
        name: "Blush Scallop Crop Top",
        category: "clothing",
        categoryLabel: "Crochet Clothing",
        collection: "crochet-fashion",
        collectionLabel: "Crochet Fashion",
        price: 2950,
        shortDescription: "Dainty ribbed crochet crop top with romantic scalloped hem and tie straps.",
        description: "Handcrafted in breathable mercerized cotton with an adjustable ribbon lace-up back for a flattering custom fit. Scalloped picot edges frame the neckline and hem.",
        colors: [
          { name: "Pastel Blush", hex: "#EEBFCF", accentHex: "#FAF0F3" },
          { name: "Soft Lilac", hex: "#CDBBE5", accentHex: "#F4F0FA" },
          { name: "Warm Ivory", hex: "#F3ECE4", accentHex: "#D598A8" }
        ],
        sizes: ["XS / S", "M", "L"],
        motif: "crop-top",
        preparationTime: "4\u20135 business days",
        yarnMaterial: "100% Mercerized Cotton",
        careInstructions: "Hand wash cool, dry flat.",
        isNewArrival: true
      },
      {
        id: "petal-tie-halter-top",
        slug: "petal-tie-halter-top",
        name: "Petal Tie Halter Top",
        category: "clothing",
        categoryLabel: "Crochet Clothing",
        collection: "crochet-fashion",
        collectionLabel: "Crochet Fashion",
        price: 2750,
        shortDescription: "Airy floral medallion halter top with delicate neck and waist ties.",
        description: "Designed for warm sunlit afternoons and vacation styling, featuring tightly woven bodice cups with delicate floral motif trim and braided cotton ties.",
        colors: [
          { name: "Dusty Rose", hex: "#D391A5", accentHex: "#F6E9ED" },
          { name: "Cream Daisy", hex: "#F2EAE0", accentHex: "#F4D160" },
          { name: "Lavender", hex: "#BDA8D9", accentHex: "#EFEAF6" }
        ],
        sizes: ["XS / S", "M", "L"],
        motif: "halter-top",
        preparationTime: "3\u20135 business days",
        yarnMaterial: "100% Soft Summer Cotton",
        careInstructions: "Hand wash cold, lay flat."
      },
      {
        id: "balletcore-mesh-shrug",
        slug: "balletcore-mesh-shrug",
        name: "Balletcore Mesh Shrug",
        category: "sweaters",
        categoryLabel: "Crochet Sweaters",
        collection: "crochet-fashion",
        collectionLabel: "Crochet Fashion",
        price: 3400,
        shortDescription: "Open-weave bell-sleeve bolero shrug with satin ribbon front tie.",
        description: "Featherlight fishnet-inspired crochet sleeves with flared ruffle cuffs and a dainty front ribbon tie. Perfect for layering over camisoles, sundresses, and evening wear.",
        colors: [
          { name: "Ballet Pink", hex: "#F0CAD6", accentHex: "#DF9BB0" },
          { name: "Wisteria Lilac", hex: "#CBB8E4", accentHex: "#A88EC9" },
          { name: "Ivory Silk", hex: "#F4EFE9", accentHex: "#D8B7C2" }
        ],
        sizes: ["S / M", "M / L"],
        motif: "shrug",
        preparationTime: "4\u20136 business days",
        yarnMaterial: "Silky Cotton-Bamboo Blend",
        careInstructions: "Hand wash cold; dry flat.",
        isNewArrival: true
      },
      {
        id: "meadow-maxi-crochet-skirt",
        slug: "meadow-maxi-crochet-skirt",
        name: "Meadow Maxi Crochet Skirt",
        category: "clothing",
        categoryLabel: "Crochet Clothing",
        collection: "crochet-fashion",
        collectionLabel: "Crochet Fashion",
        price: 5400,
        shortDescription: "Flowing scalloped granny-stripe skirt with soft cotton underskirt lining.",
        description: "An artisanal statement piece featuring alternating floral and chevron lace rows with a comfortable drawstring elastic waist and breathable soft cotton lining.",
        colors: [
          { name: "Cream & Dusty Rose", hex: "#F2E8E4", accentHex: "#CD8C9F" },
          { name: "Lavender Sorbet", hex: "#D3C3E8", accentHex: "#EFEAF7" }
        ],
        sizes: ["S", "M", "L"],
        motif: "skirt",
        preparationTime: "6\u20138 business days",
        yarnMaterial: "100% Combed Cotton with breathable lining",
        careInstructions: "Hand wash cold, dry flat."
      },
      {
        id: "coquette-ribbed-leg-warmers",
        slug: "coquette-ribbed-leg-warmers",
        name: "Coquette Ribbed Leg Warmers",
        category: "clothing",
        categoryLabel: "Crochet Clothing",
        collection: "crochet-fashion",
        collectionLabel: "Crochet Fashion",
        price: 1850,
        shortDescription: "Flared ribbed knit-look crochet leg warmers accented with twin satin bows.",
        description: "Cozy flared leg warmers crafted in stretchy vertical ribbing with ruffled lower trims and delicate tied bows. Made to style with Mary Janes, boots, or lounging socks.",
        colors: [
          { name: "Milk Cream", hex: "#F5EEE6", accentHex: "#DDA2B4" },
          { name: "Pastel Pink", hex: "#F1C7D4", accentHex: "#B8758A" },
          { name: "Soft Lavender", hex: "#CBBBE3", accentHex: "#8E75B2" }
        ],
        sizes: ["One Size (42 cm length)"],
        motif: "leg-warmers",
        preparationTime: "2\u20133 business days",
        yarnMaterial: "Plush Anti-Pill Acrylic-Cotton Blend",
        careInstructions: "Hand wash cold, dry flat."
      },
      // ================= B. CROCHET BAGS (remaining items) =================
      {
        id: "pastel-patchwork-granny-bag",
        slug: "pastel-patchwork-granny-bag",
        name: "Pastel Patchwork Granny Bag",
        category: "bags",
        categoryLabel: "Crochet Bags",
        collection: "crochet-bags",
        collectionLabel: "Crochet Bags",
        price: 3600,
        shortDescription: "Classic heritage granny squares in soft lavender, dusty rose, sage & ivory.",
        description: "Traditional granny squares reimagined in a muted pastel palette. Generously proportioned with a lined interior pocket and sturdy double handles.",
        colors: [
          { name: "Lavender Patchwork", hex: "#C2B0DC", accentHex: "#E0A4B7" },
          { name: "Rose Garden", hex: "#DC9FB2", accentHex: "#F3E7DD" }
        ],
        sizes: ["Medium Tote"],
        motif: "granny-bag",
        preparationTime: "4\u20136 business days",
        yarnMaterial: "100% Cotton with canvas lining",
        careInstructions: "Spot clean or cold hand wash."
      },
      {
        id: "pearl-clasp-crochet-clutch",
        slug: "pearl-clasp-crochet-clutch",
        name: "Pearl Clasp Crochet Clutch",
        category: "bags",
        categoryLabel: "Crochet Bags",
        collection: "crochet-bags",
        collectionLabel: "Crochet Bags",
        price: 2800,
        shortDescription: "Structured woven evening clutch crowned with a faux-pearl kiss-lock clasp.",
        description: "Refined scallop stitch texture paired with a vintage pearl clasp frame and detachable gold-tone chain strap\u2014ideal for festive dinners, bridal showers, andEid gatherings.",
        colors: [
          { name: "Ivory Pearl", hex: "#F5EFE8", accentHex: "#D8C7BA" },
          { name: "Blush Satin", hex: "#EBBEC9", accentHex: "#F5EFE8" },
          { name: "Mauve Mist", hex: "#C5A2B4", accentHex: "#F5EFE8" }
        ],
        sizes: ["Clutch (22 cm \xD7 14 cm)"],
        motif: "clutch-bag",
        preparationTime: "4\u20135 business days",
        yarnMaterial: "Lustrous Mercerized Cotton Cord",
        careInstructions: "Wipe gently with soft dry cloth."
      },
      {
        id: "sunlit-flower-market-bag",
        slug: "sunlit-flower-market-bag",
        name: "Sunlit Flower Market Bag",
        category: "bags",
        categoryLabel: "Crochet Bags",
        collection: "crochet-bags",
        collectionLabel: "Crochet Bags",
        price: 2450,
        shortDescription: "Expandable mesh market bag decorated with 3D floral appliqu\xE9s.",
        description: "Lightweight airy mesh body that expands to carry books, fresh blooms, or farmers-market finds while folding down tiny inside your handbag.",
        colors: [
          { name: "Oatmeal & Wildflower", hex: "#EFE4D6", accentHex: "#DF99AF" },
          { name: "Lavender Net", hex: "#CFC0E3", accentHex: "#F4E8C1" }
        ],
        sizes: ["Standard"],
        motif: "market-bag",
        preparationTime: "2\u20134 business days",
        yarnMaterial: "Strong 100% Organic Cotton",
        careInstructions: "Machine wash gentle in mesh bag; dry flat."
      },
      {
        id: "ribbon-bow-coquette-bag",
        slug: "ribbon-bow-coquette-bag",
        name: "Ribbon Bow Coquette Bag",
        category: "bags",
        categoryLabel: "Crochet Bags",
        collection: "crochet-bags",
        collectionLabel: "Crochet Bags",
        price: 3450,
        shortDescription: "Ruffled cream shoulder pouch threaded with pastel pink satin bows.",
        description: "Romantic ruffled opening, delicate shell-stitch body, and hand-threaded satin ribbon bows on either side. Softly structured and fully lined.",
        colors: [
          { name: "Cream & Pink Ribbon", hex: "#F7EFE9", accentHex: "#E5A3B7" },
          { name: "Blush & Lavender Ribbon", hex: "#F1CED9", accentHex: "#BA9FD9" }
        ],
        sizes: ["One Size"],
        motif: "coquette-bag",
        preparationTime: "4\u20135 business days",
        yarnMaterial: "Milk Cotton & Satin Ribbon",
        careInstructions: "Spot clean gently.",
        isNewArrival: true
      },
      {
        id: "sweetheart-puff-crochet-bag",
        slug: "sweetheart-puff-crochet-bag",
        name: "Sweetheart Puff Crochet Bag",
        category: "bags",
        categoryLabel: "Crochet Bags",
        collection: "crochet-bags",
        collectionLabel: "Crochet Bags",
        price: 3100,
        shortDescription: "Sculpted heart-shaped crossbody bag with scalloped trim and zipper.",
        description: "Playful yet polished heart silhouette crocheted with dense puff stitches, finished with a smooth zipper top and dainty braided crossbody strap.",
        colors: [
          { name: "Rosewater Pink", hex: "#E8A5B8", accentHex: "#F9EBF0" },
          { name: "Lilac Heart", hex: "#C6B0E0", accentHex: "#F4EFFA" },
          { name: "Berry Mauve", hex: "#B7788F", accentHex: "#F5E8ED" }
        ],
        sizes: ["Crossbody (23 cm wide)"],
        motif: "heart-bag",
        preparationTime: "4\u20135 business days",
        yarnMaterial: "Corded Cotton Yarn",
        careInstructions: "Spot clean with mild detergent."
      },
      // ================= C. CROCHET ACCESSORIES (remaining items) =================
      {
        id: "dainty-daisy-headband",
        slug: "dainty-daisy-headband",
        name: "Dainty Daisy Headband",
        category: "accessories",
        categoryLabel: "Crochet Accessories",
        collection: "crochet-accessories",
        collectionLabel: "Crochet Accessories",
        price: 850,
        shortDescription: "Row of linked handmade crochet daisies with soft tie-back ribbons.",
        description: "Soft, comfortable, and never pinches behind the ears\u2014tie at the nape of your neck for a dreamy picnic look.",
        colors: [
          { name: "Ivory & Buttercup", hex: "#F6EFE6", accentHex: "#F3CF62" },
          { name: "Blush Petals", hex: "#F2C7D4", accentHex: "#F7E7B4" }
        ],
        sizes: ["Adjustable Tie"],
        motif: "headband",
        preparationTime: "1\u20132 business days",
        yarnMaterial: "100% Fine Combed Cotton",
        careInstructions: "Hand wash cool, dry flat."
      },
      {
        id: "ruffled-velvet-scrunchie",
        slug: "ruffled-velvet-scrunchie",
        name: "Ruffled Velvet-Yarn Scrunchie",
        category: "accessories",
        categoryLabel: "Crochet Accessories",
        collection: "crochet-accessories",
        collectionLabel: "Crochet Accessories",
        price: 550,
        shortDescription: "Plush double-ruffled crochet scrunchie that glides gently without snagging hair.",
        description: "Crocheted directly around a durable snag-free hair elastic with generous double-tiered ruffles for effortless volume.",
        colors: [
          { name: "Dusty Rose", hex: "#D491A4", accentHex: "#F3DEE4" },
          { name: "Soft Lavender", hex: "#C2B0DC", accentHex: "#EAE3F4" },
          { name: "Cream Puff", hex: "#F4EDE4", accentHex: "#E5CAD4" }
        ],
        sizes: ["Standard"],
        motif: "scrunchie",
        preparationTime: "1\u20132 business days",
        yarnMaterial: "Plush Chenille-Cotton Yarn",
        careInstructions: "Hand wash cool."
      },
      {
        id: "blossom-crochet-hair-clip",
        slug: "blossom-crochet-hair-clip",
        name: "Blossom Crochet Hair Clip",
        category: "accessories",
        categoryLabel: "Crochet Accessories",
        collection: "crochet-accessories",
        collectionLabel: "Crochet Accessories",
        price: 600,
        shortDescription: "Set of two layered five-petal crochet blossom clips in pastel tones.",
        description: "Hand-sewn miniature crochet blossoms backed with felt and secure snap clips\u2014sweet worn paired on one side or clipped to cardigans.",
        colors: [
          { name: "Pink & Lavender Duo", hex: "#EAB9C8", accentHex: "#C4B1DC" },
          { name: "Cream & Peach Duo", hex: "#F5EBDF", accentHex: "#EEBFA9" }
        ],
        sizes: ["Set of 2 Clips"],
        motif: "flower-clip",
        preparationTime: "1\u20132 business days",
        yarnMaterial: "Fine Mercerized Cotton",
        careInstructions: "Spot clean gently."
      },
      {
        id: "strawberry-pearl-phone-charm",
        slug: "strawberry-pearl-phone-charm",
        name: "Strawberry & Pearl Phone Charm",
        category: "accessories",
        categoryLabel: "Crochet Accessories",
        collection: "crochet-accessories",
        collectionLabel: "Crochet Accessories",
        price: 700,
        shortDescription: "Miniature crochet strawberry charm strung with cream glass pearls.",
        description: "A sweet wrist strap and charm for phones, AirPods cases, or handbags, featuring a plump hand-stitched strawberry and faux pearl loop.",
        colors: [
          { name: "Pink Berry", hex: "#E698AE", accentHex: "#92AD8B" },
          { name: "Classic Berry", hex: "#D87A8E", accentHex: "#8AA782" }
        ],
        sizes: ["Wrist Strap"],
        motif: "phone-charm",
        preparationTime: "1\u20132 business days",
        yarnMaterial: "Fine Cotton & Acrylic Pearls",
        careInstructions: "Wipe with dry cloth."
      },
      {
        id: "lilac-butterfly-hairpin-set",
        slug: "lilac-butterfly-hairpin-set",
        name: "Lilac Butterfly Hairpin Set",
        category: "accessories",
        categoryLabel: "Crochet Accessories",
        collection: "crochet-accessories",
        collectionLabel: "Crochet Accessories",
        price: 780,
        shortDescription: "Two sculpted pastel crochet butterfly clips with delicate picot wings.",
        description: "Lacy sculpted butterfly wings edged in subtle cream picot stitch, mounted on lightweight bobby/alligator clips for whimsical fairycore styling.",
        colors: [
          { name: "Lilac & Cream", hex: "#C5B0DF", accentHex: "#F7EFE9" },
          { name: "Rose & Ivory", hex: "#E7B2C2", accentHex: "#F7EFE9" }
        ],
        sizes: ["Pair (2 Pins)"],
        motif: "butterfly",
        preparationTime: "2 business days",
        yarnMaterial: "Mercerized Lace Cotton",
        careInstructions: "Store flat."
      },
      // ================= D. CROCHET FLOWERS (remaining items) =================
      {
        id: "golden-hour-crochet-sunflower",
        slug: "golden-hour-crochet-sunflower",
        name: "Golden Hour Crochet Sunflower",
        category: "flowers",
        categoryLabel: "Crochet Flowers",
        collection: "crochet-flowers",
        collectionLabel: "Crochet Flowers",
        price: 1150,
        shortDescription: "Tall cheerful single-stem crochet sunflower with layered golden petals.",
        description: "Two overlapping rows of textured golden-yellow petals surround a rich espresso puff-stitch center, finished with two poseable sage leaves.",
        colors: [
          { name: "Buttercup Gold", hex: "#F0CA65", accentHex: "#7B5B4A" },
          { name: "Pastel Lemon", hex: "#F6E08D", accentHex: "#8E6D5A" }
        ],
        sizes: ["Single Stem", "Trio Bundle"],
        motif: "sunflower",
        preparationTime: "2\u20133 business days",
        yarnMaterial: "Milk Cotton & Wrapped Floral Wire",
        careInstructions: "Dust softly."
      },
      {
        id: "velvet-dusty-rose-stem",
        slug: "velvet-dusty-rose-stem",
        name: "Velvet Dusty Rose Stem",
        category: "flowers",
        categoryLabel: "Crochet Flowers",
        collection: "crochet-flowers",
        collectionLabel: "Crochet Flowers",
        price: 1250,
        shortDescription: "Hand-rolled multi-petal crochet rose wrapped in kraft paper & ribbon.",
        description: "Twelve individually shaped petals curl inward to capture a blooming garden rose in full blossom, available individually or as a romantic duo.",
        colors: [
          { name: "Dusty Rose", hex: "#D38B9F", accentHex: "#8CA786" },
          { name: "Blush Pink", hex: "#F1BCCB", accentHex: "#8CA786" },
          { name: "Lavender Rose", hex: "#BFA7D9", accentHex: "#8CA786" }
        ],
        sizes: ["Single Wrapped Stem", "Bouquet of 3"],
        motif: "rose",
        preparationTime: "2\u20133 business days",
        yarnMaterial: "Soft Combed Cotton",
        careInstructions: "Keep dry; dust lightly."
      },
      {
        id: "pastel-meadow-daisy-bunch",
        slug: "pastel-meadow-daisy-bunch",
        name: "Pastel Meadow Daisy Bunch",
        category: "flowers",
        categoryLabel: "Crochet Flowers",
        collection: "crochet-flowers",
        collectionLabel: "Crochet Flowers",
        price: 1850,
        shortDescription: "Playful cluster of 6 pastel daisies arranged with eucalyptus leaves.",
        description: "Sweet white, blush, and lilac daisy blooms on bendable stems ready to pop straight into a ceramic bedside vase.",
        colors: [
          { name: "Pastel Mix", hex: "#F7F1EB", accentHex: "#F3CE68" },
          { name: "Blush & Lavender", hex: "#EFC3D0", accentHex: "#C2B0DC" }
        ],
        sizes: ["6 Stems"],
        motif: "daisy-flower",
        preparationTime: "2\u20133 business days",
        yarnMaterial: "Milk Cotton Yarn",
        careInstructions: "Dust gently."
      },
      {
        id: "french-lavender-sprig-trio",
        slug: "french-lavender-sprig-trio",
        name: "French Lavender Sprig Trio",
        category: "flowers",
        categoryLabel: "Crochet Flowers",
        collection: "crochet-flowers",
        collectionLabel: "Crochet Flowers",
        price: 1400,
        shortDescription: "Set of 3 delicate beaded-stitch lavender stems with linen twine tie.",
        description: "Textured puff-cluster lavender buds spiral up slender wrapped stems\u2014brings calm Proven\xE7al charm to bookshelves and vanity trays.",
        colors: [
          { name: "French Lavender", hex: "#A990CB", accentHex: "#8CA487" },
          { name: "Soft Lilac", hex: "#CBB9E3", accentHex: "#8CA487" }
        ],
        sizes: ["Set of 3 Stems", "Bundle of 6 Stems"],
        motif: "lavender-sprig",
        preparationTime: "2\u20133 business days",
        yarnMaterial: "100% Cotton Yarn",
        careInstructions: "Keep dry."
      },
      {
        id: "garden-whisper-mixed-bouquet",
        slug: "garden-whisper-mixed-bouquet",
        name: "Garden Whisper Mixed Bouquet",
        category: "flowers",
        categoryLabel: "Crochet Flowers",
        collection: "crochet-flowers",
        collectionLabel: "Crochet Flowers",
        price: 3950,
        shortDescription: "Grand gift bouquet blending tulips, roses, daisies, and eucalyptus sprigs.",
        description: "Our signature celebration arrangement combining 2 roses, 3 tulips, 2 daisies, lavender sprigs, and foliage wrapped in double parchment and satin ribbon with a blank gift note.",
        colors: [
          { name: "Pink & Lavender Signature", hex: "#E9B2C3", accentHex: "#C0ACD9" },
          { name: "Warm Cream & Blush", hex: "#F3EAE0", accentHex: "#DC95AA" }
        ],
        sizes: ["Signature Bouquet"],
        motif: "mixed-bouquet",
        preparationTime: "4\u20136 business days",
        yarnMaterial: "4-ply Milk Cotton",
        careInstructions: "Spot clean gently.",
        isNewArrival: true
      },
      // ================= E. CROCHET PLUSHIES (remaining items) =================
      {
        id: "floppy-ear-pastel-bunny",
        slug: "floppy-ear-pastel-bunny",
        name: "Floppy-Ear Pastel Bunny",
        category: "plushies",
        categoryLabel: "Crochet Plushies",
        collection: "crochet-plushies",
        collectionLabel: "Crochet Plushies",
        price: 1950,
        shortDescription: "Sweet long-eared crochet bunny wearing a tiny floral collar.",
        description: "Irresistibly soft floppy ears, rosy hand-stitched cheeks, and a dainty scalloped collar make this bunny a timeless gift for any age.",
        colors: [
          { name: "Blush Bunny", hex: "#F3D6DF", accentHex: "#D193A4" },
          { name: "Lavender Mist", hex: "#DDD1EC", accentHex: "#9C84BA" },
          { name: "Vanilla Cream", hex: "#F5EDE2", accentHex: "#D8A2B2" }
        ],
        sizes: ["20 cm Tall"],
        motif: "bunny",
        preparationTime: "3\u20135 business days",
        yarnMaterial: "Milk Cotton & Fiberfill",
        careInstructions: "Surface wipe with damp cloth.",
        isNewArrival: true
      },
      {
        id: "sleepy-cream-kitty-plush",
        slug: "sleepy-cream-kitty-plush",
        name: "Sleepy Cream Kitty Plush",
        category: "plushies",
        categoryLabel: "Crochet Plushies",
        collection: "crochet-plushies",
        collectionLabel: "Crochet Plushies",
        price: 1750,
        shortDescription: "Round chubby crochet cat with embroidered sleepy eyes and curly tail.",
        description: "Chubby palm-sized kitty crafted with embroidered sleeping lashes, tiny pastel ears, and a soft yarn bell collar.",
        colors: [
          { name: "Cream Calico", hex: "#F5EDE3", accentHex: "#E0B4C2" },
          { name: "Lilac Kitty", hex: "#D8CBE9", accentHex: "#F3EAE2" }
        ],
        sizes: ["15 cm"],
        motif: "cat",
        preparationTime: "3\u20134 business days",
        yarnMaterial: "Soft Milk Cotton",
        careInstructions: "Surface wipe gently."
      },
      {
        id: "buttercup-pocket-duck",
        slug: "buttercup-pocket-duck",
        name: "Buttercup Pocket Duck",
        category: "plushies",
        categoryLabel: "Crochet Plushies",
        collection: "crochet-plushies",
        collectionLabel: "Crochet Plushies",
        price: 1200,
        shortDescription: "Plump little crochet duckling wearing a removable pastel flower hat.",
        description: "Cheerful pocket-sized duckling with tiny flappy wings and an optional mini floral beret\u2014ready to perch beside your laptop or attach as a bag charm.",
        colors: [
          { name: "Buttercup & Pink Hat", hex: "#F7E29C", accentHex: "#EFAEC0" },
          { name: "Cream & Lavender Hat", hex: "#F6EFE4", accentHex: "#C5B1DC" }
        ],
        sizes: ["11 cm Pocket Size"],
        motif: "duck",
        preparationTime: "2\u20133 business days",
        yarnMaterial: "Milk Cotton",
        careInstructions: "Spot clean."
      },
      {
        id: "sweet-berry-amigurumi",
        slug: "sweet-berry-amigurumi",
        name: "Sweet Berry Amigurumi",
        category: "plushies",
        categoryLabel: "Crochet Plushies",
        collection: "crochet-plushies",
        collectionLabel: "Crochet Plushies",
        price: 1100,
        shortDescription: "Squishy pastel strawberry plushie with smiling face and leafy cap.",
        description: "Adorable kawaii-inspired crochet strawberry plushie dotted with cream seed stitches and topped with a scalloped sage leaf crown.",
        colors: [
          { name: "Milkshake Pink", hex: "#F1B3C5", accentHex: "#94AF8D" },
          { name: "Rose Berry", hex: "#DB8098", accentHex: "#94AF8D" }
        ],
        sizes: ["12 cm Plushie"],
        motif: "strawberry",
        preparationTime: "2\u20133 business days",
        yarnMaterial: "Combed Cotton Yarn",
        careInstructions: "Surface wipe gently."
      },
      {
        id: "made-to-order-custom-amigurumi",
        slug: "made-to-order-custom-amigurumi",
        name: "Custom Amigurumi Keepsake",
        category: "plushies",
        categoryLabel: "Crochet Plushies",
        collection: "crochet-plushies",
        collectionLabel: "Crochet Plushies",
        price: 2900,
        shortDescription: "Personalized handmade amigurumi character or pet portrait stitched to order.",
        description: "Send us your favorite animal, pastel color palette, or miniature outfit idea via checkout notes or WhatsApp and we will hand-stitch a one-of-a-kind keepsake just for you.",
        colors: [
          { name: "Custom Pastel Palette", hex: "#E6BFD0", accentHex: "#C7B6DF" },
          { name: "Custom Warm Neutrals", hex: "#E9DCCD", accentHex: "#C898A8" }
        ],
        sizes: ["Standard (18 cm)", "Gift Size (25 cm)"],
        motif: "custom-amigurumi",
        preparationTime: "6\u20139 business days",
        yarnMaterial: "Premium Milk Cotton",
        careInstructions: "Spot clean gently."
      },
      // ================= F. CROCHET HOME DECOR =================
      {
        id: "heirloom-daisy-cushion-cover",
        slug: "heirloom-daisy-cushion-cover",
        name: "Heirloom Daisy Cushion Cover",
        category: "home-decor",
        categoryLabel: "Crochet Home Decor",
        collection: "crochet-home-decor",
        collectionLabel: "Crochet Home Decor",
        price: 3150,
        shortDescription: "16\xD716 inch hand-joined floral granny square pillow cover with coconut buttons.",
        description: "Brighten reading nooks and sofa corners with raised daisy medallions on warm ivory yarn, finished with a hidden coconut-button back closure.",
        colors: [
          { name: "Ivory & Blush Daisy", hex: "#F4EDE4", accentHex: "#E9AEC0" },
          { name: "Lavender Bloom", hex: "#DDD1EB", accentHex: "#F3D26C" }
        ],
        sizes: ['16" \xD7 16" Cover', '18" \xD7 18" Cover'],
        motif: "cushion",
        preparationTime: "5\u20137 business days",
        yarnMaterial: "100% Cotton Yarn",
        careInstructions: "Hand wash cold; dry flat.",
        isNewArrival: true
      },
      {
        id: "scalloped-petal-coaster-set",
        slug: "scalloped-petal-coaster-set",
        name: "Scalloped Petal Coaster Set",
        category: "home-decor",
        categoryLabel: "Crochet Home Decor",
        collection: "crochet-home-decor",
        collectionLabel: "Crochet Home Decor",
        price: 1250,
        shortDescription: "Set of 4 absorbent scalloped blossom coasters in curated pastel shades.",
        description: "Protect wooden desks and coffee tables with thick double-layered cotton flower coasters that look like a mini bouquet when stacked.",
        colors: [
          { name: "Pastel Quartet", hex: "#EFC2D1", accentHex: "#C6B4DF" },
          { name: "Cream & Dusty Rose", hex: "#F3EAE0", accentHex: "#CC8A9E" }
        ],
        sizes: ["Set of 4"],
        motif: "coaster",
        preparationTime: "2\u20133 business days",
        yarnMaterial: "100% Absorbent Cotton",
        careInstructions: "Hand wash or gentle cold cycle."
      },
      {
        id: "hanging-sprout-mini-pot-cover",
        slug: "hanging-sprout-mini-pot-cover",
        name: "Hanging Sprout Mini Pot Cover",
        category: "home-decor",
        categoryLabel: "Crochet Home Decor",
        collection: "crochet-home-decor",
        collectionLabel: "Crochet Home Decor",
        price: 1450,
        shortDescription: "Textured crochet planter sleeve with trailing leaf cord or desk-pot basket.",
        description: "Cozy braided-stitch cozy designed to dress up 4-inch nursery pots and succulents, adding instant soft texture to sunny windowsills.",
        colors: [
          { name: "Sage & Cream", hex: "#B9CAB1", accentHex: "#F3EBE2" },
          { name: "Dusty Pink & Oat", hex: "#E5B4C3", accentHex: "#F3EBE2" }
        ],
        sizes: ['Fits 4"\u20135" Pot'],
        motif: "plant-pot",
        preparationTime: "2\u20133 business days",
        yarnMaterial: "Heavyweight Cotton Cord",
        careInstructions: "Spot clean."
      },
      {
        id: "lavender-cloud-throw-blanket",
        slug: "lavender-cloud-throw-blanket",
        name: "Lavender Cloud Throw Blanket",
        category: "home-decor",
        categoryLabel: "Crochet Home Decor",
        collection: "crochet-home-decor",
        collectionLabel: "Crochet Home Decor",
        price: 8900,
        shortDescription: "Heirloom scalloped throw blanket in dreamy lavender, blush & cream stripes.",
        description: "Substantial, breathable, and wonderfully comforting\u2014over 30 hours of hand-stitching go into every throw blanket, bordered with delicate cream shells.",
        colors: [
          { name: "Lavender & Ivory", hex: "#C7B5E0", accentHex: "#F5EDE4" },
          { name: "Blush Rose & Cream", hex: "#E8B8C7", accentHex: "#F5EDE4" }
        ],
        sizes: ["Sofa Throw (130 \xD7 160 cm)", "Bed Throw (150 \xD7 200 cm)"],
        motif: "blanket",
        preparationTime: "10\u201314 business days",
        yarnMaterial: "Soft Combed Cotton-Acrylic Blend",
        careInstructions: "Cold gentle hand wash; dry flat."
      },
      {
        id: "lace-trim-table-runner",
        slug: "lace-trim-table-runner",
        name: "Lace Trim Table Runner",
        category: "home-decor",
        categoryLabel: "Crochet Home Decor",
        collection: "crochet-home-decor",
        collectionLabel: "Crochet Home Decor",
        price: 2950,
        shortDescription: "Romantic filet-lace cotton table runner with dainty floral medallions.",
        description: "Adds airy vintage warmth to dining tables, dressers, or vanity consoles. Crafted in fine combed ivory cotton with scalloped ends.",
        colors: [
          { name: "Antique Ivory", hex: "#F4EDE4", accentHex: "#DFCDD3" },
          { name: "Blush Whisper", hex: "#F3DCE3", accentHex: "#FAF5F3" }
        ],
        sizes: ["140 cm \xD7 34 cm", "180 cm \xD7 34 cm"],
        motif: "table-decor",
        preparationTime: "5\u20137 business days",
        yarnMaterial: "100% Mercerized Cotton",
        careInstructions: "Hand wash cool and press lightly under cloth."
      },
      {
        id: "trailing-bellflower-vine",
        slug: "trailing-bellflower-vine",
        name: "Trailing Bellflower Vine",
        category: "home-decor",
        categoryLabel: "Crochet Home Decor",
        collection: "crochet-home-decor",
        collectionLabel: "Crochet Home Decor",
        price: 1750,
        shortDescription: "Delicate hanging crochet vine dotted with pastel lavender and pink bellflowers.",
        description: "Drape effortlessly over bookshelves, wall mirrors, or bedposts\u2014a zero-maintenance botanical accent handmade in soft pastel yarns.",
        colors: [
          { name: "Lavender & Pink Bells", hex: "#C4B0DC", accentHex: "#EFAEC0" },
          { name: "Cream & Sage", hex: "#F4ECE2", accentHex: "#93AB8B" }
        ],
        sizes: ["95 cm Hanging Vine"],
        motif: "hanging-flowers",
        preparationTime: "3\u20134 business days",
        yarnMaterial: "Milk Cotton Yarn",
        careInstructions: "Dust lightly.",
        isNewArrival: true
      }
    ];
    INSTAGRAM_GALLERY = [
      {
        id: "ig-1",
        title: "Morning Sun & Daisy Totes",
        categoryHint: "Cute Crochet Bags",
        image: DAISY_TOTE_IMAGE,
        motif: "daisy-tote",
        colorHex: "#F2B8C6",
        accentHex: "#F4D160",
        linkedProductId: "crochet-daisy-tote-bag"
      },
      {
        id: "ig-2",
        title: "Everlasting Pastel Tulips",
        categoryHint: "Handmade Flowers",
        image: TULIP_BOUQUET_IMAGE,
        motif: "tulip-bouquet",
        colorHex: "#EFAEC0",
        accentHex: "#C3B1E1",
        linkedProductId: "handmade-tulip-bouquet"
      },
      {
        id: "ig-3",
        title: "Layered Granny Cardigans",
        categoryHint: "Crochet Outfit Inspiration",
        image: LAVENDER_CARDIGAN_IMAGE,
        motif: "cardigan",
        colorHex: "#B9A3D6",
        accentHex: "#D598A8",
        linkedProductId: "lavender-granny-square-cardigan"
      },
      {
        id: "ig-4",
        title: "Coquette Bows & Ribbed Gloves",
        categoryHint: "Pastel Accessories",
        image: ACCESSORIES_FLATLAY_IMAGE,
        motif: "hair-bow",
        colorHex: "#D992A6",
        accentHex: "#C5B1DC",
        linkedProductId: "coquette-crochet-hair-bow"
      },
      {
        id: "ig-5",
        title: "Desk Companions & Bears",
        categoryHint: "Cozy Amigurumi",
        image: TEDDY_PLUSHIE_IMAGE,
        motif: "teddy-bear",
        colorHex: "#EADCC9",
        accentHex: "#D193A4",
        linkedProductId: "mini-crochet-teddy-bear"
      },
      {
        id: "ig-6",
        title: "Heirloom Cushions & Throws",
        categoryHint: "Crochet Room Decor",
        motif: "cushion",
        colorHex: "#DDD1EB",
        accentHex: "#E9AEC0",
        linkedProductId: "heirloom-daisy-cushion-cover"
      }
    ];
  }
});

// src/config/store.ts
var STORE_CONFIG;
var init_store = __esm({
  "src/config/store.ts"() {
    STORE_CONFIG = {
      brandName: "FIZAH.KNITS",
      tagline: "HANDMADE WITH LOVE",
      // Official WhatsApp business number (international format without + or leading 0)
      whatsappBusinessNumber: "923275443502",
      whatsappDisplayNumber: "03275443502",
      whatsappDefaultMessage: "Hello FIZAH.KNITS! I would like to know more about your crochet products.",
      instagramHandle: "@fizah.knits",
      instagramUrl: "https://www.instagram.com/fizah.knits/",
      studioEmail: "hello@fizahknits.studio",
      studioLocation: "Lahore & Nationwide Delivery across Pakistan",
      currencyCode: "PKR",
      standardDeliveryFee: 250,
      freeShippingThreshold: 6e3
    };
  }
});

// server/defaults.ts
function buildDefaultCategories() {
  return FEATURED_CATEGORIES.map((c, index) => ({
    id: c.id,
    slug: c.id,
    name: c.name,
    subtitle: c.subtitle,
    description: c.subtitle,
    motif: c.motif,
    accentHex: c.accentHex,
    image: c.image,
    visible: true,
    sortOrder: index
  }));
}
function buildDefaultCollections() {
  return TRENDING_COLLECTIONS.map((c, index) => ({
    id: c.id,
    slug: c.id,
    name: c.name,
    description: c.description,
    accentHex: "#DCD2F0",
    visible: true,
    sortOrder: index
  }));
}
function buildDefaultWebsiteSettings() {
  return {
    brandName: STORE_CONFIG.brandName,
    tagline: STORE_CONFIG.tagline,
    logoUrl: "/logo.svg",
    faviconUrl: "/favicon.svg",
    contactEmail: STORE_CONFIG.studioEmail,
    whatsappBusinessNumber: STORE_CONFIG.whatsappBusinessNumber,
    whatsappDisplayNumber: STORE_CONFIG.whatsappDisplayNumber,
    whatsappDefaultMessage: STORE_CONFIG.whatsappDefaultMessage,
    instagramHandle: STORE_CONFIG.instagramHandle,
    instagramUrl: STORE_CONFIG.instagramUrl,
    facebookUrl: "https://facebook.com",
    studioLocation: STORE_CONFIG.studioLocation,
    currencyCode: STORE_CONFIG.currencyCode,
    standardDeliveryFee: STORE_CONFIG.standardDeliveryFee,
    freeShippingThreshold: STORE_CONFIG.freeShippingThreshold,
    cityDeliveryRates: [
      { city: "Lahore", fee: 200 },
      { city: "Karachi", fee: 300 },
      { city: "Islamabad", fee: 250 },
      { city: "Rawalpindi", fee: 250 }
    ],
    estimatedDeliveryText: "3\u20136 business days across Pakistan",
    storeAnnouncement: "",
    storeAvailable: true,
    privacyPolicy: "Customer contact and delivery details are used solely to stitch, dispatch, and track your handmade FIZAH.KNITS orders.",
    termsConditions: "Each crochet design is handmade to order. Minor artisanal variations make every stitch one of a kind.",
    refundPolicy: "Eligible unused items may be exchanged or refunded within 7 days of delivery. Custom colorways are lovingly tailored to order.",
    bankTransferEnabled: false,
    bankName: "",
    bankAccountTitle: "",
    bankAccountNumber: "",
    bankIban: "",
    bankInstructions: "Please transfer the order total and share your payment reference with our team on WhatsApp or email along with your Order ID.",
    homepageContent: {
      heroEyebrow: `${STORE_CONFIG.brandName} \xB7 ${STORE_CONFIG.tagline}`,
      heroHeading: "Little Stitches, Big Warmth.",
      heroDescription: "Handcrafted crochet bags, everlasting pastel blooms, heirloom cardigans, and gentle keepsakes stitched slowly with love.",
      heroImage: HERO_IMAGE,
      heroBannerText: "",
      brandStoryEyebrow: "Our Craftsmanship",
      brandStoryHeading: "Every Stitch Tells a Story.",
      brandStoryBody1: "Unlike machine-knitted fast fashion, true crochet can only be made by human hands. Every loop of yarn at FIZAH.KNITS is pulled, tensioned, and shaped one stitch at a time\u2014taking anywhere from three hours for a dainty bow to thirty hours for an heirloom cardigan.",
      brandStoryBody2: "Because each piece is made to order in soft combed cotton and cloud-soft blends, no two creations are ever completely identical\u2014each carries its own gentle character made just for you.",
      brandStoryImage: LAVENDER_CARDIGAN_IMAGE,
      aboutHeading: "Softness Woven Slowly in an Impatient World.",
      aboutBody1: "FIZAH.KNITS began around a sunlit wooden table with three skeins of pastel yarn, a single crochet hook, and a wish to create everyday treasures that feel deeply personal.",
      aboutBody2: "What started as handmade daisy totes and crocheted tulip gifts for close friends grew into an independent crochet boutique celebrating slow craft, gentle color palettes, and pieces meant to be kept for years.",
      instagramGallery: INSTAGRAM_GALLERY.map((g) => ({
        id: g.id,
        title: g.title,
        categoryHint: g.categoryHint,
        linkedProductId: g.linkedProductId,
        motif: g.motif,
        colorHex: g.colorHex,
        accentHex: g.accentHex,
        image: g.image || DAISY_TOTE_IMAGE
      }))
    }
  };
}
function mergeWebsiteSettingsWithDefaults(stored) {
  const defaults = buildDefaultWebsiteSettings();
  if (!stored) return defaults;
  const merged = {
    ...defaults,
    ...stored,
    homepageContent: {
      ...defaults.homepageContent,
      ...stored.homepageContent || {}
    }
  };
  if (!merged.whatsappBusinessNumber || LEGACY_PLACEHOLDER_WHATSAPP_BUSINESS.has(merged.whatsappBusinessNumber.trim())) {
    merged.whatsappBusinessNumber = defaults.whatsappBusinessNumber;
  }
  if (!merged.whatsappDisplayNumber || LEGACY_PLACEHOLDER_WHATSAPP_DISPLAY.has(merged.whatsappDisplayNumber.trim())) {
    merged.whatsappDisplayNumber = defaults.whatsappDisplayNumber;
  }
  if (!merged.instagramUrl || LEGACY_PLACEHOLDER_INSTAGRAM_URLS.has(merged.instagramUrl.trim())) {
    merged.instagramUrl = defaults.instagramUrl;
  }
  if (!merged.whatsappDefaultMessage || !merged.whatsappDefaultMessage.trim()) {
    merged.whatsappDefaultMessage = defaults.whatsappDefaultMessage;
  }
  return merged;
}
function sanitizeNoSqlPayload(value) {
  if (Array.isArray(value)) {
    return value.map((item) => sanitizeNoSqlPayload(item));
  }
  if (value && typeof value === "object") {
    const clean = {};
    for (const [k, v] of Object.entries(value)) {
      if (k.startsWith("$") || k.includes(".")) {
        continue;
      }
      clean[k] = sanitizeNoSqlPayload(v);
    }
    return clean;
  }
  return value;
}
function isValidImageUrl(url) {
  if (typeof url !== "string") return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/src/assets/") || trimmed.startsWith("/")) {
    return !trimmed.startsWith("//");
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}
function escapeCsvCell(value) {
  const str = String(value ?? "");
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}
var LEGACY_PLACEHOLDER_WHATSAPP_BUSINESS, LEGACY_PLACEHOLDER_WHATSAPP_DISPLAY, LEGACY_PLACEHOLDER_INSTAGRAM_URLS;
var init_defaults = __esm({
  "server/defaults.ts"() {
    init_products();
    init_store();
    LEGACY_PLACEHOLDER_WHATSAPP_BUSINESS = /* @__PURE__ */ new Set([
      "923001234567",
      "+923001234567",
      "03001234567"
    ]);
    LEGACY_PLACEHOLDER_WHATSAPP_DISPLAY = /* @__PURE__ */ new Set([
      "+92 300 123 4567",
      "+923001234567",
      "0300 1234567",
      "03001234567"
    ]);
    LEGACY_PLACEHOLDER_INSTAGRAM_URLS = /* @__PURE__ */ new Set([
      "https://instagram.com/fizah.knits",
      "http://instagram.com/fizah.knits"
    ]);
  }
});

// server/store.ts
import crypto2 from "node:crypto";
function calculateCouponDiscount(coupon, subtotal) {
  if (!coupon.enabled) {
    return { valid: false, discountAmount: 0, reason: "This coupon code is currently disabled." };
  }
  if (coupon.expiresAt && new Date(coupon.expiresAt).getTime() < Date.now()) {
    return { valid: false, discountAmount: 0, reason: "This coupon code has expired." };
  }
  if (typeof coupon.usageLimit === "number" && coupon.usageLimit > 0 && coupon.usedCount >= coupon.usageLimit) {
    return { valid: false, discountAmount: 0, reason: "This coupon code has reached its usage limit." };
  }
  if (subtotal < (coupon.minOrderAmount || 0)) {
    return {
      valid: false,
      discountAmount: 0,
      reason: `Minimum order of PKR ${coupon.minOrderAmount.toLocaleString()} required for this coupon.`
    };
  }
  let discount = coupon.discountType === "percentage" ? Math.round(subtotal * coupon.discountValue / 100) : Math.round(coupon.discountValue);
  if (typeof coupon.maxDiscountAmount === "number" && coupon.maxDiscountAmount > 0) {
    discount = Math.min(discount, coupon.maxDiscountAmount);
  }
  discount = Math.max(0, Math.min(subtotal, discount));
  return { valid: true, discountAmount: discount };
}
function resolveDeliveryFee(settings, subtotalAfterDiscount, city) {
  if (subtotalAfterDiscount >= settings.freeShippingThreshold) {
    return 0;
  }
  const normalizedCity = city.trim().toLowerCase();
  const matched = settings.cityDeliveryRates.find(
    (c) => c.city.trim().toLowerCase() === normalizedCity
  );
  return matched ? matched.fee : settings.standardDeliveryFee;
}
function generateSecureOrderNumber() {
  const randomHex = crypto2.randomBytes(4).toString("hex").toUpperCase();
  return `FK-${randomHex}`;
}
function buildAnalyticsOverview(params) {
  const { products, orders, customers, fromDate, toDate } = params;
  const filteredOrders = orders.filter((o) => {
    const ts = new Date(o.createdAt).getTime();
    if (Number.isNaN(ts)) return true;
    if (fromDate && ts < fromDate.getTime()) return false;
    if (toDate && ts > toDate.getTime()) return false;
    return true;
  });
  const activeRevenueOrders = filteredOrders.filter(
    (o) => o.status !== "CANCELLED" && o.status !== "REFUNDED"
  );
  const totalRevenue = activeRevenueOrders.reduce((sum, o) => sum + o.total, 0);
  const totalOrders = filteredOrders.length;
  const pendingOrders = filteredOrders.filter(
    (o) => o.status === "PENDING_CONFIRMATION" || o.status === "PENDING" || o.status === "CONFIRMED" || o.status === "PROCESSING"
  ).length;
  const completedOrders = filteredOrders.filter((o) => o.status === "DELIVERED").length;
  const cancelledOrders = filteredOrders.filter(
    (o) => o.status === "CANCELLED" || o.status === "REFUNDED"
  ).length;
  const lowStockProducts = products.filter((p) => {
    const qty = p.stockQty ?? 10;
    const thresh = p.lowStockThreshold ?? 3;
    return qty > 0 && qty <= thresh;
  }).length;
  const outOfStockProducts = products.filter((p) => (p.stockQty ?? 10) <= 0 || p.inStock === false).length;
  const averageOrderValue = activeRevenueOrders.length > 0 ? Math.round(totalRevenue / activeRevenueOrders.length) : 0;
  const dayMap = /* @__PURE__ */ new Map();
  for (const order of activeRevenueOrders) {
    const day = (order.createdAt || "").slice(0, 10) || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    const prev = dayMap.get(day) || { revenue: 0, orders: 0 };
    dayMap.set(day, { revenue: prev.revenue + order.total, orders: prev.orders + 1 });
  }
  const revenueOverTime = Array.from(dayMap.entries()).sort((a, b) => a[0].localeCompare(b[0])).map(([date, val]) => ({ date, revenue: val.revenue, orders: val.orders }));
  const monthMap = /* @__PURE__ */ new Map();
  for (const order of activeRevenueOrders) {
    const month = (order.createdAt || "").slice(0, 7) || (/* @__PURE__ */ new Date()).toISOString().slice(0, 7);
    const prev = monthMap.get(month) || { revenue: 0, orders: 0 };
    monthMap.set(month, { revenue: prev.revenue + order.total, orders: prev.orders + 1 });
  }
  const monthlyComparison = Array.from(monthMap.entries()).sort((a, b) => a[0].localeCompare(b[0])).map(([month, val]) => ({ month, revenue: val.revenue, orders: val.orders }));
  const productMap = new Map(products.map((p) => [p.id, p]));
  const catMap = /* @__PURE__ */ new Map();
  const topProdMap = /* @__PURE__ */ new Map();
  for (const order of activeRevenueOrders) {
    for (const item of order.items) {
      const prod = productMap.get(item.productId);
      const catLabel = prod?.categoryLabel || "Crochet Pieces";
      const itemRev = item.price * item.quantity;
      const catPrev = catMap.get(catLabel) || { revenue: 0, units: 0 };
      catMap.set(catLabel, {
        revenue: catPrev.revenue + itemRev,
        units: catPrev.units + item.quantity
      });
      const prodPrev = topProdMap.get(item.productId) || {
        productId: item.productId,
        name: item.name,
        units: 0,
        revenue: 0
      };
      topProdMap.set(item.productId, {
        productId: item.productId,
        name: item.name,
        units: prodPrev.units + item.quantity,
        revenue: prodPrev.revenue + itemRev
      });
    }
  }
  const salesByCategory = Array.from(catMap.entries()).map(([category, val]) => ({ category, revenue: val.revenue, units: val.units })).sort((a, b) => b.revenue - a.revenue);
  const topSellingProducts = Array.from(topProdMap.values()).sort((a, b) => b.units - a.units || b.revenue - a.revenue).slice(0, 8);
  const statuses = [
    "PENDING_CONFIRMATION",
    "CONFIRMED",
    "PROCESSING",
    "SHIPPED",
    "DELIVERED",
    "CANCELLED",
    "REFUNDED"
  ];
  const orderStatusDistribution = statuses.map((status) => ({
    status,
    count: filteredOrders.filter(
      (o) => status === "PENDING_CONFIRMATION" ? o.status === "PENDING_CONFIRMATION" || o.status === "PENDING" : o.status === status
    ).length
  }));
  return {
    totalRevenue,
    totalOrders,
    totalProducts: products.length,
    totalCustomers: customers.length,
    pendingOrders,
    completedOrders,
    cancelledOrders,
    lowStockProducts,
    outOfStockProducts,
    averageOrderValue,
    revenueOverTime,
    salesByCategory,
    orderStatusDistribution,
    monthlyComparison,
    topSellingProducts,
    recentOrders: filteredOrders.slice(0, 8)
  };
}
var init_store2 = __esm({
  "server/store.ts"() {
  }
});

// src/utils/shopLogic.ts
function formatPKR(amount) {
  const rounded = Math.max(0, Math.round(amount));
  return `PKR ${rounded.toLocaleString("en-PK")}`;
}
function getEffectiveProductPrice(product) {
  if (typeof product.discountPrice === "number" && product.discountPrice > 0 && product.discountPrice < product.price) {
    return product.discountPrice;
  }
  return product.price;
}
function normalizeEmail(raw) {
  return raw.trim().toLowerCase();
}
function isValidEmailAddress(raw) {
  const email = normalizeEmail(raw);
  if (!email || email.length > 254 || /\s/.test(email)) return false;
  const parts = email.split("@");
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  if (!local || !domain || local.length > 64 || domain.length > 253) return false;
  if (local.startsWith(".") || local.endsWith(".") || local.includes("..")) return false;
  if (domain.startsWith(".") || domain.endsWith(".") || domain.includes("..")) return false;
  if (!/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+$/i.test(local)) return false;
  const domainLabels = domain.split(".");
  if (domainLabels.length < 2) return false;
  const tld = domainLabels[domainLabels.length - 1];
  if (!/^[a-z]{2,24}$/i.test(tld)) return false;
  return domainLabels.every((label) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label));
}
function normalizePakistaniMobile(raw) {
  const cleaned = raw.trim().replace(/[\s\-().]/g, "");
  if (!cleaned) return null;
  const match = cleaned.match(/^(?:\+?92|0092|0)(3\d{9})$/);
  if (!match) return null;
  return `+92${match[1]}`;
}
function normalizeAlternativePhone(raw) {
  const pk = normalizePakistaniMobile(raw);
  if (pk) return pk;
  const cleaned = raw.trim().replace(/[\s\-().]/g, "");
  if (/^\+[1-9]\d{7,14}$/.test(cleaned)) {
    return cleaned;
  }
  return null;
}
function normalizeCheckoutDetails(details) {
  const rawPrimary = (details.primaryPhone ?? details.phone ?? "").trim();
  const normalizedPrimary = normalizePakistaniMobile(rawPrimary) || rawPrimary;
  const sameAsPrimary = details.sameAsPrimaryForWhatsapp !== false;
  const rawWhatsapp = (details.whatsappPhone ?? "").trim();
  const normalizedWhatsapp = sameAsPrimary ? normalizedPrimary : normalizeAlternativePhone(rawWhatsapp) || rawWhatsapp;
  const address = (details.deliveryAddress ?? details.address ?? "").trim();
  const notes = (details.additionalInstructions ?? details.notes ?? "").trim();
  const email = normalizeEmail(details.email || "");
  const contactPreference = details.contactPreference === "Phone Call" || details.contactPreference === "Email" || details.contactPreference === "WhatsApp" ? details.contactPreference : "WhatsApp";
  return {
    fullName: (details.fullName || "").trim().replace(/\s+/g, " "),
    phone: normalizedPrimary,
    primaryPhone: normalizedPrimary,
    whatsappPhone: normalizedWhatsapp,
    sameAsPrimaryForWhatsapp: sameAsPrimary,
    contactPreference,
    email,
    city: (details.city || "").trim().replace(/\s+/g, " "),
    address,
    deliveryAddress: address,
    notes,
    additionalInstructions: notes
  };
}
function validateCheckoutForm(details) {
  const errors = {};
  const fullName = (details.fullName || "").trim().replace(/\s+/g, " ");
  if (fullName.length < 3 || fullName.length > 100 || !/[a-zA-Z\u0600-\u06FF]/.test(fullName)) {
    errors.fullName = "Please enter your full name (3\u2013100 characters).";
  }
  const email = normalizeEmail(details.email || "");
  if (!isValidEmailAddress(email)) {
    errors.email = "Please enter a valid email address (e.g. name@example.com).";
  }
  const rawPrimary = (details.primaryPhone ?? details.phone ?? "").trim();
  const normalizedPrimary = normalizePakistaniMobile(rawPrimary);
  if (!normalizedPrimary) {
    const msg = "Please enter a valid Pakistani mobile number (03XXXXXXXXX, 923XXXXXXXXX, or +923XXXXXXXXX).";
    errors.phone = msg;
    errors.primaryPhone = msg;
  }
  const sameAsPrimary = details.sameAsPrimaryForWhatsapp !== false;
  if (!sameAsPrimary) {
    const rawWa = (details.whatsappPhone || "").trim();
    if (!normalizeAlternativePhone(rawWa)) {
      errors.whatsappPhone = "Please enter a valid WhatsApp / alternative number (e.g. 03001234567 or +923001234567).";
    }
  }
  const city = (details.city || "").trim();
  if (city.length < 2 || city.length > 80) {
    errors.city = "Please enter your city (2\u201380 characters).";
  }
  const address = (details.deliveryAddress ?? details.address ?? "").trim();
  if (address.length < 10 || address.length > 300) {
    const msg = "Please enter your complete delivery address including house/street/area details (at least 10 characters).";
    errors.address = msg;
    errors.deliveryAddress = msg;
  }
  if (details.contactPreference && !["WhatsApp", "Phone Call", "Email"].includes(details.contactPreference)) {
    errors.contactPreference = "Please select how you prefer to be contacted.";
  }
  return errors;
}
function normalizeWhatsAppBusinessNumber(raw) {
  const cleaned = raw.trim().replace(/[\s\-().]/g, "");
  if (!cleaned) return null;
  const pkMatch = cleaned.match(/^(?:\+?92|0092|0)(3\d{9})$/);
  if (pkMatch) {
    return `92${pkMatch[1]}`;
  }
  const digits = cleaned.replace(/^\+/, "");
  if (/^[1-9]\d{9,14}$/.test(digits)) {
    return digits;
  }
  return null;
}
function isValidInstagramUrl(raw) {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return false;
    }
    const host = parsed.hostname.toLowerCase();
    return host === "instagram.com" || host === "www.instagram.com";
  } catch {
    return false;
  }
}
function normalizeInstagramHandle(raw) {
  const trimmed = raw.trim().replace(/\s+/g, "");
  if (!trimmed) return STORE_CONFIG.instagramHandle;
  return trimmed.startsWith("@") ? trimmed : `@${trimmed}`;
}
function sanitizeExternalUrl(raw, fallback) {
  if (!raw || !raw.trim()) return fallback;
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
  } catch {
  }
  return fallback;
}
var init_shopLogic = __esm({
  "src/utils/shopLogic.ts"() {
    init_store();
  }
});

// server/stores/sqliteStore.ts
var sqliteStore_exports = {};
__export(sqliteStore_exports, {
  SqliteStore: () => SqliteStore
});
import crypto4 from "node:crypto";
import fs2 from "node:fs";
import { createRequire } from "node:module";
import path2 from "node:path";
function slugify2(input) {
  return input.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "crochet-item";
}
var SqliteStore;
var init_sqliteStore = __esm({
  "server/stores/sqliteStore.ts"() {
    init_products();
    init_shopLogic();
    init_defaults();
    init_store2();
    SqliteStore = class {
      constructor(dbPath) {
        this.engine = "sqlite";
        const defaultDir = process.env.VERCEL ? "/tmp" : path2.resolve(process.cwd(), "data");
        const resolvedPath = dbPath || process.env.SQLITE_DB_PATH?.trim() || path2.join(defaultDir, "fizah_knits.db");
        if (resolvedPath !== ":memory:") {
          fs2.mkdirSync(path2.dirname(resolvedPath), { recursive: true });
        }
        const require2 = createRequire(import.meta.url);
        const { DatabaseSync } = require2("node:sqlite");
        this.db = new DatabaseSync(resolvedPath);
        this.initSchema();
        this.seedDefaultsIfEmpty();
      }
      initSchema() {
        this.db.exec(`
      PRAGMA journal_mode = WAL;
      CREATE TABLE IF NOT EXISTS admins (
        id TEXT PRIMARY KEY,
        email TEXT NOT NULL UNIQUE,
        name TEXT NOT NULL,
        password_hash TEXT NOT NULL,
        role TEXT NOT NULL DEFAULT 'ADMIN',
        must_change_password INTEGER NOT NULL DEFAULT 0,
        failed_login_attempts INTEGER NOT NULL DEFAULT 0,
        locked_until TEXT,
        reset_token_hash TEXT,
        reset_token_expires_at TEXT,
        last_login_at TEXT,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS admin_sessions (
        session_id TEXT PRIMARY KEY,
        admin_id TEXT NOT NULL,
        expires_at TEXT NOT NULL,
        remember_me INTEGER NOT NULL DEFAULT 0,
        revoked_at TEXT
      );
      CREATE TABLE IF NOT EXISTS activity_logs (
        id TEXT PRIMARY KEY,
        admin_id TEXT NOT NULL,
        admin_email TEXT NOT NULL,
        action TEXT NOT NULL,
        record_id TEXT,
        metadata TEXT,
        ip_address TEXT,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS categories (
        id TEXT PRIMARY KEY,
        slug TEXT NOT NULL UNIQUE,
        name TEXT NOT NULL,
        subtitle TEXT NOT NULL DEFAULT '',
        description TEXT NOT NULL DEFAULT '',
        motif TEXT NOT NULL DEFAULT 'daisy-tote',
        accent_hex TEXT NOT NULL DEFAULT '#C58F9D',
        image TEXT,
        cloudinary_public_id TEXT,
        visible INTEGER NOT NULL DEFAULT 1,
        sort_order INTEGER NOT NULL DEFAULT 0
      );
      CREATE TABLE IF NOT EXISTS collections (
        id TEXT PRIMARY KEY,
        slug TEXT NOT NULL UNIQUE,
        name TEXT NOT NULL,
        description TEXT NOT NULL DEFAULT '',
        accent_hex TEXT NOT NULL DEFAULT '#DCD2F0',
        cover_image TEXT,
        cloudinary_public_id TEXT,
        visible INTEGER NOT NULL DEFAULT 1,
        sort_order INTEGER NOT NULL DEFAULT 0
      );
      CREATE TABLE IF NOT EXISTS products (
        id TEXT PRIMARY KEY,
        slug TEXT NOT NULL,
        sku TEXT,
        name TEXT NOT NULL,
        category TEXT NOT NULL,
        category_label TEXT NOT NULL,
        collection TEXT NOT NULL,
        collection_label TEXT NOT NULL,
        price INTEGER NOT NULL,
        discount_price INTEGER,
        short_description TEXT NOT NULL,
        description TEXT NOT NULL,
        colors_json TEXT NOT NULL,
        sizes_json TEXT NOT NULL,
        tags_json TEXT NOT NULL DEFAULT '[]',
        motif TEXT NOT NULL,
        primary_image TEXT,
        secondary_lifestyle_image TEXT,
        gallery_images_json TEXT NOT NULL DEFAULT '[]',
        preparation_time TEXT NOT NULL,
        yarn_material TEXT NOT NULL,
        care_instructions TEXT NOT NULL,
        is_featured INTEGER NOT NULL DEFAULT 0,
        is_best_seller INTEGER NOT NULL DEFAULT 0,
        is_new_arrival INTEGER NOT NULL DEFAULT 0,
        published INTEGER NOT NULL DEFAULT 1,
        stock_qty INTEGER NOT NULL DEFAULT 12,
        low_stock_threshold INTEGER NOT NULL DEFAULT 3,
        dimensions TEXT,
        in_stock INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS customers (
        id TEXT PRIMARY KEY,
        email TEXT NOT NULL UNIQUE,
        full_name TEXT NOT NULL,
        phone TEXT NOT NULL,
        city TEXT NOT NULL,
        address TEXT NOT NULL,
        orders_count INTEGER NOT NULL DEFAULT 0,
        total_spent INTEGER NOT NULL DEFAULT 0,
        last_order_at TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS orders (
        order_number TEXT PRIMARY KEY,
        customer_id TEXT,
        full_name TEXT NOT NULL,
        phone TEXT NOT NULL,
        email TEXT NOT NULL,
        city TEXT NOT NULL,
        address TEXT NOT NULL,
        notes TEXT NOT NULL DEFAULT '',
        items_json TEXT NOT NULL,
        subtotal INTEGER NOT NULL,
        discount_amount INTEGER NOT NULL DEFAULT 0,
        coupon_code TEXT,
        delivery_fee INTEGER NOT NULL,
        total INTEGER NOT NULL,
        payment_method TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'PENDING',
        tracking_number TEXT,
        courier_name TEXT,
        estimated_delivery TEXT,
        stock_restored INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS coupons (
        id TEXT PRIMARY KEY,
        code TEXT NOT NULL UNIQUE,
        discount_type TEXT NOT NULL,
        discount_value INTEGER NOT NULL,
        min_order_amount INTEGER NOT NULL DEFAULT 0,
        max_discount_amount INTEGER,
        usage_limit INTEGER,
        used_count INTEGER NOT NULL DEFAULT 0,
        expires_at TEXT,
        enabled INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS reviews (
        id TEXT PRIMARY KEY,
        product_id TEXT NOT NULL,
        product_name TEXT NOT NULL,
        customer_name TEXT NOT NULL,
        city TEXT NOT NULL,
        rating INTEGER NOT NULL,
        comment TEXT NOT NULL,
        verified_purchase INTEGER NOT NULL DEFAULT 0,
        status TEXT NOT NULL DEFAULT 'PENDING',
        admin_reply TEXT,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS inventory_transactions (
        id TEXT PRIMARY KEY,
        product_id TEXT NOT NULL,
        product_name TEXT NOT NULL,
        change INTEGER NOT NULL,
        previous_qty INTEGER NOT NULL,
        new_qty INTEGER NOT NULL,
        reason TEXT NOT NULL,
        order_number TEXT,
        admin_email TEXT,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS media_assets (
        public_id TEXT PRIMARY KEY,
        url TEXT NOT NULL,
        width INTEGER DEFAULT 0,
        height INTEGER DEFAULT 0,
        format TEXT DEFAULT 'webp',
        product_id TEXT,
        label TEXT,
        uploaded_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS custom_orders (
        id TEXT PRIMARY KEY,
        request_number TEXT NOT NULL UNIQUE,
        customer_name TEXT NOT NULL,
        phone TEXT NOT NULL,
        email TEXT NOT NULL,
        product_idea TEXT NOT NULL,
        preferred_color TEXT NOT NULL DEFAULT '',
        preferred_size TEXT NOT NULL DEFAULT '',
        budget TEXT NOT NULL DEFAULT '',
        instructions TEXT NOT NULL DEFAULT '',
        reference_image_url TEXT,
        cloudinary_public_id TEXT,
        status TEXT NOT NULL DEFAULT 'PENDING',
        admin_notes TEXT,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS inquiries (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        topic TEXT NOT NULL,
        message TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'New',
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS settings (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL
      );
    `);
        const productCols = this.db.prepare(`PRAGMA table_info(products)`).all().map((c) => c.name);
        const missingProductCols = [
          ["sku", "TEXT"],
          ["discount_price", "INTEGER"],
          ["tags_json", "TEXT NOT NULL DEFAULT '[]'"],
          ["gallery_images_json", "TEXT NOT NULL DEFAULT '[]'"],
          ["is_featured", "INTEGER NOT NULL DEFAULT 0"],
          ["published", "INTEGER NOT NULL DEFAULT 1"],
          ["stock_qty", "INTEGER NOT NULL DEFAULT 12"],
          ["low_stock_threshold", "INTEGER NOT NULL DEFAULT 3"]
        ];
        for (const [col, def] of missingProductCols) {
          if (!productCols.includes(col)) {
            this.db.exec(`ALTER TABLE products ADD COLUMN ${col} ${def}`);
          }
        }
        const custCols = this.db.prepare(`PRAGMA table_info(customers)`).all().map((c) => c.name);
        if (!custCols.includes("whatsapp_phone")) {
          this.db.exec(`ALTER TABLE customers ADD COLUMN whatsapp_phone TEXT`);
        }
        const orderCols = this.db.prepare(`PRAGMA table_info(orders)`).all().map((c) => c.name);
        const missingOrderCols = [
          ["customer_id", "TEXT"],
          ["primary_phone", "TEXT"],
          ["whatsapp_phone", "TEXT"],
          ["contact_preference", "TEXT NOT NULL DEFAULT 'WhatsApp'"],
          ["contact_verification_status", "TEXT NOT NULL DEFAULT 'UNVERIFIED'"],
          ["payment_status", "TEXT NOT NULL DEFAULT 'UNPAID'"],
          ["admin_note", "TEXT NOT NULL DEFAULT ''"],
          ["status_history_json", "TEXT NOT NULL DEFAULT '[]'"],
          ["idempotency_key", "TEXT"],
          ["discount_amount", "INTEGER NOT NULL DEFAULT 0"],
          ["coupon_code", "TEXT"],
          ["tracking_number", "TEXT"],
          ["courier_name", "TEXT"],
          ["estimated_delivery", "TEXT"],
          ["stock_restored", "INTEGER NOT NULL DEFAULT 0"],
          ["updated_at", "TEXT"]
        ];
        for (const [col, def] of missingOrderCols) {
          if (!orderCols.includes(col)) {
            this.db.exec(`ALTER TABLE orders ADD COLUMN ${col} ${def}`);
          }
        }
        this.db.exec(`
      CREATE UNIQUE INDEX IF NOT EXISTS idx_orders_idempotency_key
      ON orders(idempotency_key)
      WHERE idempotency_key IS NOT NULL
    `);
      }
      seedDefaultsIfEmpty() {
        const catCount = this.db.prepare("SELECT COUNT(*) AS c FROM categories").get().c;
        if (catCount === 0) {
          const stmt = this.db.prepare(`
        INSERT INTO categories (id, slug, name, subtitle, description, motif, accent_hex, image, visible, sort_order)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
          for (const c of buildDefaultCategories()) {
            stmt.run(
              c.id,
              c.slug,
              c.name,
              c.subtitle,
              c.description || "",
              c.motif,
              c.accentHex,
              c.image || null,
              c.visible ? 1 : 0,
              c.sortOrder
            );
          }
        }
        const colCount = this.db.prepare("SELECT COUNT(*) AS c FROM collections").get().c;
        if (colCount === 0) {
          const stmt = this.db.prepare(`
        INSERT INTO collections (id, slug, name, description, accent_hex, visible, sort_order)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `);
          for (const c of buildDefaultCollections()) {
            stmt.run(c.id, c.slug, c.name, c.description, c.accentHex, c.visible ? 1 : 0, c.sortOrder);
          }
        }
        const prodCount = this.db.prepare("SELECT COUNT(*) AS c FROM products").get().c;
        if (prodCount === 0) {
          const stmt = this.db.prepare(`
        INSERT INTO products (
          id, slug, sku, name, category, category_label, collection, collection_label,
          price, short_description, description, colors_json, sizes_json, tags_json, motif,
          primary_image, secondary_lifestyle_image, gallery_images_json, preparation_time,
          yarn_material, care_instructions, is_featured, is_best_seller, is_new_arrival,
          published, stock_qty, low_stock_threshold, dimensions, in_stock
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 12, 3, ?, 1)
      `);
          this.db.exec("BEGIN");
          try {
            PRODUCTS.forEach((p, idx) => {
              stmt.run(
                p.id,
                p.slug,
                `FK-${1001 + idx}`,
                p.name,
                p.category,
                p.categoryLabel,
                p.collection,
                p.collectionLabel,
                p.price,
                p.shortDescription,
                p.description,
                JSON.stringify(p.colors),
                JSON.stringify(p.sizes || ["One Size"]),
                JSON.stringify([p.categoryLabel, p.collectionLabel]),
                p.motif,
                p.primaryImage || null,
                p.secondaryLifestyleImage || null,
                JSON.stringify(p.primaryImage ? [{ url: p.primaryImage }] : []),
                p.preparationTime,
                p.yarnMaterial,
                p.careInstructions,
                p.isBestSeller ? 1 : 0,
                p.isBestSeller ? 1 : 0,
                p.isNewArrival ? 1 : 0,
                p.dimensions || null
              );
            });
            this.db.exec("COMMIT");
          } catch (err) {
            this.db.exec("ROLLBACK");
            throw err;
          }
        }
        const settingRow = this.db.prepare("SELECT value FROM settings WHERE key = ?").get("store_config");
        if (!settingRow) {
          this.db.prepare("INSERT INTO settings (key, value) VALUES (?, ?)").run("store_config", JSON.stringify(buildDefaultWebsiteSettings()));
        }
      }
      mapAdmin(row) {
        return {
          id: String(row.id),
          email: String(row.email),
          name: String(row.name),
          role: "ADMIN",
          passwordHash: String(row.password_hash),
          mustChangePassword: Boolean(row.must_change_password),
          failedLoginAttempts: Number(row.failed_login_attempts || 0),
          lockedUntil: row.locked_until ? String(row.locked_until) : null,
          resetTokenHash: row.reset_token_hash ? String(row.reset_token_hash) : null,
          resetTokenExpiresAt: row.reset_token_expires_at ? String(row.reset_token_expires_at) : null,
          lastLoginAt: row.last_login_at ? String(row.last_login_at) : void 0
        };
      }
      mapProduct(row) {
        const stockQty = Number(row.stock_qty ?? 12);
        return {
          id: String(row.id),
          slug: String(row.slug),
          sku: row.sku ? String(row.sku) : void 0,
          name: String(row.name),
          category: String(row.category),
          categoryLabel: String(row.category_label),
          collection: String(row.collection),
          collectionLabel: String(row.collection_label),
          price: Number(row.price),
          discountPrice: typeof row.discount_price === "number" && row.discount_price > 0 ? row.discount_price : void 0,
          shortDescription: String(row.short_description),
          description: String(row.description),
          colors: JSON.parse(String(row.colors_json || "[]")),
          sizes: JSON.parse(String(row.sizes_json || '["One Size"]')),
          tags: JSON.parse(String(row.tags_json || "[]")),
          motif: String(row.motif),
          primaryImage: row.primary_image ? String(row.primary_image) : void 0,
          secondaryLifestyleImage: row.secondary_lifestyle_image ? String(row.secondary_lifestyle_image) : void 0,
          galleryImages: JSON.parse(
            String(row.gallery_images_json || "[]")
          ),
          preparationTime: String(row.preparation_time),
          yarnMaterial: String(row.yarn_material),
          careInstructions: String(row.care_instructions),
          isFeatured: Boolean(row.is_featured),
          isBestSeller: Boolean(row.is_best_seller),
          isNewArrival: Boolean(row.is_new_arrival),
          published: row.published !== 0,
          stockQty,
          lowStockThreshold: Number(row.low_stock_threshold ?? 3),
          dimensions: row.dimensions ? String(row.dimensions) : void 0,
          inStock: Boolean(row.in_stock) && stockQty > 0,
          createdAt: row.created_at ? String(row.created_at) : void 0
        };
      }
      mapOrder(row) {
        const primaryPhone = String(row.primary_phone || row.phone || "");
        const whatsappPhone = String(row.whatsapp_phone || primaryPhone);
        const contactPreference = String(row.contact_preference || "WhatsApp");
        const status = String(row.status || "PENDING_CONFIRMATION").toUpperCase();
        const paymentMethod = row.payment_method === "Bank Transfer" ? "Bank Transfer" : row.payment_method === "WhatsApp Order" ? "WhatsApp Order" : "Cash on Delivery";
        const paymentStatus = String(
          row.payment_status || (paymentMethod === "Bank Transfer" ? "PENDING_VERIFICATION" : "UNPAID")
        );
        const fullName = String(row.full_name || "");
        const email = String(row.email || "");
        const city = String(row.city || "");
        const address = String(row.address || "");
        const notes = String(row.notes || "");
        const rawItems = JSON.parse(String(row.items_json || "[]"));
        const items = rawItems.map((it) => ({
          ...it,
          unitPrice: it.unitPrice ?? it.price,
          lineTotal: it.lineTotal ?? it.price * it.quantity
        }));
        const statusHistory = JSON.parse(
          String(row.status_history_json || "[]")
        );
        return {
          orderNumber: String(row.order_number),
          orderId: String(row.order_number),
          customer: {
            fullName,
            phone: primaryPhone,
            primaryPhone,
            whatsappPhone,
            sameAsPrimaryForWhatsapp: whatsappPhone === primaryPhone,
            contactPreference,
            email,
            city,
            address,
            deliveryAddress: address,
            notes,
            additionalInstructions: notes
          },
          customerName: fullName,
          email,
          primaryPhone,
          whatsappPhone,
          contactPreference,
          contactVerificationStatus: String(
            row.contact_verification_status || "UNVERIFIED"
          ),
          city,
          deliveryAddress: address,
          additionalInstructions: notes,
          items,
          subtotal: Number(row.subtotal),
          discountAmount: Number(row.discount_amount || 0),
          couponCode: row.coupon_code ? String(row.coupon_code) : void 0,
          deliveryFee: Number(row.delivery_fee),
          deliveryCharges: Number(row.delivery_fee),
          total: Number(row.total),
          totalAmount: Number(row.total),
          paymentMethod,
          paymentStatus,
          status,
          orderStatus: status,
          adminNote: row.admin_note ? String(row.admin_note) : "",
          statusHistory,
          trackingNumber: row.tracking_number ? String(row.tracking_number) : void 0,
          courierName: row.courier_name ? String(row.courier_name) : void 0,
          estimatedDelivery: row.estimated_delivery ? String(row.estimated_delivery) : void 0,
          createdAt: String(row.created_at),
          updatedAt: row.updated_at ? String(row.updated_at) : String(row.created_at)
        };
      }
      async countAdmins() {
        const row = this.db.prepare("SELECT COUNT(*) AS c FROM admins").get();
        return row.c;
      }
      async getAdminByEmail(email) {
        const row = this.db.prepare("SELECT * FROM admins WHERE email = ?").get(email.trim().toLowerCase());
        return row ? this.mapAdmin(row) : null;
      }
      async getAdminById(id) {
        const row = this.db.prepare("SELECT * FROM admins WHERE id = ?").get(id);
        return row ? this.mapAdmin(row) : null;
      }
      async createInitialAdmin(input) {
        const id = crypto4.randomUUID();
        this.db.prepare(`
        INSERT INTO admins (id, email, name, password_hash, role, must_change_password)
        VALUES (?, ?, ?, ?, 'ADMIN', ?)
      `).run(
          id,
          input.email.trim().toLowerCase(),
          input.name.trim() || "FIZAH.KNITS Admin",
          input.passwordHash,
          input.mustChangePassword ? 1 : 0
        );
        return await this.getAdminById(id);
      }
      async updateAdminLoginState(id, patch) {
        if (patch.failedLoginAttempts !== void 0) {
          this.db.prepare("UPDATE admins SET failed_login_attempts = ? WHERE id = ?").run(patch.failedLoginAttempts, id);
        }
        if (patch.lockedUntil !== void 0) {
          this.db.prepare("UPDATE admins SET locked_until = ? WHERE id = ?").run(patch.lockedUntil, id);
        }
        if (patch.lastLoginAt !== void 0) {
          this.db.prepare("UPDATE admins SET last_login_at = ? WHERE id = ?").run(patch.lastLoginAt, id);
        }
      }
      async updateAdminPassword(id, passwordHash, mustChangePassword) {
        this.db.prepare(`
        UPDATE admins
        SET password_hash = ?, must_change_password = ?, failed_login_attempts = 0, locked_until = NULL
        WHERE id = ?
      `).run(passwordHash, mustChangePassword ? 1 : 0, id);
      }
      async setAdminResetToken(email, tokenHash, expiresAt) {
        const info = this.db.prepare("UPDATE admins SET reset_token_hash = ?, reset_token_expires_at = ? WHERE email = ?").run(tokenHash, expiresAt, email.trim().toLowerCase());
        return Number(info.changes) > 0;
      }
      async consumeAdminResetToken(email, tokenHash, newPasswordHash) {
        const row = this.db.prepare("SELECT id, reset_token_expires_at FROM admins WHERE email = ? AND reset_token_hash = ?").get(email.trim().toLowerCase(), tokenHash);
        if (!row || !row.reset_token_expires_at) return false;
        if (new Date(row.reset_token_expires_at).getTime() <= Date.now()) return false;
        this.db.prepare(`
        UPDATE admins
        SET password_hash = ?, must_change_password = 0, reset_token_hash = NULL,
            reset_token_expires_at = NULL, failed_login_attempts = 0, locked_until = NULL
        WHERE id = ?
      `).run(newPasswordHash, row.id);
        return true;
      }
      async createSession(input) {
        this.db.prepare(`
        INSERT INTO admin_sessions (session_id, admin_id, expires_at, remember_me)
        VALUES (?, ?, ?, ?)
      `).run(input.sessionId, input.adminId, input.expiresAt, input.rememberMe ? 1 : 0);
      }
      async isSessionActive(sessionId) {
        const row = this.db.prepare("SELECT expires_at, revoked_at FROM admin_sessions WHERE session_id = ?").get(sessionId);
        if (!row || row.revoked_at) return false;
        return new Date(row.expires_at).getTime() > Date.now();
      }
      async revokeSession(sessionId) {
        this.db.prepare("UPDATE admin_sessions SET revoked_at = ? WHERE session_id = ?").run((/* @__PURE__ */ new Date()).toISOString(), sessionId);
      }
      async revokeAllSessionsForAdmin(adminId) {
        this.db.prepare("UPDATE admin_sessions SET revoked_at = ? WHERE admin_id = ? AND revoked_at IS NULL").run((/* @__PURE__ */ new Date()).toISOString(), adminId);
      }
      async logActivity(input) {
        this.db.prepare(`
        INSERT INTO activity_logs (id, admin_id, admin_email, action, record_id, metadata, ip_address, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
          crypto4.randomUUID(),
          input.adminId,
          input.adminEmail,
          input.action,
          input.recordId || null,
          input.metadata || null,
          input.ipAddress || null,
          (/* @__PURE__ */ new Date()).toISOString()
        );
      }
      async listActivityLogs(limit = 60) {
        const rows = this.db.prepare("SELECT * FROM activity_logs ORDER BY created_at DESC LIMIT ?").all(limit);
        return rows.map((r) => ({
          id: String(r.id),
          adminId: String(r.admin_id),
          adminEmail: String(r.admin_email),
          action: String(r.action),
          recordId: r.record_id ? String(r.record_id) : void 0,
          metadata: r.metadata ? String(r.metadata) : void 0,
          ipAddress: r.ip_address ? String(r.ip_address) : void 0,
          createdAt: String(r.created_at)
        }));
      }
      async listCategories(includeHidden = false) {
        const sql = includeHidden ? "SELECT * FROM categories ORDER BY sort_order ASC, name ASC" : "SELECT * FROM categories WHERE visible = 1 ORDER BY sort_order ASC, name ASC";
        const rows = this.db.prepare(sql).all();
        return rows.map((r) => ({
          id: String(r.id),
          slug: String(r.slug),
          name: String(r.name),
          subtitle: String(r.subtitle || ""),
          description: String(r.description || ""),
          motif: String(r.motif || "daisy-tote"),
          accentHex: String(r.accent_hex || "#C58F9D"),
          image: r.image ? String(r.image) : void 0,
          cloudinaryPublicId: r.cloudinary_public_id ? String(r.cloudinary_public_id) : void 0,
          visible: Boolean(r.visible),
          sortOrder: Number(r.sort_order || 0)
        }));
      }
      async upsertCategory(input) {
        const id = (input.id || slugify2(input.name)).trim();
        this.db.prepare(`
        INSERT INTO categories (id, slug, name, subtitle, description, motif, accent_hex, image, cloudinary_public_id, visible, sort_order)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(id) DO UPDATE SET
          name = excluded.name,
          subtitle = excluded.subtitle,
          description = excluded.description,
          motif = excluded.motif,
          accent_hex = excluded.accent_hex,
          image = excluded.image,
          cloudinary_public_id = excluded.cloudinary_public_id,
          visible = excluded.visible,
          sort_order = excluded.sort_order
      `).run(
          id,
          id,
          input.name.trim(),
          (input.subtitle || input.description || "").trim(),
          (input.description || input.subtitle || "").trim(),
          input.motif || "daisy-tote",
          input.accentHex || "#C58F9D",
          input.image || null,
          input.cloudinaryPublicId || null,
          input.visible !== false ? 1 : 0,
          Number(input.sortOrder ?? 0)
        );
        const list = await this.listCategories(true);
        return list.find((c) => c.id === id);
      }
      async deleteCategory(id) {
        const info = this.db.prepare("DELETE FROM categories WHERE id = ?").run(id);
        return Number(info.changes) > 0;
      }
      async listCollections(includeHidden = false) {
        const sql = includeHidden ? "SELECT * FROM collections ORDER BY sort_order ASC, name ASC" : "SELECT * FROM collections WHERE visible = 1 ORDER BY sort_order ASC, name ASC";
        const rows = this.db.prepare(sql).all();
        return rows.map((r) => ({
          id: String(r.id),
          slug: String(r.slug),
          name: String(r.name),
          description: String(r.description || ""),
          accentHex: String(r.accent_hex || "#DCD2F0"),
          coverImage: r.cover_image ? String(r.cover_image) : void 0,
          cloudinaryPublicId: r.cloudinary_public_id ? String(r.cloudinary_public_id) : void 0,
          visible: Boolean(r.visible),
          sortOrder: Number(r.sort_order || 0)
        }));
      }
      async upsertCollection(input) {
        const id = (input.id || slugify2(input.name)).trim();
        this.db.prepare(`
        INSERT INTO collections (id, slug, name, description, accent_hex, cover_image, cloudinary_public_id, visible, sort_order)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(id) DO UPDATE SET
          name = excluded.name,
          description = excluded.description,
          accent_hex = excluded.accent_hex,
          cover_image = excluded.cover_image,
          cloudinary_public_id = excluded.cloudinary_public_id,
          visible = excluded.visible,
          sort_order = excluded.sort_order
      `).run(
          id,
          id,
          input.name.trim(),
          (input.description || "").trim(),
          input.accentHex || "#DCD2F0",
          input.coverImage || null,
          input.cloudinaryPublicId || null,
          input.visible !== false ? 1 : 0,
          Number(input.sortOrder ?? 0)
        );
        const list = await this.listCollections(true);
        return list.find((c) => c.id === id);
      }
      async deleteCollection(id) {
        const info = this.db.prepare("DELETE FROM collections WHERE id = ?").run(id);
        return Number(info.changes) > 0;
      }
      async listProducts(includeDrafts = false) {
        const sql = includeDrafts ? "SELECT * FROM products ORDER BY is_best_seller DESC, rowid DESC" : "SELECT * FROM products WHERE published != 0 ORDER BY is_best_seller DESC, rowid ASC";
        const rows = this.db.prepare(sql).all();
        return rows.map((r) => this.mapProduct(r));
      }
      async getProductById(id) {
        const row = this.db.prepare("SELECT * FROM products WHERE id = ?").get(id);
        return row ? this.mapProduct(row) : null;
      }
      async createProduct(input) {
        const baseSlug = slugify2(input.name);
        const id = input.id?.trim() || `${baseSlug}-${Date.now().toString(36)}`;
        const stockQty = Math.max(0, Math.round(Number(input.stockQty ?? 12)));
        const primaryImage = input.primaryImage || input.galleryImages?.[0]?.url || null;
        const gallery = input.galleryImages?.length ? input.galleryImages : primaryImage ? [{ url: primaryImage }] : [];
        this.db.prepare(`
        INSERT INTO products (
          id, slug, sku, name, category, category_label, collection, collection_label,
          price, discount_price, short_description, description, colors_json, sizes_json,
          tags_json, motif, primary_image, secondary_lifestyle_image, gallery_images_json,
          preparation_time, yarn_material, care_instructions, is_featured, is_best_seller,
          is_new_arrival, published, stock_qty, low_stock_threshold, dimensions, in_stock, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
          id,
          baseSlug,
          input.sku?.trim() || `FK-${Date.now().toString().slice(-4)}`,
          input.name.trim(),
          input.category || "accessories",
          input.categoryLabel || "Crochet Accessories",
          input.collection || "crochet-accessories",
          input.collectionLabel || "Crochet Accessories",
          Math.max(100, Math.round(input.price)),
          typeof input.discountPrice === "number" && input.discountPrice > 0 ? Math.round(input.discountPrice) : null,
          input.shortDescription.trim(),
          (input.description || input.shortDescription).trim(),
          JSON.stringify(
            input.colors?.length ? input.colors : [{ name: "Dusty Rose", hex: "#C58F9D" }]
          ),
          JSON.stringify(input.sizes?.length ? input.sizes : ["One Size"]),
          JSON.stringify(input.tags || []),
          input.motif || "hair-bow",
          primaryImage,
          input.secondaryLifestyleImage || null,
          JSON.stringify(gallery),
          input.preparationTime || "3\u20135 business days",
          input.yarnMaterial || "100% Combed Milk Cotton",
          input.careInstructions || "Hand wash cold; dry flat.",
          input.isFeatured ? 1 : 0,
          input.isBestSeller ? 1 : 0,
          input.isNewArrival !== false ? 1 : 0,
          input.published !== false ? 1 : 0,
          stockQty,
          Math.max(0, Math.round(Number(input.lowStockThreshold ?? 3))),
          input.dimensions || null,
          stockQty > 0 && input.inStock !== false ? 1 : 0,
          (/* @__PURE__ */ new Date()).toISOString()
        );
        return await this.getProductById(id);
      }
      async updateProduct(id, patch) {
        const existing = await this.getProductById(id);
        if (!existing) return null;
        const stockQty = patch.stockQty !== void 0 ? Math.max(0, Math.round(patch.stockQty)) : existing.stockQty ?? 12;
        const inStock = patch.stockQty !== void 0 ? stockQty > 0 : patch.inStock !== void 0 ? patch.inStock : existing.inStock !== false;
        this.db.prepare(`
        UPDATE products SET
          sku = ?, name = ?, category = ?, category_label = ?, collection = ?, collection_label = ?,
          price = ?, discount_price = ?, short_description = ?, description = ?,
          colors_json = ?, sizes_json = ?, tags_json = ?, motif = ?, primary_image = ?,
          gallery_images_json = ?, preparation_time = ?, yarn_material = ?, care_instructions = ?,
          is_featured = ?, is_best_seller = ?, is_new_arrival = ?, published = ?,
          stock_qty = ?, low_stock_threshold = ?, dimensions = ?, in_stock = ?
        WHERE id = ?
      `).run(
          patch.sku !== void 0 ? patch.sku.trim() : existing.sku || null,
          patch.name !== void 0 ? patch.name.trim() : existing.name,
          patch.category !== void 0 ? patch.category : existing.category,
          patch.categoryLabel !== void 0 ? patch.categoryLabel : existing.categoryLabel,
          patch.collection !== void 0 ? patch.collection : existing.collection,
          patch.collectionLabel !== void 0 ? patch.collectionLabel : existing.collectionLabel,
          patch.price !== void 0 ? Math.max(100, Math.round(patch.price)) : existing.price,
          patch.discountPrice !== void 0 ? patch.discountPrice && patch.discountPrice > 0 ? Math.round(patch.discountPrice) : null : existing.discountPrice || null,
          patch.shortDescription !== void 0 ? patch.shortDescription.trim() : existing.shortDescription,
          patch.description !== void 0 ? patch.description.trim() : existing.description,
          JSON.stringify(patch.colors !== void 0 ? patch.colors : existing.colors),
          JSON.stringify(patch.sizes !== void 0 ? patch.sizes : existing.sizes || ["One Size"]),
          JSON.stringify(patch.tags !== void 0 ? patch.tags : existing.tags || []),
          patch.motif !== void 0 ? patch.motif : existing.motif,
          patch.primaryImage !== void 0 ? patch.primaryImage || null : existing.primaryImage || null,
          JSON.stringify(
            patch.galleryImages !== void 0 ? patch.galleryImages : existing.galleryImages || []
          ),
          patch.preparationTime !== void 0 ? patch.preparationTime : existing.preparationTime,
          patch.yarnMaterial !== void 0 ? patch.yarnMaterial : existing.yarnMaterial,
          patch.careInstructions !== void 0 ? patch.careInstructions : existing.careInstructions,
          (patch.isFeatured !== void 0 ? patch.isFeatured : Boolean(existing.isFeatured)) ? 1 : 0,
          (patch.isBestSeller !== void 0 ? patch.isBestSeller : Boolean(existing.isBestSeller)) ? 1 : 0,
          (patch.isNewArrival !== void 0 ? patch.isNewArrival : Boolean(existing.isNewArrival)) ? 1 : 0,
          (patch.published !== void 0 ? patch.published : existing.published !== false) ? 1 : 0,
          stockQty,
          patch.lowStockThreshold !== void 0 ? Math.max(0, Math.round(patch.lowStockThreshold)) : existing.lowStockThreshold ?? 3,
          patch.dimensions !== void 0 ? patch.dimensions || null : existing.dimensions || null,
          inStock ? 1 : 0,
          id
        );
        return this.getProductById(id);
      }
      async deleteProduct(id) {
        const info = this.db.prepare("DELETE FROM products WHERE id = ?").run(id);
        return Number(info.changes) > 0;
      }
      async bulkDeleteProducts(ids) {
        let deleted = 0;
        this.db.exec("BEGIN");
        try {
          for (const id of ids) {
            const info = this.db.prepare("DELETE FROM products WHERE id = ?").run(id);
            deleted += Number(info.changes);
          }
          this.db.exec("COMMIT");
        } catch (err) {
          this.db.exec("ROLLBACK");
          throw err;
        }
        return deleted;
      }
      async adjustInventory(input) {
        const prod = await this.getProductById(input.productId);
        if (!prod) return null;
        const prevQty = Number(prod.stockQty ?? 0);
        const nextQty = Math.max(0, prevQty + Math.round(input.delta));
        this.db.prepare("UPDATE products SET stock_qty = ?, in_stock = ? WHERE id = ?").run(nextQty, nextQty > 0 ? 1 : 0, prod.id);
        this.db.prepare(`
        INSERT INTO inventory_transactions (id, product_id, product_name, change, previous_qty, new_qty, reason, order_number, admin_email, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
          crypto4.randomUUID(),
          prod.id,
          prod.name,
          nextQty - prevQty,
          prevQty,
          nextQty,
          input.reason,
          input.orderNumber || null,
          input.adminEmail || null,
          (/* @__PURE__ */ new Date()).toISOString()
        );
        return this.getProductById(prod.id);
      }
      async listInventoryTransactions(limit = 80) {
        const rows = this.db.prepare("SELECT * FROM inventory_transactions ORDER BY created_at DESC LIMIT ?").all(limit);
        return rows.map((r) => ({
          id: String(r.id),
          productId: String(r.product_id),
          productName: String(r.product_name),
          change: Number(r.change),
          previousQty: Number(r.previous_qty),
          newQty: Number(r.new_qty),
          reason: String(r.reason),
          orderNumber: r.order_number ? String(r.order_number) : void 0,
          adminEmail: r.admin_email ? String(r.admin_email) : void 0,
          createdAt: String(r.created_at)
        }));
      }
      async createOrder(input) {
        const cleanIdempotencyKey = input.idempotencyKey?.trim() || null;
        if (cleanIdempotencyKey) {
          const existingRow = this.db.prepare("SELECT * FROM orders WHERE idempotency_key = ?").get(cleanIdempotencyKey);
          if (existingRow) {
            return this.mapOrder(existingRow);
          }
        }
        const settings = await this.getSettings();
        if (!settings.storeAvailable) {
          throw new Error("Our boutique is temporarily paused for new orders.");
        }
        if (!input.items.length) {
          throw new Error("At least one product is required to place an order.");
        }
        const normalizedCustomer = normalizeCheckoutDetails(input.customer);
        const primaryPhone = normalizedCustomer.primaryPhone || normalizedCustomer.phone;
        const whatsappPhone = normalizedCustomer.whatsappPhone || primaryPhone;
        const deliveryAddress = normalizedCustomer.deliveryAddress || normalizedCustomer.address;
        const additionalInstructions = normalizedCustomer.additionalInstructions || normalizedCustomer.notes || "";
        const contactPreference = normalizedCustomer.contactPreference || "WhatsApp";
        let orderNumber = "";
        this.db.exec("BEGIN IMMEDIATE");
        try {
          const resolvedItems = [];
          let subtotal = 0;
          for (const reqItem of input.items) {
            const prod = await this.getProductById(String(reqItem.productId || ""));
            if (!prod || prod.published === false) {
              throw new Error(`Product unavailable: ${String(reqItem.productId || "")}`);
            }
            const qty = Math.max(1, Math.min(50, Math.floor(Number(reqItem.quantity) || 0)));
            const currentStock = Number(prod.stockQty ?? 0);
            const decInfo = this.db.prepare(
              `UPDATE products
             SET stock_qty = stock_qty - ?,
                 in_stock = CASE WHEN stock_qty - ? > 0 THEN 1 ELSE 0 END
             WHERE id = ? AND published != 0 AND in_stock = 1 AND stock_qty >= ?`
            ).run(qty, qty, prod.id, qty);
            if (Number(decInfo.changes) === 0) {
              throw new Error(`Insufficient stock for "${prod.name}". Only ${currentStock} left.`);
            }
            const unitPrice = typeof prod.discountPrice === "number" && prod.discountPrice > 0 && prod.discountPrice < prod.price ? prod.discountPrice : prod.price;
            const colorObj = prod.colors.find((c) => c.name === reqItem.selectedColor) || prod.colors[0];
            const resolvedColor = colorObj ? colorObj.name : "Warm Cream";
            const resolvedHex = colorObj ? colorObj.hex : "#FFF9F3";
            const resolvedSize = reqItem.selectedSize && String(reqItem.selectedSize).trim() || prod.sizes?.[0] || "One Size";
            const lineTotal = unitPrice * qty;
            subtotal += lineTotal;
            resolvedItems.push({
              key: `${prod.id}__${resolvedColor.toLowerCase()}__${resolvedSize.toLowerCase()}`,
              productId: prod.id,
              name: prod.name,
              price: unitPrice,
              unitPrice,
              lineTotal,
              selectedColor: resolvedColor,
              selectedColorHex: resolvedHex,
              selectedSize: resolvedSize,
              quantity: qty,
              motif: prod.motif,
              primaryImage: prod.primaryImage
            });
            const nextQty = Math.max(0, currentStock - qty);
            this.db.prepare(`
            INSERT INTO inventory_transactions (id, product_id, product_name, change, previous_qty, new_qty, reason, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
          `).run(
              crypto4.randomUUID(),
              prod.id,
              prod.name,
              -qty,
              currentStock,
              nextQty,
              "Customer order placed",
              (/* @__PURE__ */ new Date()).toISOString()
            );
          }
          let discountAmount = 0;
          let appliedCouponCode;
          if (input.couponCode && input.couponCode.trim()) {
            const couponCheck = await this.validateCoupon(input.couponCode.trim(), subtotal);
            if (!couponCheck.valid) {
              throw new Error(couponCheck.reason || "Invalid coupon code.");
            }
            discountAmount = couponCheck.discountAmount;
            appliedCouponCode = couponCheck.coupon?.code;
            if (appliedCouponCode) {
              this.db.prepare("UPDATE coupons SET used_count = used_count + 1 WHERE code = ?").run(appliedCouponCode);
            }
          }
          const subtotalAfterDiscount = Math.max(0, subtotal - discountAmount);
          const deliveryFee = resolveDeliveryFee(
            settings,
            subtotalAfterDiscount,
            normalizedCustomer.city
          );
          const total = subtotalAfterDiscount + deliveryFee;
          orderNumber = generateSecureOrderNumber();
          const exists = this.db.prepare("SELECT 1 FROM orders WHERE order_number = ?").get(orderNumber);
          if (exists) {
            orderNumber = generateSecureOrderNumber();
          }
          const nowIso = (/* @__PURE__ */ new Date()).toISOString();
          const paymentStatus = input.paymentMethod === "Bank Transfer" ? "PENDING_VERIFICATION" : "UNPAID";
          const existingCust = this.db.prepare("SELECT id FROM customers WHERE email = ?").get(normalizedCustomer.email);
          const customerId = existingCust ? existingCust.id : crypto4.randomUUID();
          this.db.prepare(`
          INSERT INTO customers (id, email, full_name, phone, whatsapp_phone, city, address, orders_count, total_spent, last_order_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?, ?)
          ON CONFLICT(email) DO UPDATE SET
            full_name = excluded.full_name,
            phone = excluded.phone,
            whatsapp_phone = excluded.whatsapp_phone,
            city = excluded.city,
            address = excluded.address,
            orders_count = customers.orders_count + 1,
            total_spent = customers.total_spent + excluded.total_spent,
            last_order_at = excluded.last_order_at
        `).run(
            customerId,
            normalizedCustomer.email,
            normalizedCustomer.fullName,
            primaryPhone,
            whatsappPhone,
            normalizedCustomer.city,
            deliveryAddress,
            total,
            nowIso
          );
          const initialHistory = [
            {
              status: "PENDING_CONFIRMATION",
              note: "Order received by FIZAH.KNITS",
              updatedBy: "customer",
              updatedAt: nowIso
            }
          ];
          this.db.prepare(`
          INSERT INTO orders (
            order_number, customer_id, full_name, phone, primary_phone, whatsapp_phone,
            contact_preference, contact_verification_status, email, city, address, notes,
            items_json, subtotal, discount_amount, coupon_code, delivery_fee, total,
            payment_method, payment_status, status, admin_note, status_history_json,
            idempotency_key, estimated_delivery, created_at, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, 'UNVERIFIED', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'PENDING_CONFIRMATION', '', ?, ?, ?, ?, ?)
        `).run(
            orderNumber,
            customerId,
            normalizedCustomer.fullName,
            primaryPhone,
            primaryPhone,
            whatsappPhone,
            contactPreference,
            normalizedCustomer.email,
            normalizedCustomer.city,
            deliveryAddress,
            additionalInstructions,
            JSON.stringify(resolvedItems),
            subtotal,
            discountAmount,
            appliedCouponCode || null,
            deliveryFee,
            total,
            input.paymentMethod,
            paymentStatus,
            JSON.stringify(initialHistory),
            cleanIdempotencyKey,
            settings.estimatedDeliveryText,
            nowIso,
            nowIso
          );
          this.db.exec("COMMIT");
        } catch (err) {
          this.db.exec("ROLLBACK");
          throw err;
        }
        return await this.getOrderByNumber(orderNumber);
      }
      async listOrders() {
        const rows = this.db.prepare("SELECT * FROM orders ORDER BY created_at DESC, rowid DESC").all();
        return rows.map((r) => this.mapOrder(r));
      }
      async getOrderByNumber(orderNumber) {
        const row = this.db.prepare("SELECT * FROM orders WHERE order_number = ?").get(orderNumber.trim().toUpperCase());
        return row ? this.mapOrder(row) : null;
      }
      async updateOrderStatus(orderNumber, patch, adminEmail) {
        const cleanOrderNum = orderNumber.trim().toUpperCase();
        const row = this.db.prepare("SELECT * FROM orders WHERE order_number = ?").get(cleanOrderNum);
        if (!row) return null;
        const nowIso = (/* @__PURE__ */ new Date()).toISOString();
        const prevStatus = String(row.status || "PENDING_CONFIRMATION");
        const history = JSON.parse(
          String(row.status_history_json || "[]")
        );
        if (patch.status) {
          const stockRestored = Boolean(row.stock_restored);
          if ((patch.status === "CANCELLED" || patch.status === "REFUNDED") && !stockRestored) {
            const items = JSON.parse(String(row.items_json || "[]"));
            for (const item of items) {
              await this.adjustInventory({
                productId: item.productId,
                delta: item.quantity,
                reason: `Order ${cleanOrderNum} ${patch.status.toLowerCase()}`,
                orderNumber: cleanOrderNum,
                adminEmail
              });
            }
            this.db.prepare("UPDATE orders SET stock_restored = 1 WHERE order_number = ?").run(cleanOrderNum);
          }
          this.db.prepare("UPDATE orders SET status = ?, updated_at = ? WHERE order_number = ?").run(patch.status, nowIso, cleanOrderNum);
          if (patch.status !== prevStatus || patch.adminNote) {
            history.push({
              status: patch.status,
              note: patch.adminNote || `Status updated to ${patch.status}`,
              updatedBy: adminEmail || "admin",
              updatedAt: nowIso
            });
          }
        } else if (patch.adminNote !== void 0 && patch.adminNote.trim()) {
          history.push({
            status: prevStatus,
            note: patch.adminNote.trim(),
            updatedBy: adminEmail || "admin",
            updatedAt: nowIso
          });
        }
        if (patch.paymentStatus) {
          this.db.prepare("UPDATE orders SET payment_status = ?, updated_at = ? WHERE order_number = ?").run(patch.paymentStatus, nowIso, cleanOrderNum);
        }
        if (patch.adminNote !== void 0) {
          this.db.prepare("UPDATE orders SET admin_note = ?, updated_at = ? WHERE order_number = ?").run(patch.adminNote, nowIso, cleanOrderNum);
        }
        if (patch.trackingNumber !== void 0) {
          this.db.prepare("UPDATE orders SET tracking_number = ?, updated_at = ? WHERE order_number = ?").run(patch.trackingNumber, nowIso, cleanOrderNum);
        }
        if (patch.courierName !== void 0) {
          this.db.prepare("UPDATE orders SET courier_name = ?, updated_at = ? WHERE order_number = ?").run(patch.courierName, nowIso, cleanOrderNum);
        }
        if (patch.estimatedDelivery !== void 0) {
          this.db.prepare("UPDATE orders SET estimated_delivery = ?, updated_at = ? WHERE order_number = ?").run(patch.estimatedDelivery, nowIso, cleanOrderNum);
        }
        this.db.prepare("UPDATE orders SET status_history_json = ? WHERE order_number = ?").run(JSON.stringify(history), cleanOrderNum);
        return this.getOrderByNumber(cleanOrderNum);
      }
      async listCustomers() {
        const rows = this.db.prepare("SELECT * FROM customers ORDER BY last_order_at DESC").all();
        return rows.map((r) => ({
          id: String(r.id),
          email: String(r.email),
          fullName: String(r.full_name),
          phone: String(r.phone),
          whatsappPhone: r.whatsapp_phone ? String(r.whatsapp_phone) : String(r.phone),
          city: String(r.city),
          address: String(r.address),
          ordersCount: Number(r.orders_count || 0),
          totalSpent: Number(r.total_spent || 0),
          lastOrderAt: String(r.last_order_at)
        }));
      }
      async getCustomerOrders(email) {
        const rows = this.db.prepare("SELECT * FROM orders WHERE email = ? ORDER BY created_at DESC").all(email.trim().toLowerCase());
        return rows.map((r) => this.mapOrder(r));
      }
      async listCoupons() {
        const rows = this.db.prepare("SELECT * FROM coupons ORDER BY created_at DESC").all();
        return rows.map((r) => ({
          id: String(r.id),
          code: String(r.code),
          discountType: r.discount_type === "fixed" ? "fixed" : "percentage",
          discountValue: Number(r.discount_value),
          minOrderAmount: Number(r.min_order_amount || 0),
          maxDiscountAmount: typeof r.max_discount_amount === "number" ? r.max_discount_amount : void 0,
          usageLimit: typeof r.usage_limit === "number" ? r.usage_limit : void 0,
          usedCount: Number(r.used_count || 0),
          expiresAt: r.expires_at ? String(r.expires_at) : void 0,
          enabled: Boolean(r.enabled),
          createdAt: String(r.created_at)
        }));
      }
      async validateCoupon(code, subtotal) {
        const row = this.db.prepare("SELECT * FROM coupons WHERE code = ?").get(code.trim().toUpperCase());
        if (!row) {
          return { valid: false, discountAmount: 0, reason: "Coupon code not found." };
        }
        const coupon = {
          id: String(row.id),
          code: String(row.code),
          discountType: row.discount_type === "fixed" ? "fixed" : "percentage",
          discountValue: Number(row.discount_value),
          minOrderAmount: Number(row.min_order_amount || 0),
          maxDiscountAmount: typeof row.max_discount_amount === "number" ? row.max_discount_amount : void 0,
          usageLimit: typeof row.usage_limit === "number" ? row.usage_limit : void 0,
          usedCount: Number(row.used_count || 0),
          expiresAt: row.expires_at ? String(row.expires_at) : void 0,
          enabled: Boolean(row.enabled),
          createdAt: String(row.created_at)
        };
        const check = calculateCouponDiscount(coupon, subtotal);
        return {
          valid: check.valid,
          coupon,
          discountAmount: check.discountAmount,
          reason: check.reason
        };
      }
      async upsertCoupon(input) {
        const code = input.code.trim().toUpperCase();
        const id = input.id || crypto4.randomUUID();
        this.db.prepare(`
        INSERT INTO coupons (id, code, discount_type, discount_value, min_order_amount, max_discount_amount, usage_limit, expires_at, enabled, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(code) DO UPDATE SET
          discount_type = excluded.discount_type,
          discount_value = excluded.discount_value,
          min_order_amount = excluded.min_order_amount,
          max_discount_amount = excluded.max_discount_amount,
          usage_limit = excluded.usage_limit,
          expires_at = excluded.expires_at,
          enabled = excluded.enabled
      `).run(
          id,
          code,
          input.discountType,
          Math.max(1, Math.round(input.discountValue)),
          Math.max(0, Math.round(Number(input.minOrderAmount || 0))),
          input.maxDiscountAmount ? Math.round(input.maxDiscountAmount) : null,
          input.usageLimit ? Math.round(input.usageLimit) : null,
          input.expiresAt || null,
          input.enabled !== false ? 1 : 0,
          (/* @__PURE__ */ new Date()).toISOString()
        );
        const list = await this.listCoupons();
        return list.find((c) => c.code === code);
      }
      async deleteCoupon(id) {
        const info = this.db.prepare("DELETE FROM coupons WHERE id = ?").run(id);
        return Number(info.changes) > 0;
      }
      async listReviews(statusFilter = "ALL") {
        const sql = statusFilter === "APPROVED" ? "SELECT * FROM reviews WHERE status = 'APPROVED' ORDER BY created_at DESC" : "SELECT * FROM reviews ORDER BY created_at DESC";
        const rows = this.db.prepare(sql).all();
        return rows.map((r) => ({
          id: String(r.id),
          productId: String(r.product_id),
          productName: String(r.product_name),
          customerName: String(r.customer_name),
          city: String(r.city),
          rating: Number(r.rating),
          comment: String(r.comment),
          verifiedPurchase: Boolean(r.verified_purchase),
          status: String(r.status),
          adminReply: r.admin_reply ? String(r.admin_reply) : void 0,
          createdAt: String(r.created_at)
        }));
      }
      async listReviewsForProduct(productId) {
        const rows = this.db.prepare(
          "SELECT * FROM reviews WHERE product_id = ? AND status = 'APPROVED' ORDER BY created_at DESC"
        ).all(productId);
        return rows.map((r) => ({
          id: String(r.id),
          productId: String(r.product_id),
          productName: String(r.product_name),
          customerName: String(r.customer_name),
          city: String(r.city),
          rating: Number(r.rating),
          comment: String(r.comment),
          verifiedPurchase: Boolean(r.verified_purchase),
          status: String(r.status),
          adminReply: r.admin_reply ? String(r.admin_reply) : void 0,
          createdAt: String(r.created_at)
        }));
      }
      async createReview(input) {
        const prod = await this.getProductById(input.productId);
        if (!prod) throw new Error("Product not found.");
        let verifiedPurchase = false;
        if (input.customerEmail) {
          const orders = await this.getCustomerOrders(input.customerEmail);
          verifiedPurchase = orders.some(
            (o) => o.status !== "CANCELLED" && o.status !== "REFUNDED" && o.items.some((i) => i.productId === input.productId)
          );
        }
        const id = crypto4.randomUUID();
        const now = (/* @__PURE__ */ new Date()).toISOString();
        this.db.prepare(`
        INSERT INTO reviews (id, product_id, product_name, customer_name, city, rating, comment, verified_purchase, status, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'PENDING', ?)
      `).run(
          id,
          prod.id,
          prod.name,
          input.customerName.trim(),
          input.city.trim() || "Pakistan",
          Math.max(1, Math.min(5, Math.round(input.rating))),
          input.comment.trim(),
          verifiedPurchase ? 1 : 0,
          now
        );
        return {
          id,
          productId: prod.id,
          productName: prod.name,
          customerName: input.customerName.trim(),
          city: input.city.trim() || "Pakistan",
          rating: Math.max(1, Math.min(5, Math.round(input.rating))),
          comment: input.comment.trim(),
          verifiedPurchase,
          status: "PENDING",
          createdAt: now
        };
      }
      async updateReview(id, patch) {
        const row = this.db.prepare("SELECT * FROM reviews WHERE id = ?").get(id);
        if (!row) return null;
        if (patch.status) {
          this.db.prepare("UPDATE reviews SET status = ? WHERE id = ?").run(patch.status, id);
        }
        if (patch.adminReply !== void 0) {
          this.db.prepare("UPDATE reviews SET admin_reply = ? WHERE id = ?").run(patch.adminReply.trim(), id);
        }
        const all = await this.listReviews("ALL");
        return all.find((r) => r.id === id) || null;
      }
      async deleteReview(id) {
        const info = this.db.prepare("DELETE FROM reviews WHERE id = ?").run(id);
        return Number(info.changes) > 0;
      }
      async getSettings() {
        const row = this.db.prepare("SELECT value FROM settings WHERE key = ?").get("store_config");
        if (!row) return buildDefaultWebsiteSettings();
        try {
          const parsed = JSON.parse(row.value);
          return mergeWebsiteSettingsWithDefaults(parsed);
        } catch {
          return buildDefaultWebsiteSettings();
        }
      }
      async updateSettings(patch) {
        const current = await this.getSettings();
        const merged = {
          ...current,
          ...patch,
          homepageContent: {
            ...current.homepageContent,
            ...patch.homepageContent || {}
          }
        };
        this.db.prepare(`
        INSERT INTO settings (key, value) VALUES ('store_config', ?)
        ON CONFLICT(key) DO UPDATE SET value = excluded.value
      `).run(JSON.stringify(merged));
        return merged;
      }
      async listMediaAssets() {
        const rows = this.db.prepare("SELECT * FROM media_assets ORDER BY uploaded_at DESC").all();
        return rows.map((r) => ({
          publicId: String(r.public_id),
          url: String(r.url),
          width: Number(r.width || 0),
          height: Number(r.height || 0),
          format: r.format ? String(r.format) : void 0,
          productId: r.product_id ? String(r.product_id) : void 0,
          label: r.label ? String(r.label) : void 0,
          uploadedAt: String(r.uploaded_at)
        }));
      }
      async saveMediaAsset(input) {
        this.db.prepare(`
        INSERT INTO media_assets (public_id, url, width, height, format, product_id, label, uploaded_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(public_id) DO UPDATE SET
          url = excluded.url, width = excluded.width, height = excluded.height,
          format = excluded.format, product_id = excluded.product_id, label = excluded.label
      `).run(
          input.publicId,
          input.url,
          input.width || 0,
          input.height || 0,
          input.format || "webp",
          input.productId || null,
          input.label || null,
          input.uploadedAt
        );
        return input;
      }
      async deleteMediaAsset(publicId) {
        const info = this.db.prepare("DELETE FROM media_assets WHERE public_id = ?").run(publicId);
        return Number(info.changes) > 0;
      }
      async createCustomOrder(input) {
        const id = crypto4.randomUUID();
        const requestNumber = `CR-${Math.floor(1e3 + Math.random() * 9e3)}`;
        const now = (/* @__PURE__ */ new Date()).toISOString();
        this.db.prepare(`
        INSERT INTO custom_orders (
          id, request_number, customer_name, phone, email, product_idea,
          preferred_color, preferred_size, budget, instructions,
          reference_image_url, cloudinary_public_id, status, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'PENDING', ?)
      `).run(
          id,
          requestNumber,
          input.customerName.trim(),
          input.phone.trim(),
          input.email.trim().toLowerCase(),
          input.productIdea.trim(),
          input.preferredColor.trim(),
          input.preferredSize.trim(),
          input.budget.trim(),
          input.instructions.trim(),
          input.referenceImageUrl || null,
          input.cloudinaryPublicId || null,
          now
        );
        return (await this.listCustomOrders()).find((c) => c.id === id);
      }
      async listCustomOrders() {
        const rows = this.db.prepare("SELECT * FROM custom_orders ORDER BY created_at DESC").all();
        return rows.map((r) => ({
          id: String(r.id),
          requestNumber: String(r.request_number),
          customerName: String(r.customer_name),
          phone: String(r.phone),
          email: String(r.email),
          productIdea: String(r.product_idea),
          preferredColor: String(r.preferred_color || ""),
          preferredSize: String(r.preferred_size || ""),
          budget: String(r.budget || ""),
          instructions: String(r.instructions || ""),
          referenceImageUrl: r.reference_image_url ? String(r.reference_image_url) : void 0,
          cloudinaryPublicId: r.cloudinary_public_id ? String(r.cloudinary_public_id) : void 0,
          status: String(r.status),
          adminNotes: r.admin_notes ? String(r.admin_notes) : void 0,
          createdAt: String(r.created_at)
        }));
      }
      async updateCustomOrder(id, patch) {
        const existing = this.db.prepare("SELECT id FROM custom_orders WHERE id = ?").get(id);
        if (!existing) return null;
        if (patch.status) {
          this.db.prepare("UPDATE custom_orders SET status = ? WHERE id = ?").run(patch.status, id);
        }
        if (patch.adminNotes !== void 0) {
          this.db.prepare("UPDATE custom_orders SET admin_notes = ? WHERE id = ?").run(patch.adminNotes, id);
        }
        return (await this.listCustomOrders()).find((c) => c.id === id) || null;
      }
      async createInquiry(input) {
        const info = this.db.prepare(
          "INSERT INTO inquiries (name, email, topic, message, status, created_at) VALUES (?, ?, ?, ?, ?, ?)"
        ).run(
          input.name.trim(),
          input.email.trim().toLowerCase(),
          input.topic.trim() || "General Inquiry",
          input.message.trim(),
          "New",
          (/* @__PURE__ */ new Date()).toISOString()
        );
        const row = this.db.prepare("SELECT * FROM inquiries WHERE id = ?").get(Number(info.lastInsertRowid));
        return {
          id: Number(row.id),
          name: String(row.name),
          email: String(row.email),
          topic: String(row.topic),
          message: String(row.message),
          status: String(row.status),
          createdAt: String(row.created_at)
        };
      }
      async listInquiries() {
        const rows = this.db.prepare("SELECT * FROM inquiries ORDER BY id DESC").all();
        return rows.map((r) => ({
          id: Number(r.id),
          name: String(r.name),
          email: String(r.email),
          topic: String(r.topic),
          message: String(r.message),
          status: String(r.status),
          createdAt: String(r.created_at)
        }));
      }
      async updateInquiryStatus(id, status) {
        const numId = Number(id);
        if (!Number.isFinite(numId)) return null;
        const info = this.db.prepare("UPDATE inquiries SET status = ? WHERE id = ?").run(status, numId);
        if (Number(info.changes) === 0) return null;
        const all = await this.listInquiries();
        return all.find((i) => Number(i.id) === numId) || null;
      }
      async getOrCreateSessionSecret() {
        const generated = crypto4.randomBytes(32).toString("hex");
        this.db.prepare("INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)").run("__session_signing_key", JSON.stringify({ secret: generated }));
        const row = this.db.prepare("SELECT value FROM settings WHERE key = ?").get("__session_signing_key");
        try {
          const parsed = row?.value ? JSON.parse(row.value) : null;
          if (parsed?.secret && parsed.secret.length >= 32) {
            return parsed.secret;
          }
        } catch {
        }
        return generated;
      }
      async getAnalyticsOverview(fromDate, toDate) {
        const [products, orders, customers] = await Promise.all([
          this.listProducts(true),
          this.listOrders(),
          this.listCustomers()
        ]);
        return buildAnalyticsOverview({ products, orders, customers, fromDate, toDate });
      }
    };
  }
});

// server/createApp.ts
import crypto5 from "node:crypto";
import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import multer from "multer";

// server/auth.ts
import crypto from "node:crypto";
import bcrypt from "bcryptjs";
var ADMIN_COOKIE_NAME = "fk_admin_sid";
async function hashPassword(password) {
  return bcrypt.hash(password, 12);
}
async function verifyPassword(candidate, storedHash) {
  if (!candidate || !storedHash) return false;
  if (storedHash.startsWith("$2")) {
    return bcrypt.compare(candidate, storedHash);
  }
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, hashHex] = parts;
  if (!salt || !hashHex) return false;
  try {
    const expected = Buffer.from(hashHex, "hex");
    const actual = crypto.scryptSync(candidate, salt, 64);
    if (expected.length !== actual.length) return false;
    return crypto.timingSafeEqual(expected, actual);
  } catch {
    return false;
  }
}
function hashOpaqueToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}
function verifyConstantTimeString(candidate, target) {
  const digestA = crypto.createHash("sha256").update(candidate).digest();
  const digestB = crypto.createHash("sha256").update(target).digest();
  return crypto.timingSafeEqual(digestA, digestB);
}
function signSessionToken(secret, admin, rememberMe = false) {
  const ttlMs = rememberMe ? 7 * 24 * 60 * 60 * 1e3 : 12 * 60 * 60 * 1e3;
  const expiresAt = Date.now() + ttlMs;
  const sessionId = crypto.randomBytes(18).toString("hex");
  const payloadObj = {
    sid: sessionId,
    sub: admin.id,
    email: admin.email,
    role: admin.role,
    exp: expiresAt
  };
  const payload = Buffer.from(JSON.stringify(payloadObj), "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", secret).update(payload).digest("base64url");
  return {
    token: `${payload}.${sig}`,
    sessionId,
    expiresAt
  };
}
function verifySessionToken(token, secret) {
  if (!token || typeof token !== "string") return null;
  const dotIdx = token.indexOf(".");
  if (dotIdx <= 0) return null;
  const payload = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  if (!payload || !sig) return null;
  try {
    const expectedSig = crypto.createHmac("sha256", secret).update(payload).digest("base64url");
    const a = Buffer.from(sig, "utf8");
    const b = Buffer.from(expectedSig, "utf8");
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      return null;
    }
    const decoded = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    );
    if (typeof decoded.sid !== "string" || typeof decoded.sub !== "string" || typeof decoded.email !== "string" || decoded.role !== "ADMIN" || typeof decoded.exp !== "number") {
      return null;
    }
    if (Date.now() >= decoded.exp) {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}
function parseCookies(cookieHeader) {
  const result = {};
  if (!cookieHeader) return result;
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    try {
      result[key] = decodeURIComponent(val);
    } catch {
      result[key] = val;
    }
  }
  return result;
}
function extractSessionTokenFromRequest(req) {
  const cookies = parseCookies(req.headers.cookie);
  if (cookies[ADMIN_COOKIE_NAME]) {
    return cookies[ADMIN_COOKIE_NAME];
  }
  const authHeader = req.headers.authorization || "";
  const match = /^Bearer\s+(.+)$/i.exec(authHeader);
  return match ? match[1] : null;
}
function setAuthCookie(res, token, expiresAt) {
  const maxAgeSeconds = Math.max(60, Math.floor((expiresAt - Date.now()) / 1e3));
  const cookieParts = [
    `${ADMIN_COOKIE_NAME}=${encodeURIComponent(token)}`,
    "Path=/",
    `Max-Age=${maxAgeSeconds}`,
    "HttpOnly",
    "Secure",
    "SameSite=None",
    "Partitioned"
  ];
  res.setHeader("Set-Cookie", cookieParts.join("; "));
}
function clearAuthCookie(res) {
  const cookieParts = [
    `${ADMIN_COOKIE_NAME}=`,
    "Path=/",
    "Max-Age=0",
    "HttpOnly",
    "Secure",
    "SameSite=None",
    "Partitioned"
  ];
  res.setHeader("Set-Cookie", cookieParts.join("; "));
}

// server/cloudinary.ts
import { v2 as cloudinary } from "cloudinary";
function isCloudinaryConfigured() {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME?.trim() && process.env.CLOUDINARY_API_KEY?.trim() && process.env.CLOUDINARY_API_SECRET?.trim()
  );
}
function configureCloudinary() {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME?.trim(),
    api_key: process.env.CLOUDINARY_API_KEY?.trim(),
    api_secret: process.env.CLOUDINARY_API_SECRET?.trim(),
    secure: true
  });
}
function validateImageBufferMagicBytes(buffer) {
  if (!buffer || buffer.length < 12) return null;
  if (buffer[0] === 255 && buffer[1] === 216 && buffer[2] === 255) {
    return "jpeg";
  }
  if (buffer[0] === 137 && buffer[1] === 80 && buffer[2] === 78 && buffer[3] === 71) {
    return "png";
  }
  if (buffer[0] === 71 && buffer[1] === 73 && buffer[2] === 70 && buffer[3] === 56) {
    return "gif";
  }
  if (buffer.subarray(0, 4).toString("ascii") === "RIFF" && buffer.subarray(8, 12).toString("ascii") === "WEBP") {
    return "webp";
  }
  if (buffer.subarray(4, 8).toString("ascii") === "ftyp") {
    const brand = buffer.subarray(8, 12).toString("ascii");
    if (brand === "avif" || brand === "avis") return "avif";
  }
  return null;
}
function optimizeCloudinaryUrl(url) {
  if (!url || !url.includes("res.cloudinary.com") || !url.includes("/upload/")) {
    return url;
  }
  if (url.includes("/upload/f_auto")) return url;
  return url.replace("/upload/", "/upload/f_auto,q_auto,w_1200,c_limit/");
}
async function uploadImageBufferToCloudinary(buffer, folder = "fizah-knits") {
  if (!isCloudinaryConfigured()) {
    throw new Error(
      "Cloudinary credentials are not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in Secrets."
    );
  }
  configureCloudinary();
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
        transformation: [{ quality: "auto", fetch_format: "auto" }]
      },
      (error, result) => {
        if (error || !result) {
          reject(error || new Error("Cloudinary upload failed."));
          return;
        }
        resolve({
          publicId: result.public_id,
          url: result.secure_url,
          optimizedUrl: optimizeCloudinaryUrl(result.secure_url),
          width: result.width || 0,
          height: result.height || 0,
          format: result.format || "webp"
        });
      }
    );
    stream.end(buffer);
  });
}
async function deleteImageFromCloudinary(publicId) {
  if (!isCloudinaryConfigured() || !publicId) return;
  configureCloudinary();
  await cloudinary.uploader.destroy(publicId, { resource_type: "image" });
}
function createCloudinarySignedParams(folder = "fizah-knits") {
  if (!isCloudinaryConfigured()) {
    throw new Error("Cloudinary credentials are not configured.");
  }
  configureCloudinary();
  const timestamp = Math.round(Date.now() / 1e3);
  const signature = cloudinary.utils.api_sign_request(
    { timestamp, folder },
    process.env.CLOUDINARY_API_SECRET.trim()
  );
  return {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME.trim(),
    apiKey: process.env.CLOUDINARY_API_KEY.trim(),
    timestamp,
    folder,
    signature
  };
}

// server/createApp.ts
init_defaults();

// server/mailer.ts
import nodemailer from "nodemailer";
function formatPkrServer(amount) {
  return `PKR ${Math.max(0, Math.round(amount)).toLocaleString("en-PK")}`;
}
function isEmailNotificationConfigured() {
  return Boolean(
    process.env.SMTP_HOST?.trim() && process.env.SMTP_USER?.trim() && process.env.SMTP_PASS?.trim()
  );
}
async function sendOrderEmailNotifications(order, settings) {
  if (!isEmailNotificationConfigured()) {
    return { customerEmailSent: false, adminEmailSent: false };
  }
  const host = process.env.SMTP_HOST.trim();
  const port = Number(process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE === "true" || port === 465;
  const user = process.env.SMTP_USER.trim();
  const pass = process.env.SMTP_PASS.trim();
  const from = process.env.SMTP_FROM?.trim() || `FIZAH.KNITS <${user}>`;
  const adminTarget = process.env.ADMIN_NOTIFY_EMAIL?.trim() || settings.contactEmail || user;
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass }
  });
  const customerEmail = order.email || order.customer.email;
  const primaryPhone = order.primaryPhone || order.customer.primaryPhone || order.customer.phone;
  const whatsappPhone = order.whatsappPhone || order.customer.whatsappPhone || primaryPhone;
  const deliveryAddress = order.deliveryAddress || order.customer.deliveryAddress || order.customer.address;
  const itemLinesText = order.items.map(
    (it) => `- ${it.name} (${it.selectedColor} \xB7 ${it.selectedSize}) x ${it.quantity}: ${formatPkrServer(
      it.price * it.quantity
    )}`
  ).join("\n");
  let customerEmailSent = false;
  let adminEmailSent = false;
  try {
    await transporter.sendMail({
      from,
      to: customerEmail,
      subject: `FIZAH.KNITS Order Received \u2014 ${order.orderNumber}`,
      text: [
        `Assalam-o-Alaikum ${order.customer.fullName},`,
        "",
        "Thank you for choosing FIZAH.KNITS! Your order has been successfully received.",
        "Our studio team will contact you shortly to confirm your handmade order.",
        "",
        `Order ID: ${order.orderNumber}`,
        `Order Status: ${order.status}`,
        `Payment Method: ${order.paymentMethod}`,
        `Preferred Contact: ${order.contactPreference || "WhatsApp"}`,
        "",
        "Items Ordered:",
        itemLinesText,
        "",
        `Subtotal: ${formatPkrServer(order.subtotal)}`,
        order.discountAmount > 0 ? `Discount: -${formatPkrServer(order.discountAmount)}` : null,
        `Delivery Charges: ${order.deliveryFee === 0 ? "Free Shipping" : formatPkrServer(order.deliveryFee)}`,
        `Total Payable: ${formatPkrServer(order.total)}`,
        "",
        `Delivery Address: ${deliveryAddress}, ${order.customer.city}`,
        `Questions? WhatsApp ${settings.whatsappDisplayNumber} or reply to ${settings.contactEmail}.`
      ].filter((line) => line !== null).join("\n")
    });
    customerEmailSent = true;
  } catch (err) {
    console.error(
      "Customer order confirmation email failed:",
      err instanceof Error ? err.message : err
    );
  }
  try {
    await transporter.sendMail({
      from,
      to: adminTarget,
      subject: `[New Order ${order.orderNumber}] ${order.customer.fullName} \u2014 ${formatPkrServer(order.total)}`,
      text: [
        `New Order Received on FIZAH.KNITS`,
        "",
        `Order ID: ${order.orderNumber}`,
        `Customer: ${order.customer.fullName}`,
        `Email: ${customerEmail}`,
        `Primary Phone: ${primaryPhone}`,
        `WhatsApp: ${whatsappPhone}`,
        `Preferred Contact: ${order.contactPreference || "WhatsApp"}`,
        `City: ${order.customer.city}`,
        `Address: ${deliveryAddress}`,
        order.customer.notes ? `Instructions: ${order.customer.notes}` : null,
        "",
        `Payment Method: ${order.paymentMethod} (${order.paymentStatus})`,
        `Total Payable: ${formatPkrServer(order.total)}`,
        "",
        "Items:",
        itemLinesText
      ].filter((line) => line !== null).join("\n")
    });
    adminEmailSent = true;
  } catch (err) {
    console.error(
      "Admin order notification email failed:",
      err instanceof Error ? err.message : err
    );
  }
  return { customerEmailSent, adminEmailSent };
}

// server/createApp.ts
init_store2();

// server/stores/mongoStore.ts
init_products();
init_shopLogic();
init_defaults();
import crypto3 from "node:crypto";
import mongoose2 from "mongoose";

// server/models/index.ts
import mongoose, { Schema } from "mongoose";
var YarnColorSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    hex: { type: String, required: true, trim: true },
    accentHex: { type: String, trim: true }
  },
  { _id: false }
);
var ProductGalleryImageSchema = new Schema(
  {
    url: { type: String, required: true, trim: true },
    publicId: { type: String, trim: true },
    width: { type: Number },
    height: { type: Number },
    format: { type: String }
  },
  { _id: false }
);
var AdminSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    name: { type: String, required: true, trim: true, default: "Studio Admin" },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["ADMIN"], default: "ADMIN", required: true },
    mustChangePassword: { type: Boolean, default: false },
    failedLoginAttempts: { type: Number, default: 0 },
    lockedUntil: { type: Date, default: null },
    resetTokenHash: { type: String, default: null },
    resetTokenExpiresAt: { type: Date, default: null },
    lastLoginAt: { type: Date, default: null }
  },
  { timestamps: true }
);
var SessionSchema = new Schema(
  {
    sessionId: { type: String, required: true, unique: true, index: true },
    adminId: { type: String, required: true, index: true },
    expiresAt: { type: Date, required: true, index: true },
    rememberMe: { type: Boolean, default: false },
    revokedAt: { type: Date, default: null }
  },
  { timestamps: true }
);
var CategorySchema = new Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    slug: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true },
    subtitle: { type: String, default: "" },
    description: { type: String, default: "" },
    motif: { type: String, default: "daisy-tote" },
    accentHex: { type: String, default: "#C58F9D" },
    image: { type: String },
    cloudinaryPublicId: { type: String },
    visible: { type: Boolean, default: true, index: true },
    sortOrder: { type: Number, default: 0 }
  },
  { timestamps: true }
);
var CollectionSchema = new Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    slug: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    accentHex: { type: String, default: "#DCD2F0" },
    coverImage: { type: String },
    cloudinaryPublicId: { type: String },
    visible: { type: Boolean, default: true, index: true },
    sortOrder: { type: Number, default: 0 }
  },
  { timestamps: true }
);
var ProductSchema = new Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    slug: { type: String, required: true, index: true },
    sku: { type: String, trim: true, index: true },
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, index: true },
    categoryLabel: { type: String, required: true },
    collectionSlug: { type: String, required: true, index: true },
    collectionLabel: { type: String, required: true },
    price: { type: Number, required: true, min: 100 },
    discountPrice: { type: Number, min: 50 },
    shortDescription: { type: String, required: true },
    description: { type: String, required: true },
    colors: { type: [YarnColorSchema], default: [] },
    sizes: { type: [String], default: ["One Size"] },
    tags: { type: [String], default: [] },
    motif: { type: String, default: "daisy-tote" },
    primaryImage: { type: String },
    secondaryLifestyleImage: { type: String },
    galleryImages: { type: [ProductGalleryImageSchema], default: [] },
    preparationTime: { type: String, default: "3\u20135 business days" },
    yarnMaterial: { type: String, default: "100% Combed Milk Cotton" },
    careInstructions: { type: String, default: "Hand wash cold; dry flat." },
    isFeatured: { type: Boolean, default: false },
    isBestSeller: { type: Boolean, default: false, index: true },
    isNewArrival: { type: Boolean, default: false, index: true },
    published: { type: Boolean, default: true, index: true },
    stockQty: { type: Number, default: 12, min: 0 },
    lowStockThreshold: { type: Number, default: 3, min: 0 },
    dimensions: { type: String },
    inStock: { type: Boolean, default: true }
  },
  { timestamps: true }
);
ProductSchema.index({ name: "text", shortDescription: "text", tags: "text" });
var ProductImageSchema = new Schema(
  {
    publicId: { type: String, required: true, unique: true, index: true },
    url: { type: String, required: true },
    width: { type: Number, default: 0 },
    height: { type: Number, default: 0 },
    format: { type: String, default: "webp" },
    productId: { type: String, index: true },
    label: { type: String },
    uploadedAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);
var CustomerSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    fullName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    whatsappPhone: { type: String, trim: true },
    city: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    ordersCount: { type: Number, default: 0, min: 0 },
    totalSpent: { type: Number, default: 0, min: 0 },
    lastOrderAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);
var OrderItemEmbeddedSchema = new Schema(
  {
    key: { type: String, required: true },
    productId: { type: String, required: true },
    name: { type: String, required: true },
    productName: { type: String },
    price: { type: Number, required: true },
    unitPrice: { type: Number },
    lineTotal: { type: Number },
    selectedColor: { type: String, required: true },
    selectedColorHex: { type: String, required: true },
    selectedSize: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    motif: { type: String, required: true },
    primaryImage: { type: String },
    productImage: { type: String }
  },
  { _id: false }
);
var OrderStatusHistorySchema = new Schema(
  {
    status: { type: String, required: true },
    note: { type: String, default: "" },
    updatedBy: { type: String, default: "" },
    updatedAt: { type: String, required: true }
  },
  { _id: false }
);
var OrderSchema = new Schema(
  {
    orderNumber: { type: String, required: true, unique: true, index: true },
    customerId: { type: String, index: true },
    customerName: { type: String, trim: true },
    email: { type: String, lowercase: true, trim: true, index: true },
    primaryPhone: { type: String, trim: true, index: true },
    whatsappPhone: { type: String, trim: true },
    contactPreference: {
      type: String,
      enum: ["WhatsApp", "Phone Call", "Email"],
      default: "WhatsApp"
    },
    contactVerificationStatus: {
      type: String,
      enum: ["UNVERIFIED", "EMAIL_VERIFIED", "PHONE_VERIFIED"],
      default: "UNVERIFIED"
    },
    city: { type: String, trim: true },
    deliveryAddress: { type: String, trim: true },
    additionalInstructions: { type: String, default: "" },
    customer: {
      fullName: { type: String, required: true },
      phone: { type: String, required: true },
      primaryPhone: { type: String },
      whatsappPhone: { type: String },
      sameAsPrimaryForWhatsapp: { type: Boolean, default: true },
      contactPreference: { type: String, default: "WhatsApp" },
      email: { type: String, required: true, index: true },
      city: { type: String, required: true },
      address: { type: String, required: true },
      deliveryAddress: { type: String },
      notes: { type: String, default: "" },
      additionalInstructions: { type: String, default: "" }
    },
    items: { type: [OrderItemEmbeddedSchema], default: [] },
    subtotal: { type: Number, required: true, min: 0 },
    discountAmount: { type: Number, default: 0, min: 0 },
    couponCode: { type: String },
    deliveryFee: { type: Number, required: true, min: 0 },
    total: { type: Number, required: true, min: 0 },
    paymentMethod: {
      type: String,
      enum: ["Cash on Delivery", "Bank Transfer", "WhatsApp Order"],
      default: "Cash on Delivery"
    },
    paymentStatus: {
      type: String,
      enum: ["UNPAID", "PENDING_VERIFICATION", "PAID", "REFUNDED"],
      default: "UNPAID"
    },
    status: {
      type: String,
      enum: [
        "PENDING_CONFIRMATION",
        "PENDING",
        "CONFIRMED",
        "PROCESSING",
        "SHIPPED",
        "DELIVERED",
        "CANCELLED",
        "REFUNDED"
      ],
      default: "PENDING_CONFIRMATION",
      index: true
    },
    adminNote: { type: String, default: "" },
    statusHistory: { type: [OrderStatusHistorySchema], default: [] },
    idempotencyKey: { type: String, unique: true, sparse: true },
    trackingNumber: { type: String },
    courierName: { type: String },
    estimatedDelivery: { type: String },
    stockRestored: { type: Boolean, default: false }
  },
  { timestamps: true }
);
OrderSchema.index({ createdAt: -1 });
var OrderItemSchema = new Schema(
  {
    orderNumber: { type: String, required: true, index: true },
    productId: { type: String, required: true, index: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    selectedColor: { type: String, required: true },
    selectedSize: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 }
  },
  { timestamps: true }
);
var CouponSchema = new Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true, trim: true, index: true },
    discountType: { type: String, enum: ["percentage", "fixed"], required: true },
    discountValue: { type: Number, required: true, min: 1 },
    minOrderAmount: { type: Number, default: 0, min: 0 },
    maxDiscountAmount: { type: Number },
    usageLimit: { type: Number },
    usedCount: { type: Number, default: 0, min: 0 },
    expiresAt: { type: Date },
    enabled: { type: Boolean, default: true, index: true }
  },
  { timestamps: true }
);
var ReviewSchema = new Schema(
  {
    productId: { type: String, required: true, index: true },
    productName: { type: String, required: true },
    customerName: { type: String, required: true, trim: true },
    city: { type: String, default: "Pakistan", trim: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, trim: true },
    verifiedPurchase: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ["PENDING", "APPROVED", "HIDDEN"],
      default: "PENDING",
      index: true
    },
    adminReply: { type: String }
  },
  { timestamps: true }
);
var InventoryTransactionSchema = new Schema(
  {
    productId: { type: String, required: true, index: true },
    productName: { type: String, required: true },
    change: { type: Number, required: true },
    previousQty: { type: Number, required: true },
    newQty: { type: Number, required: true },
    reason: { type: String, required: true },
    orderNumber: { type: String },
    adminEmail: { type: String }
  },
  { timestamps: true }
);
var WebsiteSettingSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: "store_config" },
    data: { type: Schema.Types.Mixed, required: true }
  },
  { timestamps: true }
);
var CustomOrderSchema = new Schema(
  {
    requestNumber: { type: String, required: true, unique: true, index: true },
    customerName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    productIdea: { type: String, required: true, trim: true },
    preferredColor: { type: String, default: "" },
    preferredSize: { type: String, default: "" },
    budget: { type: String, default: "" },
    instructions: { type: String, default: "" },
    referenceImageUrl: { type: String },
    cloudinaryPublicId: { type: String },
    status: {
      type: String,
      enum: ["PENDING", "QUOTED", "ACCEPTED", "IN_CRAFTING", "COMPLETED", "REJECTED"],
      default: "PENDING",
      index: true
    },
    adminNotes: { type: String }
  },
  { timestamps: true }
);
var AdminActivityLogSchema = new Schema(
  {
    adminId: { type: String, required: true, index: true },
    adminEmail: { type: String, required: true },
    action: { type: String, required: true, index: true },
    recordId: { type: String },
    metadata: { type: String },
    ipAddress: { type: String }
  },
  { timestamps: true }
);
var InquirySchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    topic: { type: String, default: "General Inquiry" },
    message: { type: String, required: true, trim: true },
    status: { type: String, enum: ["New", "Replied", "Archived"], default: "New" }
  },
  { timestamps: true }
);
var AdminModel = mongoose.models.Admin || mongoose.model("Admin", AdminSchema);
var SessionModel = mongoose.models.Session || mongoose.model("Session", SessionSchema);
var CategoryModel = mongoose.models.Category || mongoose.model("Category", CategorySchema);
var CollectionModel = mongoose.models.Collection || mongoose.model("Collection", CollectionSchema);
var ProductModel = mongoose.models.Product || mongoose.model("Product", ProductSchema);
var ProductImageModel = mongoose.models.ProductImage || mongoose.model("ProductImage", ProductImageSchema);
var CustomerModel = mongoose.models.Customer || mongoose.model("Customer", CustomerSchema);
var OrderModel = mongoose.models.Order || mongoose.model("Order", OrderSchema);
var OrderItemModel = mongoose.models.OrderItem || mongoose.model("OrderItem", OrderItemSchema);
var CouponModel = mongoose.models.Coupon || mongoose.model("Coupon", CouponSchema);
var ReviewModel = mongoose.models.Review || mongoose.model("Review", ReviewSchema);
var InventoryTransactionModel = mongoose.models.InventoryTransaction || mongoose.model("InventoryTransaction", InventoryTransactionSchema);
var WebsiteSettingModel = mongoose.models.WebsiteSetting || mongoose.model("WebsiteSetting", WebsiteSettingSchema);
var CustomOrderModel = mongoose.models.CustomOrder || mongoose.model("CustomOrder", CustomOrderSchema);
var AdminActivityLogModel = mongoose.models.AdminActivityLog || mongoose.model("AdminActivityLog", AdminActivityLogSchema);
var InquiryModel = mongoose.models.Inquiry || mongoose.model("Inquiry", InquirySchema);

// server/stores/mongoStore.ts
init_store2();
function slugify(input) {
  return input.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "crochet-item";
}
function mapAdminDoc(doc) {
  return {
    id: String(doc._id),
    email: String(doc.email),
    name: String(doc.name || "Studio Admin"),
    role: "ADMIN",
    passwordHash: String(doc.passwordHash),
    mustChangePassword: Boolean(doc.mustChangePassword),
    failedLoginAttempts: Number(doc.failedLoginAttempts || 0),
    lockedUntil: doc.lockedUntil ? new Date(String(doc.lockedUntil)).toISOString() : null,
    resetTokenHash: doc.resetTokenHash ? String(doc.resetTokenHash) : null,
    resetTokenExpiresAt: doc.resetTokenExpiresAt ? new Date(String(doc.resetTokenExpiresAt)).toISOString() : null,
    lastLoginAt: doc.lastLoginAt ? new Date(String(doc.lastLoginAt)).toISOString() : void 0
  };
}
function mapProductDoc(doc) {
  return {
    id: String(doc.id),
    slug: String(doc.slug),
    sku: doc.sku ? String(doc.sku) : void 0,
    name: String(doc.name),
    category: String(doc.category),
    categoryLabel: String(doc.categoryLabel),
    collection: String(doc.collectionSlug),
    collectionLabel: String(doc.collectionLabel),
    price: Number(doc.price),
    discountPrice: typeof doc.discountPrice === "number" ? doc.discountPrice : void 0,
    shortDescription: String(doc.shortDescription),
    description: String(doc.description),
    colors: Array.isArray(doc.colors) ? doc.colors : [{ name: "Warm Cream", hex: "#FFF9F3" }],
    sizes: Array.isArray(doc.sizes) ? doc.sizes : ["One Size"],
    tags: Array.isArray(doc.tags) ? doc.tags : [],
    motif: String(doc.motif),
    primaryImage: doc.primaryImage ? String(doc.primaryImage) : void 0,
    secondaryLifestyleImage: doc.secondaryLifestyleImage ? String(doc.secondaryLifestyleImage) : void 0,
    galleryImages: Array.isArray(doc.galleryImages) ? doc.galleryImages : [],
    preparationTime: String(doc.preparationTime || "3\u20135 business days"),
    yarnMaterial: String(doc.yarnMaterial || "100% Combed Milk Cotton"),
    careInstructions: String(doc.careInstructions || "Hand wash cold; dry flat."),
    isFeatured: Boolean(doc.isFeatured),
    isBestSeller: Boolean(doc.isBestSeller),
    isNewArrival: Boolean(doc.isNewArrival),
    published: doc.published !== false,
    stockQty: typeof doc.stockQty === "number" ? doc.stockQty : 12,
    lowStockThreshold: typeof doc.lowStockThreshold === "number" ? doc.lowStockThreshold : 3,
    dimensions: doc.dimensions ? String(doc.dimensions) : void 0,
    inStock: Boolean(doc.inStock) && (typeof doc.stockQty !== "number" || doc.stockQty > 0),
    createdAt: doc.createdAt ? new Date(String(doc.createdAt)).toISOString() : void 0
  };
}
function mapOrderDoc(doc) {
  const c = doc.customer || {};
  const primaryPhone = String(doc.primaryPhone || c.primaryPhone || c.phone || "");
  const whatsappPhone = String(doc.whatsappPhone || c.whatsappPhone || primaryPhone);
  const contactPreference = String(
    doc.contactPreference || c.contactPreference || "WhatsApp"
  );
  const deliveryAddress = String(doc.deliveryAddress || c.deliveryAddress || c.address || "");
  const additionalInstructions = String(
    doc.additionalInstructions ?? c.additionalInstructions ?? c.notes ?? ""
  );
  const fullName = String(doc.customerName || c.fullName || "");
  const email = String(doc.email || c.email || "");
  const city = String(doc.city || c.city || "");
  const status = String(doc.status || "PENDING_CONFIRMATION");
  const paymentMethod = doc.paymentMethod === "Bank Transfer" ? "Bank Transfer" : doc.paymentMethod === "WhatsApp Order" ? "WhatsApp Order" : "Cash on Delivery";
  const paymentStatus = String(
    doc.paymentStatus || (paymentMethod === "Bank Transfer" ? "PENDING_VERIFICATION" : "UNPAID")
  );
  const rawItems = Array.isArray(doc.items) ? doc.items : [];
  const items = rawItems.map((it) => {
    const unitPrice = Number(it.unitPrice ?? it.price ?? 0);
    const qty = Number(it.quantity ?? 1);
    return {
      key: String(it.key || ""),
      productId: String(it.productId || ""),
      name: String(it.productName || it.name || ""),
      price: unitPrice,
      unitPrice,
      lineTotal: Number(it.lineTotal ?? unitPrice * qty),
      selectedColor: String(it.selectedColor || ""),
      selectedColorHex: String(it.selectedColorHex || "#FFF9F3"),
      selectedSize: String(it.selectedSize || "One Size"),
      quantity: qty,
      motif: String(it.motif || "daisy-tote"),
      primaryImage: it.primaryImage ? String(it.primaryImage) : it.productImage ? String(it.productImage) : void 0
    };
  });
  const statusHistory = Array.isArray(doc.statusHistory) ? doc.statusHistory.map((h) => ({
    status: String(h.status || status),
    note: h.note ? String(h.note) : void 0,
    updatedBy: h.updatedBy ? String(h.updatedBy) : void 0,
    updatedAt: String(h.updatedAt || (/* @__PURE__ */ new Date()).toISOString())
  })) : [];
  return {
    orderNumber: String(doc.orderNumber),
    orderId: String(doc.orderNumber),
    customer: {
      fullName,
      phone: primaryPhone,
      primaryPhone,
      whatsappPhone,
      sameAsPrimaryForWhatsapp: typeof c.sameAsPrimaryForWhatsapp === "boolean" ? c.sameAsPrimaryForWhatsapp : whatsappPhone === primaryPhone,
      contactPreference,
      email,
      city,
      address: deliveryAddress,
      deliveryAddress,
      notes: additionalInstructions,
      additionalInstructions
    },
    customerName: fullName,
    email,
    primaryPhone,
    whatsappPhone,
    contactPreference,
    contactVerificationStatus: String(
      doc.contactVerificationStatus || "UNVERIFIED"
    ),
    city,
    deliveryAddress,
    additionalInstructions,
    items,
    subtotal: Number(doc.subtotal || 0),
    discountAmount: Number(doc.discountAmount || 0),
    couponCode: doc.couponCode ? String(doc.couponCode) : void 0,
    deliveryFee: Number(doc.deliveryFee || 0),
    deliveryCharges: Number(doc.deliveryFee || 0),
    total: Number(doc.total || 0),
    totalAmount: Number(doc.total || 0),
    paymentMethod,
    paymentStatus,
    status,
    orderStatus: status,
    adminNote: doc.adminNote ? String(doc.adminNote) : "",
    statusHistory,
    trackingNumber: doc.trackingNumber ? String(doc.trackingNumber) : void 0,
    courierName: doc.courierName ? String(doc.courierName) : void 0,
    estimatedDelivery: doc.estimatedDelivery ? String(doc.estimatedDelivery) : void 0,
    createdAt: doc.createdAt ? new Date(String(doc.createdAt)).toISOString() : (/* @__PURE__ */ new Date()).toISOString(),
    updatedAt: doc.updatedAt ? new Date(String(doc.updatedAt)).toISOString() : void 0
  };
}
var MongoStore = class _MongoStore {
  constructor() {
    this.engine = "mongodb";
  }
  static async connectAndInit(mongoUri) {
    await mongoose2.connect(mongoUri, {
      serverSelectionTimeoutMS: 1e4
    });
    const store = new _MongoStore();
    await store.seedDefaultsIfEmpty();
    return store;
  }
  async seedDefaultsIfEmpty() {
    const catCount = await CategoryModel.countDocuments();
    if (catCount === 0) {
      await CategoryModel.insertMany(buildDefaultCategories());
    }
    const colCount = await CollectionModel.countDocuments();
    if (colCount === 0) {
      await CollectionModel.insertMany(buildDefaultCollections());
    }
    const prodCount = await ProductModel.countDocuments();
    if (prodCount === 0) {
      await ProductModel.insertMany(
        PRODUCTS.map((p, idx) => ({
          id: p.id,
          slug: p.slug,
          sku: `FK-${String(1001 + idx)}`,
          name: p.name,
          category: p.category,
          categoryLabel: p.categoryLabel,
          collectionSlug: p.collection,
          collectionLabel: p.collectionLabel,
          price: p.price,
          shortDescription: p.shortDescription,
          description: p.description,
          colors: p.colors,
          sizes: p.sizes || ["One Size"],
          tags: [p.categoryLabel, p.collectionLabel],
          motif: p.motif,
          primaryImage: p.primaryImage,
          secondaryLifestyleImage: p.secondaryLifestyleImage,
          galleryImages: p.primaryImage ? [{ url: p.primaryImage }] : [],
          preparationTime: p.preparationTime,
          yarnMaterial: p.yarnMaterial,
          careInstructions: p.careInstructions,
          isFeatured: Boolean(p.isBestSeller),
          isBestSeller: Boolean(p.isBestSeller),
          isNewArrival: Boolean(p.isNewArrival),
          published: true,
          stockQty: 12,
          lowStockThreshold: 3,
          dimensions: p.dimensions,
          inStock: true
        }))
      );
    }
    const settingDoc = await WebsiteSettingModel.findOne({ key: "store_config" }).lean();
    if (!settingDoc) {
      await WebsiteSettingModel.create({
        key: "store_config",
        data: buildDefaultWebsiteSettings()
      });
    }
  }
  async countAdmins() {
    return AdminModel.countDocuments();
  }
  async getAdminByEmail(email) {
    const doc = await AdminModel.findOne({ email: email.trim().toLowerCase() }).lean();
    return doc ? mapAdminDoc(doc) : null;
  }
  async getAdminById(id) {
    if (!mongoose2.isValidObjectId(id)) return null;
    const doc = await AdminModel.findById(id).lean();
    return doc ? mapAdminDoc(doc) : null;
  }
  async createInitialAdmin(input) {
    const created = await AdminModel.create({
      email: input.email.trim().toLowerCase(),
      name: input.name.trim() || "FIZAH.KNITS Admin",
      passwordHash: input.passwordHash,
      role: "ADMIN",
      mustChangePassword: input.mustChangePassword
    });
    return mapAdminDoc(created.toObject());
  }
  async updateAdminLoginState(id, patch) {
    const update = {};
    if (patch.failedLoginAttempts !== void 0) {
      update.failedLoginAttempts = patch.failedLoginAttempts;
    }
    if (patch.lockedUntil !== void 0) {
      update.lockedUntil = patch.lockedUntil ? new Date(patch.lockedUntil) : null;
    }
    if (patch.lastLoginAt !== void 0) {
      update.lastLoginAt = patch.lastLoginAt ? new Date(patch.lastLoginAt) : null;
    }
    await AdminModel.updateOne({ _id: id }, { $set: update });
  }
  async updateAdminPassword(id, passwordHash, mustChangePassword) {
    await AdminModel.updateOne(
      { _id: id },
      {
        $set: {
          passwordHash,
          mustChangePassword,
          failedLoginAttempts: 0,
          lockedUntil: null
        }
      }
    );
  }
  async setAdminResetToken(email, tokenHash, expiresAt) {
    const res = await AdminModel.updateOne(
      { email: email.trim().toLowerCase() },
      { $set: { resetTokenHash: tokenHash, resetTokenExpiresAt: new Date(expiresAt) } }
    );
    return res.matchedCount > 0;
  }
  async consumeAdminResetToken(email, tokenHash, newPasswordHash) {
    const res = await AdminModel.updateOne(
      {
        email: email.trim().toLowerCase(),
        resetTokenHash: tokenHash,
        resetTokenExpiresAt: { $gt: /* @__PURE__ */ new Date() }
      },
      {
        $set: {
          passwordHash: newPasswordHash,
          mustChangePassword: false,
          resetTokenHash: null,
          resetTokenExpiresAt: null,
          failedLoginAttempts: 0,
          lockedUntil: null
        }
      }
    );
    return res.modifiedCount > 0;
  }
  async createSession(input) {
    await SessionModel.create({
      sessionId: input.sessionId,
      adminId: input.adminId,
      expiresAt: new Date(input.expiresAt),
      rememberMe: input.rememberMe,
      revokedAt: null
    });
  }
  async isSessionActive(sessionId) {
    const doc = await SessionModel.findOne({
      sessionId,
      revokedAt: null,
      expiresAt: { $gt: /* @__PURE__ */ new Date() }
    }).lean();
    return Boolean(doc);
  }
  async revokeSession(sessionId) {
    await SessionModel.updateOne(
      { sessionId },
      { $set: { revokedAt: /* @__PURE__ */ new Date() } }
    );
  }
  async revokeAllSessionsForAdmin(adminId) {
    await SessionModel.updateMany(
      { adminId, revokedAt: null },
      { $set: { revokedAt: /* @__PURE__ */ new Date() } }
    );
  }
  async logActivity(input) {
    await AdminActivityLogModel.create({
      adminId: input.adminId,
      adminEmail: input.adminEmail,
      action: input.action,
      recordId: input.recordId,
      metadata: input.metadata,
      ipAddress: input.ipAddress
    });
  }
  async listActivityLogs(limit = 60) {
    const docs = await AdminActivityLogModel.find().sort({ createdAt: -1 }).limit(limit).lean();
    return docs.map((d) => ({
      id: String(d._id),
      adminId: String(d.adminId),
      adminEmail: String(d.adminEmail),
      action: String(d.action),
      recordId: d.recordId ? String(d.recordId) : void 0,
      metadata: d.metadata ? String(d.metadata) : void 0,
      ipAddress: d.ipAddress ? String(d.ipAddress) : void 0,
      createdAt: new Date(String(d.createdAt)).toISOString()
    }));
  }
  async listCategories(includeHidden = false) {
    const query = includeHidden ? {} : { visible: true };
    const docs = await CategoryModel.find(query).sort({ sortOrder: 1, name: 1 }).lean();
    return docs.map((d) => ({
      id: String(d.id),
      slug: String(d.slug),
      name: String(d.name),
      subtitle: String(d.subtitle || ""),
      description: String(d.description || ""),
      motif: String(d.motif || "daisy-tote"),
      accentHex: String(d.accentHex || "#C58F9D"),
      image: d.image ? String(d.image) : void 0,
      cloudinaryPublicId: d.cloudinaryPublicId ? String(d.cloudinaryPublicId) : void 0,
      visible: d.visible !== false,
      sortOrder: Number(d.sortOrder || 0)
    }));
  }
  async upsertCategory(input) {
    const id = (input.id || slugify(input.name)).trim();
    const doc = await CategoryModel.findOneAndUpdate(
      { id },
      {
        $set: {
          id,
          slug: id,
          name: input.name.trim(),
          subtitle: (input.subtitle || input.description || "").trim(),
          description: (input.description || input.subtitle || "").trim(),
          motif: input.motif || "daisy-tote",
          accentHex: input.accentHex || "#C58F9D",
          image: input.image || void 0,
          cloudinaryPublicId: input.cloudinaryPublicId || void 0,
          visible: input.visible !== false,
          sortOrder: Number(input.sortOrder ?? 0)
        }
      },
      { new: true, upsert: true }
    ).lean();
    const d = doc;
    return {
      id: String(d.id),
      slug: String(d.slug),
      name: String(d.name),
      subtitle: String(d.subtitle || ""),
      description: String(d.description || ""),
      motif: String(d.motif),
      accentHex: String(d.accentHex),
      image: d.image ? String(d.image) : void 0,
      cloudinaryPublicId: d.cloudinaryPublicId ? String(d.cloudinaryPublicId) : void 0,
      visible: d.visible !== false,
      sortOrder: Number(d.sortOrder || 0)
    };
  }
  async deleteCategory(id) {
    const res = await CategoryModel.deleteOne({ id });
    return res.deletedCount > 0;
  }
  async listCollections(includeHidden = false) {
    const query = includeHidden ? {} : { visible: true };
    const docs = await CollectionModel.find(query).sort({ sortOrder: 1, name: 1 }).lean();
    return docs.map((d) => ({
      id: String(d.id),
      slug: String(d.slug),
      name: String(d.name),
      description: String(d.description || ""),
      accentHex: String(d.accentHex || "#DCD2F0"),
      coverImage: d.coverImage ? String(d.coverImage) : void 0,
      cloudinaryPublicId: d.cloudinaryPublicId ? String(d.cloudinaryPublicId) : void 0,
      visible: d.visible !== false,
      sortOrder: Number(d.sortOrder || 0)
    }));
  }
  async upsertCollection(input) {
    const id = (input.id || slugify(input.name)).trim();
    const doc = await CollectionModel.findOneAndUpdate(
      { id },
      {
        $set: {
          id,
          slug: id,
          name: input.name.trim(),
          description: (input.description || "").trim(),
          accentHex: input.accentHex || "#DCD2F0",
          coverImage: input.coverImage || void 0,
          cloudinaryPublicId: input.cloudinaryPublicId || void 0,
          visible: input.visible !== false,
          sortOrder: Number(input.sortOrder ?? 0)
        }
      },
      { new: true, upsert: true }
    ).lean();
    const d = doc;
    return {
      id: String(d.id),
      slug: String(d.slug),
      name: String(d.name),
      description: String(d.description || ""),
      accentHex: String(d.accentHex),
      coverImage: d.coverImage ? String(d.coverImage) : void 0,
      cloudinaryPublicId: d.cloudinaryPublicId ? String(d.cloudinaryPublicId) : void 0,
      visible: d.visible !== false,
      sortOrder: Number(d.sortOrder || 0)
    };
  }
  async deleteCollection(id) {
    const res = await CollectionModel.deleteOne({ id });
    return res.deletedCount > 0;
  }
  async listProducts(includeDrafts = false) {
    const query = includeDrafts ? {} : { published: { $ne: false } };
    const docs = await ProductModel.find(query).sort({ isBestSeller: -1, createdAt: -1 }).lean();
    return docs.map((d) => mapProductDoc(d));
  }
  async getProductById(id) {
    const doc = await ProductModel.findOne({ id }).lean();
    return doc ? mapProductDoc(doc) : null;
  }
  async createProduct(input) {
    const baseSlug = slugify(input.name);
    const id = input.id?.trim() || `${baseSlug}-${Date.now().toString(36)}`;
    const stockQty = Math.max(0, Math.round(Number(input.stockQty ?? 12)));
    const created = await ProductModel.create({
      id,
      slug: baseSlug,
      sku: input.sku?.trim() || `FK-${Date.now().toString().slice(-4)}`,
      name: input.name.trim(),
      category: input.category || "accessories",
      categoryLabel: input.categoryLabel || "Crochet Accessories",
      collectionSlug: input.collection || "crochet-accessories",
      collectionLabel: input.collectionLabel || "Crochet Accessories",
      price: Math.max(100, Math.round(input.price)),
      discountPrice: typeof input.discountPrice === "number" && input.discountPrice > 0 ? Math.round(input.discountPrice) : void 0,
      shortDescription: input.shortDescription.trim(),
      description: (input.description || input.shortDescription).trim(),
      colors: input.colors?.length ? input.colors : [{ name: "Dusty Rose", hex: "#C58F9D" }],
      sizes: input.sizes?.length ? input.sizes : ["One Size"],
      tags: input.tags || [],
      motif: input.motif || "hair-bow",
      primaryImage: input.primaryImage || input.galleryImages?.[0]?.url,
      secondaryLifestyleImage: input.secondaryLifestyleImage,
      galleryImages: input.galleryImages?.length ? input.galleryImages : input.primaryImage ? [{ url: input.primaryImage }] : [],
      preparationTime: input.preparationTime || "3\u20135 business days",
      yarnMaterial: input.yarnMaterial || "100% Combed Milk Cotton",
      careInstructions: input.careInstructions || "Hand wash cold; dry flat.",
      isFeatured: Boolean(input.isFeatured),
      isBestSeller: Boolean(input.isBestSeller),
      isNewArrival: input.isNewArrival !== false,
      published: input.published !== false,
      stockQty,
      lowStockThreshold: Math.max(0, Math.round(Number(input.lowStockThreshold ?? 3))),
      dimensions: input.dimensions,
      inStock: stockQty > 0 && input.inStock !== false
    });
    return mapProductDoc(created.toObject());
  }
  async updateProduct(id, patch) {
    const update = {};
    if (patch.name !== void 0) update.name = patch.name.trim();
    if (patch.sku !== void 0) update.sku = patch.sku.trim();
    if (patch.category !== void 0) update.category = patch.category;
    if (patch.categoryLabel !== void 0) update.categoryLabel = patch.categoryLabel;
    if (patch.collection !== void 0) update.collectionSlug = patch.collection;
    if (patch.collectionLabel !== void 0) update.collectionLabel = patch.collectionLabel;
    if (patch.price !== void 0) update.price = Math.max(100, Math.round(patch.price));
    if (patch.discountPrice !== void 0) {
      update.discountPrice = patch.discountPrice && patch.discountPrice > 0 ? Math.round(patch.discountPrice) : null;
    }
    if (patch.shortDescription !== void 0) {
      update.shortDescription = patch.shortDescription.trim();
    }
    if (patch.description !== void 0) update.description = patch.description.trim();
    if (patch.colors !== void 0) update.colors = patch.colors;
    if (patch.sizes !== void 0) update.sizes = patch.sizes;
    if (patch.tags !== void 0) update.tags = patch.tags;
    if (patch.primaryImage !== void 0) update.primaryImage = patch.primaryImage;
    if (patch.galleryImages !== void 0) update.galleryImages = patch.galleryImages;
    if (patch.preparationTime !== void 0) update.preparationTime = patch.preparationTime;
    if (patch.yarnMaterial !== void 0) update.yarnMaterial = patch.yarnMaterial;
    if (patch.careInstructions !== void 0) update.careInstructions = patch.careInstructions;
    if (patch.isFeatured !== void 0) update.isFeatured = patch.isFeatured;
    if (patch.isBestSeller !== void 0) update.isBestSeller = patch.isBestSeller;
    if (patch.isNewArrival !== void 0) update.isNewArrival = patch.isNewArrival;
    if (patch.published !== void 0) update.published = patch.published;
    if (patch.lowStockThreshold !== void 0) {
      update.lowStockThreshold = Math.max(0, Math.round(patch.lowStockThreshold));
    }
    if (patch.stockQty !== void 0) {
      const qty = Math.max(0, Math.round(patch.stockQty));
      update.stockQty = qty;
      update.inStock = qty > 0;
    } else if (patch.inStock !== void 0) {
      update.inStock = patch.inStock;
    }
    const doc = await ProductModel.findOneAndUpdate(
      { id },
      { $set: update },
      { new: true }
    ).lean();
    return doc ? mapProductDoc(doc) : null;
  }
  async deleteProduct(id) {
    const res = await ProductModel.deleteOne({ id });
    return res.deletedCount > 0;
  }
  async bulkDeleteProducts(ids) {
    if (!ids.length) return 0;
    const res = await ProductModel.deleteMany({ id: { $in: ids } });
    return res.deletedCount || 0;
  }
  async adjustInventory(input) {
    const prod = await ProductModel.findOne({ id: input.productId });
    if (!prod) return null;
    const prevQty = Number(prod.stockQty ?? 0);
    const nextQty = Math.max(0, prevQty + Math.round(input.delta));
    prod.stockQty = nextQty;
    prod.inStock = nextQty > 0;
    await prod.save();
    await InventoryTransactionModel.create({
      productId: prod.id,
      productName: prod.name,
      change: nextQty - prevQty,
      previousQty: prevQty,
      newQty: nextQty,
      reason: input.reason,
      orderNumber: input.orderNumber,
      adminEmail: input.adminEmail
    });
    return mapProductDoc(prod.toObject());
  }
  async listInventoryTransactions(limit = 80) {
    const docs = await InventoryTransactionModel.find().sort({ createdAt: -1 }).limit(limit).lean();
    return docs.map((d) => ({
      id: String(d._id),
      productId: String(d.productId),
      productName: String(d.productName),
      change: Number(d.change),
      previousQty: Number(d.previousQty),
      newQty: Number(d.newQty),
      reason: String(d.reason),
      orderNumber: d.orderNumber ? String(d.orderNumber) : void 0,
      adminEmail: d.adminEmail ? String(d.adminEmail) : void 0,
      createdAt: new Date(String(d.createdAt)).toISOString()
    }));
  }
  async createOrder(input) {
    const cleanIdempotencyKey = input.idempotencyKey?.trim() || void 0;
    if (cleanIdempotencyKey) {
      const existingOrder = await OrderModel.findOne({
        idempotencyKey: cleanIdempotencyKey
      }).lean();
      if (existingOrder) {
        return mapOrderDoc(existingOrder);
      }
    }
    const settings = await this.getSettings();
    if (!settings.storeAvailable) {
      throw new Error("Our boutique is temporarily paused for new orders. Please check back shortly.");
    }
    if (!input.items.length) {
      throw new Error("At least one product is required to place an order.");
    }
    const normalizedCustomer = normalizeCheckoutDetails(input.customer);
    const primaryPhone = normalizedCustomer.primaryPhone || normalizedCustomer.phone;
    const whatsappPhone = normalizedCustomer.whatsappPhone || primaryPhone;
    const deliveryAddress = normalizedCustomer.deliveryAddress || normalizedCustomer.address;
    const additionalInstructions = normalizedCustomer.additionalInstructions || normalizedCustomer.notes || "";
    const contactPreference = normalizedCustomer.contactPreference || "WhatsApp";
    const session = await mongoose2.startSession();
    let createdOrderDoc = null;
    const executeOrder = async (useSession) => {
      const resolvedItems = [];
      const decremented = [];
      let subtotal = 0;
      try {
        for (const reqItem of input.items) {
          const qty = Math.max(1, Math.min(50, Math.floor(Number(reqItem.quantity) || 0)));
          const productId = String(reqItem.productId || "").trim();
          const currentProd = await ProductModel.findOne({ id: productId }).session(useSession).lean();
          if (!currentProd || currentProd.published === false) {
            throw new Error(`Product unavailable: ${productId}`);
          }
          const prevProdDoc = await ProductModel.findOneAndUpdate(
            {
              id: productId,
              published: { $ne: false },
              inStock: true,
              stockQty: { $gte: qty }
            },
            { $inc: { stockQty: -qty } },
            { new: false, ...useSession ? { session: useSession } : {} }
          );
          if (!prevProdDoc) {
            const latestStock = Number(currentProd.stockQty ?? 0);
            throw new Error(
              `Insufficient stock for "${String(currentProd.name)}". Only ${latestStock} remaining.`
            );
          }
          decremented.push({ productId, qty });
          const currentStock = Number(prevProdDoc.stockQty ?? 0);
          const nextQty = Math.max(0, currentStock - qty);
          if (nextQty <= 0) {
            await ProductModel.updateOne(
              { id: productId, stockQty: { $lte: 0 } },
              { $set: { inStock: false, stockQty: 0 } },
              useSession ? { session: useSession } : void 0
            );
          }
          const unitPrice = typeof prevProdDoc.discountPrice === "number" && prevProdDoc.discountPrice > 0 && prevProdDoc.discountPrice < prevProdDoc.price ? prevProdDoc.discountPrice : prevProdDoc.price;
          const colorObj = prevProdDoc.colors.find(
            (c) => c.name === reqItem.selectedColor
          ) || prevProdDoc.colors[0];
          const resolvedColor = colorObj ? colorObj.name : "Warm Cream";
          const resolvedHex = colorObj ? colorObj.hex : "#FFF9F3";
          const resolvedSize = reqItem.selectedSize && String(reqItem.selectedSize).trim() || prevProdDoc.sizes?.[0] || "One Size";
          const lineTotal = unitPrice * qty;
          subtotal += lineTotal;
          resolvedItems.push({
            key: `${prevProdDoc.id}__${resolvedColor.toLowerCase()}__${resolvedSize.toLowerCase()}`,
            productId: prevProdDoc.id,
            name: prevProdDoc.name,
            price: unitPrice,
            unitPrice,
            lineTotal,
            selectedColor: resolvedColor,
            selectedColorHex: resolvedHex,
            selectedSize: resolvedSize,
            quantity: qty,
            motif: prevProdDoc.motif,
            primaryImage: prevProdDoc.primaryImage || void 0
          });
          await InventoryTransactionModel.create(
            [
              {
                productId: prevProdDoc.id,
                productName: prevProdDoc.name,
                change: -qty,
                previousQty: currentStock,
                newQty: nextQty,
                reason: "Customer order placed"
              }
            ],
            useSession ? { session: useSession } : void 0
          );
        }
        let discountAmount = 0;
        let appliedCouponCode;
        if (input.couponCode && input.couponCode.trim()) {
          const couponCheck = await this.validateCoupon(input.couponCode.trim(), subtotal);
          if (!couponCheck.valid) {
            throw new Error(couponCheck.reason || "Invalid coupon code.");
          }
          discountAmount = couponCheck.discountAmount;
          appliedCouponCode = couponCheck.coupon?.code;
          if (appliedCouponCode) {
            await CouponModel.updateOne(
              { code: appliedCouponCode },
              { $inc: { usedCount: 1 } },
              useSession ? { session: useSession } : void 0
            );
          }
        }
        const subtotalAfterDiscount = Math.max(0, subtotal - discountAmount);
        const deliveryFee = resolveDeliveryFee(
          settings,
          subtotalAfterDiscount,
          normalizedCustomer.city
        );
        const total = subtotalAfterDiscount + deliveryFee;
        let orderNumber = generateSecureOrderNumber();
        const clash = await OrderModel.findOne({ orderNumber }).session(useSession).lean();
        if (clash) {
          orderNumber = generateSecureOrderNumber();
        }
        const nowIso = (/* @__PURE__ */ new Date()).toISOString();
        const paymentStatus = input.paymentMethod === "Bank Transfer" ? "PENDING_VERIFICATION" : "UNPAID";
        const customerDoc = await CustomerModel.findOneAndUpdate(
          { email: normalizedCustomer.email },
          {
            $set: {
              email: normalizedCustomer.email,
              fullName: normalizedCustomer.fullName,
              phone: primaryPhone,
              whatsappPhone,
              city: normalizedCustomer.city,
              address: deliveryAddress,
              lastOrderAt: /* @__PURE__ */ new Date()
            },
            $inc: { ordersCount: 1, totalSpent: total }
          },
          {
            upsert: true,
            new: true,
            ...useSession ? { session: useSession } : {}
          }
        );
        const [orderDoc] = await OrderModel.create(
          [
            {
              orderNumber,
              customerId: String(customerDoc._id),
              customerName: normalizedCustomer.fullName,
              email: normalizedCustomer.email,
              primaryPhone,
              whatsappPhone,
              contactPreference,
              contactVerificationStatus: "UNVERIFIED",
              city: normalizedCustomer.city,
              deliveryAddress,
              additionalInstructions,
              customer: {
                fullName: normalizedCustomer.fullName,
                phone: primaryPhone,
                primaryPhone,
                whatsappPhone,
                sameAsPrimaryForWhatsapp: normalizedCustomer.sameAsPrimaryForWhatsapp !== false,
                contactPreference,
                email: normalizedCustomer.email,
                city: normalizedCustomer.city,
                address: deliveryAddress,
                deliveryAddress,
                notes: additionalInstructions,
                additionalInstructions
              },
              items: resolvedItems.map((it) => ({
                ...it,
                productName: it.name,
                productImage: it.primaryImage,
                unitPrice: it.unitPrice ?? it.price,
                lineTotal: it.lineTotal ?? it.price * it.quantity
              })),
              subtotal,
              discountAmount,
              couponCode: appliedCouponCode,
              deliveryFee,
              total,
              paymentMethod: input.paymentMethod,
              paymentStatus,
              status: "PENDING_CONFIRMATION",
              adminNote: "",
              statusHistory: [
                {
                  status: "PENDING_CONFIRMATION",
                  note: "Order received by FIZAH.KNITS",
                  updatedBy: "customer",
                  updatedAt: nowIso
                }
              ],
              ...cleanIdempotencyKey ? { idempotencyKey: cleanIdempotencyKey } : {},
              estimatedDelivery: settings.estimatedDeliveryText
            }
          ],
          useSession ? { session: useSession } : void 0
        );
        await OrderItemModel.insertMany(
          resolvedItems.map((it) => ({
            orderNumber,
            productId: it.productId,
            name: it.name,
            price: it.price,
            selectedColor: it.selectedColor,
            selectedSize: it.selectedSize,
            quantity: it.quantity
          })),
          useSession ? { session: useSession } : {}
        );
        createdOrderDoc = orderDoc.toObject();
      } catch (err) {
        if (!useSession && decremented.length > 0) {
          for (const d of decremented) {
            await ProductModel.updateOne(
              { id: d.productId },
              { $inc: { stockQty: d.qty }, $set: { inStock: true } }
            ).catch(() => void 0);
          }
        }
        throw err;
      }
    };
    try {
      await session.withTransaction(async () => {
        await executeOrder(session);
      });
    } catch (txErr) {
      const errCode = txErr?.code;
      if (errCode === 11e3 && cleanIdempotencyKey) {
        const existingOrder = await OrderModel.findOne({
          idempotencyKey: cleanIdempotencyKey
        }).lean();
        if (existingOrder) {
          await session.endSession();
          return mapOrderDoc(existingOrder);
        }
      }
      const msg = txErr instanceof Error ? txErr.message : "";
      if (msg.includes("Transaction numbers are only allowed") || msg.includes("replica set")) {
        await executeOrder(null);
      } else {
        throw txErr;
      }
    } finally {
      await session.endSession();
    }
    return mapOrderDoc(createdOrderDoc);
  }
  async listOrders() {
    const docs = await OrderModel.find().sort({ createdAt: -1 }).lean();
    return docs.map((d) => mapOrderDoc(d));
  }
  async getOrderByNumber(orderNumber) {
    const doc = await OrderModel.findOne({ orderNumber: orderNumber.trim().toUpperCase() }).lean();
    return doc ? mapOrderDoc(doc) : null;
  }
  async updateOrderStatus(orderNumber, patch, adminEmail) {
    const order = await OrderModel.findOne({ orderNumber: orderNumber.trim().toUpperCase() });
    if (!order) return null;
    const nowIso = (/* @__PURE__ */ new Date()).toISOString();
    const prevStatus = String(order.status || "PENDING_CONFIRMATION");
    if (patch.status) {
      const cancellingOrRefunding = (patch.status === "CANCELLED" || patch.status === "REFUNDED") && !order.stockRestored;
      if (cancellingOrRefunding) {
        for (const item of order.items) {
          await this.adjustInventory({
            productId: item.productId,
            delta: item.quantity,
            reason: `Order ${orderNumber} ${patch.status.toLowerCase()}`,
            orderNumber,
            adminEmail
          });
        }
        order.stockRestored = true;
      }
      order.status = patch.status;
    }
    if (patch.paymentStatus) order.paymentStatus = patch.paymentStatus;
    if (patch.adminNote !== void 0) order.adminNote = patch.adminNote;
    if (patch.trackingNumber !== void 0) order.trackingNumber = patch.trackingNumber;
    if (patch.courierName !== void 0) order.courierName = patch.courierName;
    if (patch.estimatedDelivery !== void 0) order.estimatedDelivery = patch.estimatedDelivery;
    if (patch.status && (patch.status !== prevStatus || patch.adminNote)) {
      const history = Array.isArray(order.statusHistory) ? order.statusHistory : [];
      history.push({
        status: patch.status,
        note: patch.adminNote || `Status updated to ${patch.status}`,
        updatedBy: adminEmail || "admin",
        updatedAt: nowIso
      });
      order.statusHistory = history;
    } else if (patch.adminNote !== void 0 && !patch.status && patch.adminNote.trim()) {
      const history = Array.isArray(order.statusHistory) ? order.statusHistory : [];
      history.push({
        status: prevStatus,
        note: patch.adminNote.trim(),
        updatedBy: adminEmail || "admin",
        updatedAt: nowIso
      });
      order.statusHistory = history;
    }
    await order.save();
    return mapOrderDoc(order.toObject());
  }
  async listCustomers() {
    const docs = await CustomerModel.find().sort({ lastOrderAt: -1 }).lean();
    return docs.map((d) => ({
      id: String(d._id),
      email: String(d.email),
      fullName: String(d.fullName),
      phone: String(d.phone),
      whatsappPhone: d.whatsappPhone ? String(d.whatsappPhone) : String(d.phone),
      city: String(d.city),
      address: String(d.address),
      ordersCount: Number(d.ordersCount || 0),
      totalSpent: Number(d.totalSpent || 0),
      lastOrderAt: new Date(String(d.lastOrderAt)).toISOString()
    }));
  }
  async getCustomerOrders(email) {
    const docs = await OrderModel.find({
      "customer.email": email.trim().toLowerCase()
    }).sort({ createdAt: -1 }).lean();
    return docs.map((d) => mapOrderDoc(d));
  }
  async listCoupons() {
    const docs = await CouponModel.find().sort({ createdAt: -1 }).lean();
    return docs.map((d) => ({
      id: String(d._id),
      code: String(d.code),
      discountType: d.discountType === "fixed" ? "fixed" : "percentage",
      discountValue: Number(d.discountValue),
      minOrderAmount: Number(d.minOrderAmount || 0),
      maxDiscountAmount: typeof d.maxDiscountAmount === "number" ? d.maxDiscountAmount : void 0,
      usageLimit: typeof d.usageLimit === "number" ? d.usageLimit : void 0,
      usedCount: Number(d.usedCount || 0),
      expiresAt: d.expiresAt ? new Date(String(d.expiresAt)).toISOString() : void 0,
      enabled: d.enabled !== false,
      createdAt: new Date(String(d.createdAt)).toISOString()
    }));
  }
  async validateCoupon(code, subtotal) {
    const doc = await CouponModel.findOne({ code: code.trim().toUpperCase() }).lean();
    if (!doc) {
      return { valid: false, discountAmount: 0, reason: "Coupon code not found." };
    }
    const d = doc;
    const coupon = {
      id: String(d._id),
      code: String(d.code),
      discountType: d.discountType === "fixed" ? "fixed" : "percentage",
      discountValue: Number(d.discountValue),
      minOrderAmount: Number(d.minOrderAmount || 0),
      maxDiscountAmount: typeof d.maxDiscountAmount === "number" ? d.maxDiscountAmount : void 0,
      usageLimit: typeof d.usageLimit === "number" ? d.usageLimit : void 0,
      usedCount: Number(d.usedCount || 0),
      expiresAt: d.expiresAt ? new Date(String(d.expiresAt)).toISOString() : void 0,
      enabled: d.enabled !== false,
      createdAt: new Date(String(d.createdAt)).toISOString()
    };
    const check = calculateCouponDiscount(coupon, subtotal);
    return {
      valid: check.valid,
      coupon,
      discountAmount: check.discountAmount,
      reason: check.reason
    };
  }
  async upsertCoupon(input) {
    const code = input.code.trim().toUpperCase();
    const doc = await CouponModel.findOneAndUpdate(
      { code },
      {
        $set: {
          code,
          discountType: input.discountType,
          discountValue: Math.max(1, Math.round(input.discountValue)),
          minOrderAmount: Math.max(0, Math.round(Number(input.minOrderAmount || 0))),
          maxDiscountAmount: input.maxDiscountAmount ? Math.round(input.maxDiscountAmount) : void 0,
          usageLimit: input.usageLimit ? Math.round(input.usageLimit) : void 0,
          expiresAt: input.expiresAt ? new Date(input.expiresAt) : void 0,
          enabled: input.enabled !== false
        }
      },
      { new: true, upsert: true }
    ).lean();
    const d = doc;
    return {
      id: String(d._id),
      code: String(d.code),
      discountType: d.discountType === "fixed" ? "fixed" : "percentage",
      discountValue: Number(d.discountValue),
      minOrderAmount: Number(d.minOrderAmount || 0),
      maxDiscountAmount: typeof d.maxDiscountAmount === "number" ? d.maxDiscountAmount : void 0,
      usageLimit: typeof d.usageLimit === "number" ? d.usageLimit : void 0,
      usedCount: Number(d.usedCount || 0),
      expiresAt: d.expiresAt ? new Date(String(d.expiresAt)).toISOString() : void 0,
      enabled: d.enabled !== false,
      createdAt: new Date(String(d.createdAt)).toISOString()
    };
  }
  async deleteCoupon(id) {
    if (!mongoose2.isValidObjectId(id)) return false;
    const res = await CouponModel.deleteOne({ _id: id });
    return res.deletedCount > 0;
  }
  async listReviews(statusFilter = "ALL") {
    const query = statusFilter === "APPROVED" ? { status: "APPROVED" } : {};
    const docs = await ReviewModel.find(query).sort({ createdAt: -1 }).lean();
    return docs.map((d) => ({
      id: String(d._id),
      productId: String(d.productId),
      productName: String(d.productName),
      customerName: String(d.customerName),
      city: String(d.city || "Pakistan"),
      rating: Number(d.rating),
      comment: String(d.comment),
      verifiedPurchase: Boolean(d.verifiedPurchase),
      status: String(d.status),
      adminReply: d.adminReply ? String(d.adminReply) : void 0,
      createdAt: new Date(String(d.createdAt)).toISOString()
    }));
  }
  async listReviewsForProduct(productId) {
    const docs = await ReviewModel.find({ productId, status: "APPROVED" }).sort({ createdAt: -1 }).lean();
    return docs.map((d) => ({
      id: String(d._id),
      productId: String(d.productId),
      productName: String(d.productName),
      customerName: String(d.customerName),
      city: String(d.city || "Pakistan"),
      rating: Number(d.rating),
      comment: String(d.comment),
      verifiedPurchase: Boolean(d.verifiedPurchase),
      status: String(d.status),
      adminReply: d.adminReply ? String(d.adminReply) : void 0,
      createdAt: new Date(String(d.createdAt)).toISOString()
    }));
  }
  async createReview(input) {
    const prod = await ProductModel.findOne({ id: input.productId }).lean();
    if (!prod) {
      throw new Error("Product not found.");
    }
    let verifiedPurchase = false;
    if (input.customerEmail) {
      const priorOrder = await OrderModel.findOne({
        "customer.email": input.customerEmail.trim().toLowerCase(),
        "items.productId": input.productId,
        status: { $nin: ["CANCELLED", "REFUNDED"] }
      }).lean();
      verifiedPurchase = Boolean(priorOrder);
    }
    const created = await ReviewModel.create({
      productId: input.productId,
      productName: String(prod.name),
      customerName: input.customerName.trim(),
      city: input.city.trim() || "Pakistan",
      rating: Math.max(1, Math.min(5, Math.round(input.rating))),
      comment: input.comment.trim(),
      verifiedPurchase,
      status: "PENDING"
    });
    return {
      id: String(created._id),
      productId: created.productId,
      productName: created.productName,
      customerName: created.customerName,
      city: created.city,
      rating: created.rating,
      comment: created.comment,
      verifiedPurchase: created.verifiedPurchase,
      status: created.status,
      createdAt: new Date(String(created.createdAt)).toISOString()
    };
  }
  async updateReview(id, patch) {
    if (!mongoose2.isValidObjectId(id)) return null;
    const update = {};
    if (patch.status) update.status = patch.status;
    if (patch.adminReply !== void 0) update.adminReply = patch.adminReply.trim();
    const doc = await ReviewModel.findByIdAndUpdate(
      id,
      { $set: update },
      { new: true }
    ).lean();
    if (!doc) return null;
    const d = doc;
    return {
      id: String(d._id),
      productId: String(d.productId),
      productName: String(d.productName),
      customerName: String(d.customerName),
      city: String(d.city),
      rating: Number(d.rating),
      comment: String(d.comment),
      verifiedPurchase: Boolean(d.verifiedPurchase),
      status: String(d.status),
      adminReply: d.adminReply ? String(d.adminReply) : void 0,
      createdAt: new Date(String(d.createdAt)).toISOString()
    };
  }
  async deleteReview(id) {
    if (!mongoose2.isValidObjectId(id)) return false;
    const res = await ReviewModel.deleteOne({ _id: id });
    return res.deletedCount > 0;
  }
  async getSettings() {
    const doc = await WebsiteSettingModel.findOne({ key: "store_config" }).lean();
    if (!doc) {
      return buildDefaultWebsiteSettings();
    }
    const stored = doc.data || {};
    return mergeWebsiteSettingsWithDefaults(stored);
  }
  async updateSettings(patch) {
    const current = await this.getSettings();
    const merged = {
      ...current,
      ...patch,
      homepageContent: {
        ...current.homepageContent,
        ...patch.homepageContent || {}
      }
    };
    await WebsiteSettingModel.findOneAndUpdate(
      { key: "store_config" },
      { $set: { key: "store_config", data: merged } },
      { upsert: true, new: true }
    );
    return merged;
  }
  async listMediaAssets() {
    const docs = await ProductImageModel.find().sort({ uploadedAt: -1 }).lean();
    return docs.map((d) => ({
      publicId: String(d.publicId),
      url: String(d.url),
      width: Number(d.width || 0),
      height: Number(d.height || 0),
      format: d.format ? String(d.format) : void 0,
      productId: d.productId ? String(d.productId) : void 0,
      label: d.label ? String(d.label) : void 0,
      uploadedAt: new Date(String(d.uploadedAt || d.createdAt)).toISOString()
    }));
  }
  async saveMediaAsset(input) {
    await ProductImageModel.findOneAndUpdate(
      { publicId: input.publicId },
      { $set: input },
      { upsert: true, new: true }
    );
    return input;
  }
  async deleteMediaAsset(publicId) {
    const res = await ProductImageModel.deleteOne({ publicId });
    return res.deletedCount > 0;
  }
  async createCustomOrder(input) {
    const requestNumber = `CR-${Math.floor(1e3 + Math.random() * 9e3)}`;
    const doc = await CustomOrderModel.create({
      requestNumber,
      ...input,
      status: "PENDING"
    });
    return {
      id: String(doc._id),
      requestNumber: doc.requestNumber,
      customerName: doc.customerName,
      phone: doc.phone,
      email: doc.email,
      productIdea: doc.productIdea,
      preferredColor: doc.preferredColor,
      preferredSize: doc.preferredSize,
      budget: doc.budget,
      instructions: doc.instructions,
      referenceImageUrl: doc.referenceImageUrl || void 0,
      cloudinaryPublicId: doc.cloudinaryPublicId || void 0,
      status: doc.status,
      createdAt: new Date(String(doc.createdAt)).toISOString()
    };
  }
  async listCustomOrders() {
    const docs = await CustomOrderModel.find().sort({ createdAt: -1 }).lean();
    return docs.map((d) => ({
      id: String(d._id),
      requestNumber: String(d.requestNumber),
      customerName: String(d.customerName),
      phone: String(d.phone),
      email: String(d.email),
      productIdea: String(d.productIdea),
      preferredColor: String(d.preferredColor || ""),
      preferredSize: String(d.preferredSize || ""),
      budget: String(d.budget || ""),
      instructions: String(d.instructions || ""),
      referenceImageUrl: d.referenceImageUrl ? String(d.referenceImageUrl) : void 0,
      cloudinaryPublicId: d.cloudinaryPublicId ? String(d.cloudinaryPublicId) : void 0,
      status: String(d.status),
      adminNotes: d.adminNotes ? String(d.adminNotes) : void 0,
      createdAt: new Date(String(d.createdAt)).toISOString()
    }));
  }
  async updateCustomOrder(id, patch) {
    if (!mongoose2.isValidObjectId(id)) return null;
    const doc = await CustomOrderModel.findByIdAndUpdate(
      id,
      { $set: patch },
      { new: true }
    ).lean();
    if (!doc) return null;
    const d = doc;
    return {
      id: String(d._id),
      requestNumber: String(d.requestNumber),
      customerName: String(d.customerName),
      phone: String(d.phone),
      email: String(d.email),
      productIdea: String(d.productIdea),
      preferredColor: String(d.preferredColor || ""),
      preferredSize: String(d.preferredSize || ""),
      budget: String(d.budget || ""),
      instructions: String(d.instructions || ""),
      referenceImageUrl: d.referenceImageUrl ? String(d.referenceImageUrl) : void 0,
      cloudinaryPublicId: d.cloudinaryPublicId ? String(d.cloudinaryPublicId) : void 0,
      status: String(d.status),
      adminNotes: d.adminNotes ? String(d.adminNotes) : void 0,
      createdAt: new Date(String(d.createdAt)).toISOString()
    };
  }
  async createInquiry(input) {
    const doc = await InquiryModel.create({
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      topic: input.topic.trim() || "General Inquiry",
      message: input.message.trim(),
      status: "New"
    });
    return {
      id: String(doc._id),
      name: doc.name,
      email: doc.email,
      topic: doc.topic,
      message: doc.message,
      status: doc.status,
      createdAt: new Date(String(doc.createdAt)).toISOString()
    };
  }
  async listInquiries() {
    const docs = await InquiryModel.find().sort({ createdAt: -1 }).lean();
    return docs.map((d) => ({
      id: String(d._id),
      name: String(d.name),
      email: String(d.email),
      topic: String(d.topic),
      message: String(d.message),
      status: String(d.status),
      createdAt: new Date(String(d.createdAt)).toISOString()
    }));
  }
  async updateInquiryStatus(id, status) {
    if (!mongoose2.isValidObjectId(String(id))) return null;
    const doc = await InquiryModel.findByIdAndUpdate(
      String(id),
      { $set: { status } },
      { new: true }
    ).lean();
    if (!doc) return null;
    const d = doc;
    return {
      id: String(d._id),
      name: String(d.name),
      email: String(d.email),
      topic: String(d.topic),
      message: String(d.message),
      status: String(d.status),
      createdAt: new Date(String(d.createdAt)).toISOString()
    };
  }
  async getOrCreateSessionSecret() {
    const generated = crypto3.randomBytes(32).toString("hex");
    const doc = await WebsiteSettingModel.findOneAndUpdate(
      { key: "__session_signing_key" },
      {
        $setOnInsert: {
          key: "__session_signing_key",
          data: { secret: generated }
        }
      },
      { upsert: true, returnDocument: "after" }
    ).lean();
    const data = doc?.data || {};
    return typeof data.secret === "string" && data.secret.length >= 32 ? data.secret : generated;
  }
  async getAnalyticsOverview(fromDate, toDate) {
    const [products, orders, customers] = await Promise.all([
      this.listProducts(true),
      this.listOrders(),
      this.listCustomers()
    ]);
    return buildAnalyticsOverview({ products, orders, customers, fromDate, toDate });
  }
};

// server/createApp.ts
init_shopLogic();

// server/seo.ts
init_store();
import fs from "node:fs";
import path from "node:path";

// src/utils/seo.ts
init_store();
init_products();
init_shopLogic();
var CANONICAL_COLLECTION_SLUGS = [
  {
    slug: "crochet-fashion",
    title: "Crochet Fashion & Sweaters \u2014 Fizah Crochet Designs | FIZAH.KNITS",
    h1: "Handmade Crochet Fashion & Sweaters",
    description: "Shop handmade crochet sweaters, granny square cardigans, breezy crochet clothing, bucket hats, and soft seasonal layers from FIZAH.KNITS.",
    intro: "Explore slow-crafted crochet fashion by Fizah Knits\u2014from heirloom granny square cardigans and oversized crochet sweaters to lightweight crochet clothing stitched to order in breathable yarn.",
    keyword: "crochet sweaters",
    filterType: "collection",
    filterId: "crochet-fashion"
  },
  {
    slug: "crochet-bags",
    title: "Handmade Crochet Bags & Daisy Totes | FIZAH.KNITS",
    h1: "Handmade Crochet Bags",
    description: "Discover handmade crochet bags, daisy granny square totes, pastel shoulder bags, and coquette purses crafted by FIZAH.KNITS with nationwide delivery.",
    intro: "Carry everyday essentials in handcrafted crochet bags made stitch by stitch with 100% combed cotton yarn, cotton linings, and custom pastel palettes at the Fizah store.",
    keyword: "handmade crochet products",
    filterType: "collection",
    filterId: "crochet-bags"
  },
  {
    slug: "crochet-accessories",
    title: "Handmade Crochet Accessories, Gloves & Bows | FIZAH.KNITS",
    h1: "Handmade Crochet Accessories & Gloves",
    description: "Browse handmade crochet accessories including scalloped crochet gloves, coquette hair bows, scrunchies, flower clips, and dainty charms from FIZAH.KNITS.",
    intro: "Thoughtful finishing touches handmade with love\u2014including fingerless crochet gloves, dainty coquette hair bows, headbands, and floral clips designed in small studio batches.",
    keyword: "handmade crochet accessories",
    filterType: "collection",
    filterId: "crochet-accessories"
  },
  {
    slug: "crochet-flowers",
    title: "Everlasting Handmade Crochet Flowers & Bouquets | FIZAH.KNITS",
    h1: "Everlasting Crochet Flowers & Bouquets",
    description: "Gift everlasting handmade crochet flowers, pastel tulip bouquets, crocheted roses, and sunflowers from FIZAH.KNITS\u2014keepsake blooms that never wilt.",
    intro: "Hand-sculpted crochet flowers and ribbon-wrapped bouquets crafted for birthdays, anniversaries, and bedside styling\u2014everlasting Fizah crochet designs made to keep.",
    keyword: "Fizah crochet designs",
    filterType: "collection",
    filterId: "crochet-flowers"
  },
  {
    slug: "crochet-plushies",
    title: "Handmade Crochet Plushies & Amigurumi Gifts | FIZAH.KNITS",
    h1: "Handmade Crochet Plushies & Amigurumi",
    description: "Adopt cozy handmade crochet plushies, amigurumi teddy bears, floppy bunnies, and pastel keepsakes stitched softly by FIZAH.KNITS.",
    intro: "Soft, huggable handmade crochet plushies crafted individually with child-safe details and gentle pastel yarns\u2014ready for gifting across Pakistan.",
    keyword: "handmade crochet products",
    filterType: "collection",
    filterId: "crochet-plushies"
  },
  {
    slug: "crochet-home-decor",
    title: "Handmade Crochet Home Decor & Cushions | FIZAH.KNITS",
    h1: "Handmade Crochet Home Decor",
    description: "Warm up your space with handmade crochet home decor, pastel cushion covers, scalloped coasters, plant pot wraps, and cozy throws from FIZAH.KNITS.",
    intro: "Bring artisan texture to sunlit corners with Fizah Knits crochet home decor\u2014hand-joined floral cushions, scalloped table coasters, and soft textured throws.",
    keyword: "Fizah Knits crochet",
    filterType: "collection",
    filterId: "crochet-home-decor"
  },
  {
    slug: "crochet-clothing",
    title: "Handmade Crochet Clothing, Halter Tops & Skirts | FIZAH.KNITS",
    h1: "Handmade Crochet Clothing",
    description: "Shop breathable handmade crochet clothing including floral halter tops, delicate shrugs, and cottagecore skirts stitched to order by FIZAH.KNITS.",
    intro: "Airy, made-to-order crochet clothing crafted from soft combed cotton yarn\u2014customizable in your preferred sizing and pastel palette.",
    keyword: "crochet clothing",
    filterType: "category",
    filterId: "clothing"
  },
  {
    slug: "crochet-sweaters",
    title: "Handmade Crochet Sweaters & Granny Cardigans | FIZAH.KNITS",
    h1: "Handmade Crochet Sweaters & Cardigans",
    description: "Cozy handmade crochet sweaters and lavender granny square cardigans crafted one motif at a time by FIZAH.KNITS.",
    intro: "Heirloom crochet sweaters and relaxed-fit granny square cardigans blocked and joined by hand for effortless warmth and soft drape.",
    keyword: "crochet sweaters",
    filterType: "category",
    filterId: "sweaters"
  },
  {
    slug: "crochet-gloves",
    title: "Handmade Crochet Gloves & Scalloped Wristlets | FIZAH.KNITS",
    h1: "Handmade Crochet Gloves",
    description: "Keep warm with handmade scalloped fingerless crochet gloves and cozy wristlets crafted in pastel yarns at FIZAH.KNITS.",
    intro: "Lightweight, soft-edged crochet gloves designed for chilly study mornings, typing, and layering with pastel cardigans.",
    keyword: "crochet gloves",
    filterType: "category",
    filterId: "gloves"
  }
];
var CATEGORY_TO_COLLECTION_SLUG = {
  bags: "crochet-bags",
  flowers: "crochet-flowers",
  clothing: "crochet-clothing",
  sweaters: "crochet-sweaters",
  gloves: "crochet-gloves",
  accessories: "crochet-accessories",
  plushies: "crochet-plushies",
  "home-decor": "crochet-home-decor"
};
function resolveCollectionSlugFromCategory(categoryId) {
  const clean = categoryId.trim().toLowerCase();
  if (CATEGORY_TO_COLLECTION_SLUG[clean]) {
    return CATEGORY_TO_COLLECTION_SLUG[clean];
  }
  const bySlug = CANONICAL_COLLECTION_SLUGS.find(
    (entry) => entry.slug === clean || entry.filterId === clean
  );
  if (bySlug) return bySlug.slug;
  return clean.startsWith("crochet-") ? clean : `crochet-${clean}`;
}
function findCollectionLandingMeta(slugOrId, categories, collections) {
  const clean = slugOrId.trim().toLowerCase();
  const staticMatch = CANONICAL_COLLECTION_SLUGS.find((c) => c.slug === clean);
  if (staticMatch) {
    const dbCol = (collections || []).find(
      (col) => col.id.toLowerCase() === staticMatch.filterId || col.slug.toLowerCase() === clean
    );
    if (dbCol && staticMatch.filterType === "collection") {
      return {
        ...staticMatch,
        h1: dbCol.name || staticMatch.h1,
        intro: dbCol.description || staticMatch.intro
      };
    }
    const dbCat = (categories || []).find(
      (cat) => cat.id.toLowerCase() === staticMatch.filterId || cat.slug.toLowerCase() === clean
    );
    if (dbCat && staticMatch.filterType === "category") {
      return {
        ...staticMatch,
        h1: dbCat.name || staticMatch.h1,
        intro: dbCat.description || dbCat.subtitle || staticMatch.intro
      };
    }
    return staticMatch;
  }
  const dynamicCol = (collections || []).find(
    (c) => c.visible !== false && (c.slug.toLowerCase() === clean || c.id.toLowerCase() === clean)
  );
  if (dynamicCol) {
    return {
      slug: dynamicCol.slug || dynamicCol.id,
      title: `${dynamicCol.name} \u2014 Handmade Crochet | FIZAH.KNITS`,
      h1: dynamicCol.name,
      description: truncateMetaDescription(
        dynamicCol.description || `Explore ${dynamicCol.name} handcrafted to order at FIZAH.KNITS with nationwide delivery across Pakistan.`,
        158
      ),
      intro: dynamicCol.description || `Explore ${dynamicCol.name} stitched with love at FIZAH.KNITS.`,
      keyword: dynamicCol.name.toLowerCase(),
      filterType: "collection",
      filterId: dynamicCol.id
    };
  }
  const dynamicCat = (categories || []).find(
    (c) => c.visible !== false && (c.slug.toLowerCase() === clean || c.id.toLowerCase() === clean || resolveCollectionSlugFromCategory(c.id) === clean)
  );
  if (dynamicCat) {
    const canonicalSlug = resolveCollectionSlugFromCategory(dynamicCat.id);
    return {
      slug: canonicalSlug,
      title: `${dynamicCat.name} \u2014 Handmade Crochet | FIZAH.KNITS`,
      h1: dynamicCat.name,
      description: truncateMetaDescription(
        dynamicCat.description || dynamicCat.subtitle || `Shop ${dynamicCat.name} handcrafted individually to order at FIZAH.KNITS.`,
        158
      ),
      intro: dynamicCat.description || dynamicCat.subtitle,
      keyword: dynamicCat.name.toLowerCase(),
      filterType: "category",
      filterId: dynamicCat.id
    };
  }
  const fallbackCol = TRENDING_COLLECTIONS.find((c) => c.id === clean);
  if (fallbackCol) {
    return {
      slug: fallbackCol.id,
      title: `${fallbackCol.name} | FIZAH.KNITS`,
      h1: fallbackCol.name,
      description: truncateMetaDescription(fallbackCol.description, 158),
      intro: fallbackCol.description,
      keyword: fallbackCol.name.toLowerCase(),
      filterType: "collection",
      filterId: fallbackCol.id
    };
  }
  const fallbackCat = FEATURED_CATEGORIES.find(
    (c) => c.id === clean || resolveCollectionSlugFromCategory(c.id) === clean
  );
  if (fallbackCat) {
    return {
      slug: resolveCollectionSlugFromCategory(fallbackCat.id),
      title: `${fallbackCat.name} | FIZAH.KNITS`,
      h1: fallbackCat.name,
      description: truncateMetaDescription(fallbackCat.subtitle, 158),
      intro: fallbackCat.subtitle,
      keyword: fallbackCat.name.toLowerCase(),
      filterType: "category",
      filterId: fallbackCat.id
    };
  }
  return null;
}
function normalizeCanonicalOrigin(rawOrigin) {
  const fallback = "https://fizahknits.com";
  const candidate = (rawOrigin || "").trim().replace(/\/+$/, "");
  if (!candidate) return fallback;
  const withScheme = /^https?:\/\//i.test(candidate) ? candidate : /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(candidate) ? `http://${candidate}` : `https://${candidate}`;
  try {
    const parsed = new URL(withScheme);
    const isLocal = parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1";
    if (!isLocal && parsed.protocol === "http:") {
      parsed.protocol = "https:";
    }
    return parsed.origin;
  } catch {
    return fallback;
  }
}
function toAbsoluteAssetUrl(origin, assetPath) {
  const cleanOrigin = normalizeCanonicalOrigin(origin);
  const raw = (assetPath || "").trim();
  if (!raw) return `${cleanOrigin}${HERO_IMAGE}`;
  if (/^https?:\/\//i.test(raw)) return raw;
  return `${cleanOrigin}${raw.startsWith("/") ? "" : "/"}${raw}`;
}
function truncateMetaDescription(text, maxLen = 158) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  const slice = clean.slice(0, maxLen - 1);
  const lastSpace = slice.lastIndexOf(" ");
  return `${(lastSpace > 80 ? slice.slice(0, lastSpace) : slice).trim()}\u2026`;
}
function buildOrganizationJsonLd(origin, settings) {
  const brandName = settings?.brandName || STORE_CONFIG.brandName;
  const igUrl = sanitizeExternalUrl(
    settings?.instagramUrl,
    STORE_CONFIG.instagramUrl
  );
  const waNumber = settings?.whatsappBusinessNumber || STORE_CONFIG.whatsappBusinessNumber;
  const email = settings?.contactEmail || STORE_CONFIG.studioEmail;
  const sameAs = [igUrl];
  if (waNumber) {
    sameAs.push(`https://wa.me/${waNumber.replace(/[^\d]/g, "")}`);
  }
  if (settings?.facebookUrl && /^https?:\/\//i.test(settings.facebookUrl)) {
    try {
      const fbUrl = new URL(settings.facebookUrl);
      if (fbUrl.pathname && fbUrl.pathname !== "/") {
        sameAs.push(fbUrl.toString());
      }
    } catch {
    }
  }
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${origin}/#organization`,
    name: brandName,
    alternateName: ["Fizah Knits", "Fizah Store", "FIZAH.KNITS"],
    url: `${origin}/`,
    logo: toAbsoluteAssetUrl(origin, settings?.logoUrl || "/icon-512.png"),
    email,
    sameAs,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: `+${waNumber.replace(/[^\d]/g, "")}`,
        email,
        availableLanguage: ["English", "Urdu"]
      }
    ]
  };
}
function buildWebSiteJsonLd(origin, settings) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${origin}/#website`,
    name: settings?.brandName || STORE_CONFIG.brandName,
    alternateName: "Fizah Knits",
    url: `${origin}/`,
    publisher: {
      "@id": `${origin}/#organization`
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${origin}/shop?q={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  };
}
function buildBreadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url
    }))
  };
}
function buildProductJsonLd(origin, product, productReviews = []) {
  const effectivePrice = getEffectiveProductPrice(product);
  const outOfStock = product.inStock === false || typeof product.stockQty === "number" && product.stockQty <= 0;
  const productUrl = `${origin}/product/${encodeURIComponent(
    product.slug || product.id
  )}`;
  const images = [];
  if (product.primaryImage) {
    images.push(toAbsoluteAssetUrl(origin, product.primaryImage));
  }
  if (product.secondaryLifestyleImage) {
    const sec = toAbsoluteAssetUrl(origin, product.secondaryLifestyleImage);
    if (!images.includes(sec)) images.push(sec);
  }
  if (Array.isArray(product.galleryImages)) {
    for (const img of product.galleryImages) {
      if (img?.url) {
        const abs = toAbsoluteAssetUrl(origin, img.url);
        if (!images.includes(abs)) images.push(abs);
      }
    }
  }
  if (images.length === 0) {
    images.push(toAbsoluteAssetUrl(origin, HERO_IMAGE));
  }
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${productUrl}#product`,
    name: product.name,
    description: product.description || product.shortDescription,
    sku: product.sku || product.id,
    image: images,
    category: product.categoryLabel,
    material: product.yarnMaterial,
    brand: {
      "@type": "Brand",
      name: "FIZAH.KNITS"
    },
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "PKR",
      price: String(Math.round(effectivePrice)),
      availability: outOfStock ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: {
        "@type": "Organization",
        name: "FIZAH.KNITS"
      }
    }
  };
  const approved = productReviews.filter((r) => r.status === "APPROVED");
  if (approved.length > 0) {
    const avg = approved.reduce((sum, r) => sum + Number(r.rating || 0), 0) / approved.length;
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: Number(avg.toFixed(1)),
      reviewCount: approved.length,
      bestRating: 5,
      worstRating: 1
    };
    schema.review = approved.slice(0, 5).map((r) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: r.customerName
      },
      datePublished: r.createdAt ? new Date(r.createdAt).toISOString().split("T")[0] : void 0,
      reviewBody: r.comment,
      reviewRating: {
        "@type": "Rating",
        ratingValue: r.rating,
        bestRating: 5,
        worstRating: 1
      }
    }));
  }
  return schema;
}
function buildSeoDescriptor({
  origin,
  route,
  products = [],
  categories = [],
  collections = [],
  settings = null,
  productReviews = [],
  hasNonIndexableQuery = false
}) {
  const cleanOrigin = normalizeCanonicalOrigin(origin);
  const brandName = settings?.brandName || STORE_CONFIG.brandName;
  const heroImage = toAbsoluteAssetUrl(
    cleanOrigin,
    settings?.homepageContent?.heroImage || HERO_IMAGE
  );
  const orgSchema = buildOrganizationJsonLd(cleanOrigin, settings);
  const websiteSchema = buildWebSiteJsonLd(cleanOrigin, settings);
  if (route.page === "home") {
    const title = `${brandName} \u2014 Handmade Crochet Boutique | Fizah Knits`;
    const description = truncateMetaDescription(
      "Welcome to FIZAH.KNITS (Fizah Knits)\u2014our handmade crochet boutique for daisy crochet bags, crochet sweaters, everlasting flowers, crochet gloves, plushies, and custom crochet products.",
      158
    );
    return {
      title,
      description,
      canonicalUrl: `${cleanOrigin}/`,
      robots: "index, follow",
      ogType: "website",
      ogTitle: title,
      ogDescription: description,
      ogImage: heroImage,
      ogUrl: `${cleanOrigin}/`,
      jsonLd: [orgSchema, websiteSchema],
      statusCode: 200
    };
  }
  if (route.page === "collections") {
    const title = `Crochet Collections & Designs | ${brandName}`;
    const description = truncateMetaDescription(
      "Browse curated Fizah crochet designs across handmade crochet bags, crochet sweaters, crochet clothing, crochet accessories, crochet flowers, plushies, and home decor.",
      158
    );
    const canonicalUrl = `${cleanOrigin}/collections`;
    return {
      title,
      description,
      canonicalUrl,
      robots: "index, follow",
      ogType: "website",
      ogTitle: title,
      ogDescription: description,
      ogImage: heroImage,
      ogUrl: canonicalUrl,
      jsonLd: [
        orgSchema,
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "FIZAH.KNITS Handmade Crochet Collections",
          url: canonicalUrl,
          description
        },
        buildBreadcrumbJsonLd([
          { name: "Home", url: `${cleanOrigin}/` },
          { name: "Collections", url: canonicalUrl }
        ])
      ],
      statusCode: 200
    };
  }
  if (route.page === "shop") {
    if (route.wishlistOnly) {
      const canonicalUrl2 = `${cleanOrigin}/shop`;
      return {
        title: `Saved Wishlist | ${brandName}`,
        description: "View your saved handmade crochet pieces at FIZAH.KNITS.",
        canonicalUrl: canonicalUrl2,
        robots: "noindex, nofollow",
        ogType: "website",
        ogTitle: `Saved Wishlist | ${brandName}`,
        ogDescription: "Your saved handmade crochet favorites.",
        ogImage: heroImage,
        ogUrl: canonicalUrl2,
        jsonLd: [orgSchema],
        statusCode: 200
      };
    }
    if (route.newOnly) {
      const canonicalUrl2 = `${cleanOrigin}/new`;
      const title2 = `New Arrivals \u2014 Latest Fizah Crochet Designs | ${brandName}`;
      const description2 = truncateMetaDescription(
        "Shop the newest Fizah crochet designs stitched in small batches\u2014fresh crochet bags, coquette hair bows, pastel bouquets, and seasonal knits.",
        158
      );
      return {
        title: title2,
        description: description2,
        canonicalUrl: canonicalUrl2,
        robots: hasNonIndexableQuery ? "noindex, nofollow" : "index, follow",
        ogType: "website",
        ogTitle: title2,
        ogDescription: description2,
        ogImage: heroImage,
        ogUrl: canonicalUrl2,
        jsonLd: [
          orgSchema,
          buildBreadcrumbJsonLd([
            { name: "Home", url: `${cleanOrigin}/` },
            { name: "Shop", url: `${cleanOrigin}/shop` },
            { name: "New Arrivals", url: canonicalUrl2 }
          ])
        ],
        statusCode: 200
      };
    }
    const activeSlug = route.collection && route.collection !== "all" ? route.collection : route.category && route.category !== "all" ? resolveCollectionSlugFromCategory(route.category) : "";
    if (activeSlug) {
      const meta = findCollectionLandingMeta(activeSlug, categories, collections);
      if (meta) {
        const canonicalUrl2 = `${cleanOrigin}/collections/${encodeURIComponent(
          meta.slug
        )}`;
        const filtered = products.filter(
          (p) => p.published !== false && (meta.filterType === "collection" ? p.collection === meta.filterId : p.category === meta.filterId)
        );
        const firstImage = filtered.find((p) => p.primaryImage)?.primaryImage;
        return {
          title: meta.title,
          description: truncateMetaDescription(meta.description, 158),
          canonicalUrl: canonicalUrl2,
          robots: hasNonIndexableQuery ? "noindex, nofollow" : "index, follow",
          ogType: "website",
          ogTitle: meta.title,
          ogDescription: truncateMetaDescription(meta.description, 158),
          ogImage: toAbsoluteAssetUrl(cleanOrigin, firstImage || heroImage),
          ogUrl: canonicalUrl2,
          jsonLd: [
            orgSchema,
            {
              "@context": "https://schema.org",
              "@type": "CollectionPage",
              name: meta.h1,
              url: canonicalUrl2,
              description: meta.description
            },
            buildBreadcrumbJsonLd([
              { name: "Home", url: `${cleanOrigin}/` },
              { name: "Collections", url: `${cleanOrigin}/collections` },
              { name: meta.h1, url: canonicalUrl2 }
            ])
          ],
          statusCode: 200
        };
      }
    }
    const canonicalUrl = `${cleanOrigin}/shop`;
    const title = `Shop Handmade Crochet Products | Fizah Store \u2014 ${brandName}`;
    const description = truncateMetaDescription(
      "Shop the official Fizah store for handmade crochet products: crochet bags, crochet clothing, crochet sweaters, crochet gloves, everlasting flowers, plushies, and custom crochet gifts.",
      158
    );
    return {
      title,
      description,
      canonicalUrl,
      robots: hasNonIndexableQuery ? "noindex, nofollow" : "index, follow",
      ogType: "website",
      ogTitle: title,
      ogDescription: description,
      ogImage: heroImage,
      ogUrl: canonicalUrl,
      jsonLd: [
        orgSchema,
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Shop All Handmade Crochet Products",
          url: canonicalUrl,
          description
        },
        buildBreadcrumbJsonLd([
          { name: "Home", url: `${cleanOrigin}/` },
          { name: "Shop", url: canonicalUrl }
        ])
      ],
      statusCode: 200
    };
  }
  if (route.page === "product") {
    const product = products.find(
      (p) => p.published !== false && (p.slug === route.productId || p.id === route.productId)
    );
    if (!product) {
      return {
        title: `Product Not Found | ${brandName}`,
        description: "This crochet design could not be found. Browse our full handmade crochet catalogue at FIZAH.KNITS.",
        canonicalUrl: `${cleanOrigin}/shop`,
        robots: "noindex, nofollow",
        ogType: "website",
        ogTitle: `Product Not Found | ${brandName}`,
        ogDescription: "Browse all handmade crochet creations at FIZAH.KNITS.",
        ogImage: heroImage,
        ogUrl: `${cleanOrigin}/shop`,
        jsonLd: [orgSchema],
        statusCode: 404
      };
    }
    const slug = product.slug || product.id;
    const canonicalUrl = `${cleanOrigin}/product/${encodeURIComponent(slug)}`;
    const effectivePrice = getEffectiveProductPrice(product);
    const outOfStock = product.inStock === false || typeof product.stockQty === "number" && product.stockQty <= 0;
    const collectionSlug = product.collection || resolveCollectionSlugFromCategory(product.category);
    const title = `${product.name} \u2014 Handmade ${product.categoryLabel} | ${brandName}`;
    const description = truncateMetaDescription(
      `${product.shortDescription} Crafted in ${product.yarnMaterial}. PKR ${Math.round(effectivePrice).toLocaleString("en-PK")} at FIZAH.KNITS.`,
      158
    );
    return {
      title,
      description,
      canonicalUrl,
      robots: "index, follow",
      ogType: "product",
      ogTitle: title,
      ogDescription: description,
      ogImage: toAbsoluteAssetUrl(cleanOrigin, product.primaryImage || heroImage),
      ogUrl: canonicalUrl,
      priceAmount: String(Math.round(effectivePrice)),
      priceCurrency: "PKR",
      availability: outOfStock ? "out of stock" : "in stock",
      jsonLd: [
        orgSchema,
        buildProductJsonLd(cleanOrigin, product, productReviews),
        buildBreadcrumbJsonLd([
          { name: "Home", url: `${cleanOrigin}/` },
          { name: "Shop", url: `${cleanOrigin}/shop` },
          {
            name: product.collectionLabel || product.categoryLabel,
            url: `${cleanOrigin}/collections/${encodeURIComponent(collectionSlug)}`
          },
          { name: product.name, url: canonicalUrl }
        ])
      ],
      statusCode: 200
    };
  }
  if (route.page === "about") {
    const canonicalUrl = `${cleanOrigin}/about`;
    const title = `About ${brandName} \u2014 Fizah Knits Craft Story & Handmade Process`;
    const description = truncateMetaDescription(
      "Discover the story of Fizah Knits. Every bag, crochet sweater, bouquet, and accessory is looped stitch by stitch by hand in curated pastel yarns.",
      158
    );
    return {
      title,
      description,
      canonicalUrl,
      robots: "index, follow",
      ogType: "website",
      ogTitle: title,
      ogDescription: description,
      ogImage: heroImage,
      ogUrl: canonicalUrl,
      jsonLd: [
        orgSchema,
        {
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: `About ${brandName}`,
          url: canonicalUrl,
          description
        },
        buildBreadcrumbJsonLd([
          { name: "Home", url: `${cleanOrigin}/` },
          { name: "About Us", url: canonicalUrl }
        ])
      ],
      statusCode: 200
    };
  }
  if (route.page === "contact") {
    const canonicalUrl = `${cleanOrigin}/contact`;
    const title = `Contact ${brandName} \u2014 Custom Crochet Orders & Store Support`;
    const description = truncateMetaDescription(
      "Contact the Fizah store on WhatsApp (03275443502) or Instagram (@fizah.knits) for custom crochet products, bespoke colorways, sizing, and order support.",
      158
    );
    return {
      title,
      description,
      canonicalUrl,
      robots: "index, follow",
      ogType: "website",
      ogTitle: title,
      ogDescription: description,
      ogImage: heroImage,
      ogUrl: canonicalUrl,
      jsonLd: [
        orgSchema,
        {
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: `Contact ${brandName}`,
          url: canonicalUrl,
          description
        },
        buildBreadcrumbJsonLd([
          { name: "Home", url: `${cleanOrigin}/` },
          { name: "Contact Us", url: canonicalUrl }
        ])
      ],
      statusCode: 200
    };
  }
  if (route.page === "checkout") {
    const canonicalUrl = `${cleanOrigin}/checkout`;
    return {
      title: `Checkout | ${brandName}`,
      description: "Complete your handmade crochet order with FIZAH.KNITS.",
      canonicalUrl,
      robots: "noindex, nofollow",
      ogType: "website",
      ogTitle: `Checkout | ${brandName}`,
      ogDescription: "Complete your handmade crochet order.",
      ogImage: heroImage,
      ogUrl: canonicalUrl,
      jsonLd: [],
      statusCode: 200
    };
  }
  if (route.page === "admin") {
    const canonicalUrl = `${cleanOrigin}/admin`;
    return {
      title: `Studio Admin | ${brandName}`,
      description: "Private FIZAH.KNITS store administration panel.",
      canonicalUrl,
      robots: "noindex, nofollow",
      ogType: "website",
      ogTitle: `Studio Admin | ${brandName}`,
      ogDescription: "Private FIZAH.KNITS administration.",
      ogImage: heroImage,
      ogUrl: canonicalUrl,
      jsonLd: [],
      statusCode: 200
    };
  }
  return {
    title: `Page Not Found | ${brandName}`,
    description: "The page you are looking for could not be found. Explore handmade crochet bags, sweaters, flowers, and accessories at FIZAH.KNITS.",
    canonicalUrl: `${cleanOrigin}/`,
    robots: "noindex, nofollow",
    ogType: "website",
    ogTitle: `Page Not Found | ${brandName}`,
    ogDescription: "Explore handmade crochet creations at FIZAH.KNITS.",
    ogImage: heroImage,
    ogUrl: `${cleanOrigin}/`,
    jsonLd: [orgSchema],
    statusCode: 404
  };
}

// server/seo.ts
init_shopLogic();
function escapeHtml(raw) {
  return raw.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function escapeXml(raw) {
  return raw.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function resolveRequestOrigin(req) {
  const explicit = process.env.SITE_URL?.trim() || process.env.CANONICAL_DOMAIN?.trim() || "";
  if (explicit) {
    return normalizeCanonicalOrigin(explicit);
  }
  const forwardedHost = req.get("x-forwarded-host")?.split(",")[0]?.trim();
  const host = forwardedHost || req.get("host") || "";
  const lowerHost = host.toLowerCase();
  const isCustomOrLocalHost = Boolean(lowerHost) && !lowerHost.endsWith(".vercel.app");
  if (isCustomOrLocalHost) {
    const forwardedProto = req.get("x-forwarded-proto")?.split(",")[0]?.trim();
    const proto = forwardedProto || req.protocol || "http";
    return normalizeCanonicalOrigin(`${proto}://${host}`);
  }
  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.trim()}` : "";
  if (vercelProd) {
    return normalizeCanonicalOrigin(vercelProd);
  }
  if (host) {
    return normalizeCanonicalOrigin(`https://${host}`);
  }
  if (process.env.APP_URL && process.env.APP_URL !== "MY_APP_URL" && /^https?:\/\//i.test(process.env.APP_URL.trim())) {
    return normalizeCanonicalOrigin(process.env.APP_URL.trim());
  }
  return normalizeCanonicalOrigin("http://localhost:3000");
}
function getCanonicalRedirectUrl(req) {
  if (req.method !== "GET" && req.method !== "HEAD") return null;
  const pathname = req.path;
  if (pathname.startsWith("/api") || pathname.startsWith("/assets") || pathname.startsWith("/src/") || pathname === "/sitemap.xml" || pathname === "/robots.txt") {
    return null;
  }
  const origin = resolveRequestOrigin(req);
  const canonicalHost = process.env.CANONICAL_HOST?.trim().toLowerCase() || "";
  const forwardedHost = (req.get("x-forwarded-host") || req.get("host") || "").split(",")[0].trim().toLowerCase();
  const isLocal = forwardedHost.startsWith("localhost") || forwardedHost.startsWith("127.0.0.1") || !forwardedHost;
  const isVercelPreview = forwardedHost.endsWith(".vercel.app");
  let targetHostOrigin = origin;
  let hostRedirectNeeded = false;
  if (canonicalHost && !isLocal && !isVercelPreview && forwardedHost && forwardedHost !== canonicalHost) {
    targetHostOrigin = normalizeCanonicalOrigin(`https://${canonicalHost}`);
    hostRedirectNeeded = true;
  }
  let nextPath = pathname;
  let pathRedirectNeeded = false;
  if (nextPath.length > 1 && nextPath.endsWith("/")) {
    nextPath = nextPath.replace(/\/+$/, "") || "/";
    pathRedirectNeeded = true;
  }
  const lower = nextPath.toLowerCase();
  if (lower === "/home" || lower === "/index.html") {
    nextPath = "/";
    pathRedirectNeeded = true;
  } else if (lower.startsWith("/products/")) {
    const slug = nextPath.slice("/products/".length);
    if (slug) {
      nextPath = `/product/${slug}`;
      pathRedirectNeeded = true;
    }
  } else if (lower.startsWith("/collections/")) {
    const rawSlug = decodeURIComponent(nextPath.slice("/collections/".length)).toLowerCase();
    const mapped = CATEGORY_TO_COLLECTION_SLUG[rawSlug];
    if (mapped && mapped !== rawSlug) {
      nextPath = `/collections/${mapped}`;
      pathRedirectNeeded = true;
    }
  } else if (lower === "/shop" && typeof req.query.category === "string" && req.query.category.trim()) {
    const slug = resolveCollectionSlugFromCategory(req.query.category);
    return `${origin}/collections/${encodeURIComponent(slug)}`;
  }
  if (!hostRedirectNeeded && !pathRedirectNeeded) {
    return null;
  }
  const queryIndex = req.originalUrl.indexOf("?");
  const qs = queryIndex >= 0 ? req.originalUrl.slice(queryIndex) : "";
  return `${hostRedirectNeeded ? targetHostOrigin : origin}${nextPath}${qs}`;
}
function parseServerPageRoute(rawPathname, query) {
  const cleanPath = rawPathname.replace(/\/+$/, "") || "/";
  const lower = cleanPath.toLowerCase();
  const hasQueryFilter = Boolean(typeof query.q === "string" && query.q.trim()) || Boolean(typeof query.wishlist === "string" && query.wishlist.trim()) || Boolean(typeof query.sort === "string" && query.sort.trim());
  if (lower === "/") {
    return { route: { page: "home" }, hasNonIndexableQuery: false };
  }
  if (lower === "/shop") {
    const wishlistOnly = query.wishlist === "1" || query.wishlist === "true";
    return {
      route: { page: "shop", category: "all", collection: "all", wishlistOnly },
      hasNonIndexableQuery: hasQueryFilter || wishlistOnly
    };
  }
  if (lower === "/new") {
    return {
      route: { page: "shop", category: "all", collection: "all", newOnly: true },
      hasNonIndexableQuery: hasQueryFilter
    };
  }
  if (lower === "/collections") {
    return { route: { page: "collections" }, hasNonIndexableQuery: hasQueryFilter };
  }
  if (lower.startsWith("/collections/")) {
    const slug = decodeURIComponent(cleanPath.slice("/collections/".length)).toLowerCase();
    const meta = findCollectionLandingMeta(slug);
    if (meta) {
      return {
        route: {
          page: "shop",
          category: meta.filterType === "category" ? meta.filterId : "all",
          collection: meta.filterType === "collection" ? meta.filterId : "all"
        },
        hasNonIndexableQuery: hasQueryFilter
      };
    }
    return {
      route: {
        page: "shop",
        category: "all",
        collection: slug
      },
      hasNonIndexableQuery: hasQueryFilter
    };
  }
  if (lower.startsWith("/product/")) {
    const slug = decodeURIComponent(cleanPath.slice("/product/".length));
    if (slug) {
      return { route: { page: "product", productId: slug }, hasNonIndexableQuery: false };
    }
  }
  if (lower === "/about") {
    return { route: { page: "about" }, hasNonIndexableQuery: false };
  }
  if (lower === "/contact") {
    return { route: { page: "contact" }, hasNonIndexableQuery: false };
  }
  if (lower === "/checkout") {
    return { route: { page: "checkout" }, hasNonIndexableQuery: true };
  }
  if (lower === "/admin" || lower.startsWith("/admin/")) {
    const sub = lower.startsWith("/admin/") ? lower.slice("/admin/".length) : "dashboard";
    return {
      route: { page: "admin", section: sub },
      hasNonIndexableQuery: true
    };
  }
  return {
    route: { page: "not-found", attemptedPath: cleanPath },
    hasNonIndexableQuery: true
  };
}
function generateRobotsTxt(origin) {
  const cleanOrigin = normalizeCanonicalOrigin(origin);
  return [
    "User-agent: *",
    "Allow: /",
    "Disallow: /admin/",
    "Disallow: /admin",
    "Disallow: /api/",
    "Disallow: /checkout",
    "",
    `Sitemap: ${cleanOrigin}/sitemap.xml`,
    ""
  ].join("\n");
}
async function generateSitemapXml(origin, store) {
  const cleanOrigin = normalizeCanonicalOrigin(origin);
  const [products, categories, collections] = await Promise.all([
    store.listProducts(false),
    store.listCategories(false),
    store.listCollections(false)
  ]);
  const publishedProducts = products.filter((p) => p.published !== false);
  const seenLocs = /* @__PURE__ */ new Set();
  const entries = [];
  const pushEntry = (entry) => {
    if (seenLocs.has(entry.loc)) return;
    seenLocs.add(entry.loc);
    entries.push(entry);
  };
  pushEntry({ loc: `${cleanOrigin}/`, changefreq: "weekly", priority: "1.0" });
  pushEntry({ loc: `${cleanOrigin}/shop`, changefreq: "daily", priority: "0.9" });
  pushEntry({ loc: `${cleanOrigin}/collections`, changefreq: "weekly", priority: "0.9" });
  if (publishedProducts.some((p) => p.isNewArrival)) {
    pushEntry({ loc: `${cleanOrigin}/new`, changefreq: "weekly", priority: "0.8" });
  }
  pushEntry({ loc: `${cleanOrigin}/about`, changefreq: "monthly", priority: "0.7" });
  pushEntry({ loc: `${cleanOrigin}/contact`, changefreq: "monthly", priority: "0.7" });
  for (const colMeta of CANONICAL_COLLECTION_SLUGS) {
    const count = publishedProducts.filter(
      (p) => colMeta.filterType === "collection" ? p.collection === colMeta.filterId : p.category === colMeta.filterId
    ).length;
    if (count > 0) {
      pushEntry({
        loc: `${cleanOrigin}/collections/${encodeURIComponent(colMeta.slug)}`,
        changefreq: "weekly",
        priority: "0.8"
      });
    }
  }
  for (const col of collections) {
    if (col.visible === false) continue;
    const slug = col.slug || col.id;
    const count = publishedProducts.filter((p) => p.collection === col.id).length;
    if (count > 0) {
      pushEntry({
        loc: `${cleanOrigin}/collections/${encodeURIComponent(slug)}`,
        changefreq: "weekly",
        priority: "0.8"
      });
    }
  }
  for (const cat of categories) {
    if (cat.visible === false) continue;
    const count = publishedProducts.filter((p) => p.category === cat.id).length;
    if (count > 0) {
      const slug = resolveCollectionSlugFromCategory(cat.id);
      pushEntry({
        loc: `${cleanOrigin}/collections/${encodeURIComponent(slug)}`,
        changefreq: "weekly",
        priority: "0.8"
      });
    }
  }
  for (const product of publishedProducts) {
    const slug = product.slug || product.id;
    let lastmod;
    if (product.createdAt) {
      const d = new Date(product.createdAt);
      if (!Number.isNaN(d.getTime())) {
        lastmod = d.toISOString().split("T")[0];
      }
    }
    pushEntry({
      loc: `${cleanOrigin}/product/${encodeURIComponent(slug)}`,
      lastmod,
      changefreq: "weekly",
      priority: "0.85"
    });
  }
  const urlNodes = entries.map((e) => {
    const lines = [`  <url>`, `    <loc>${escapeXml(e.loc)}</loc>`];
    if (e.lastmod) lines.push(`    <lastmod>${escapeXml(e.lastmod)}</lastmod>`);
    if (e.changefreq) lines.push(`    <changefreq>${escapeXml(e.changefreq)}</changefreq>`);
    if (e.priority) lines.push(`    <priority>${escapeXml(e.priority)}</priority>`);
    lines.push(`  </url>`);
    return lines.join("\n");
  }).join("\n");
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urlNodes,
    "</urlset>",
    ""
  ].join("\n");
}
function buildSeoHeadBlock(descriptor) {
  const tags = [
    `<title>${escapeHtml(descriptor.title)}</title>`,
    `<meta name="description" content="${escapeHtml(descriptor.description)}" />`,
    `<meta name="robots" content="${escapeHtml(descriptor.robots)}" />`,
    `<link rel="canonical" href="${escapeHtml(descriptor.canonicalUrl)}" />`,
    `<meta property="og:site_name" content="FIZAH.KNITS" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:type" content="${escapeHtml(descriptor.ogType)}" />`,
    `<meta property="og:title" content="${escapeHtml(descriptor.ogTitle)}" />`,
    `<meta property="og:description" content="${escapeHtml(descriptor.ogDescription)}" />`,
    `<meta property="og:url" content="${escapeHtml(descriptor.ogUrl)}" />`,
    `<meta property="og:image" content="${escapeHtml(descriptor.ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(descriptor.ogTitle)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(descriptor.ogDescription)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(descriptor.ogImage)}" />`
  ];
  if (descriptor.ogType === "product") {
    if (descriptor.priceAmount) {
      tags.push(
        `<meta property="product:price:amount" content="${escapeHtml(descriptor.priceAmount)}" />`
      );
    }
    if (descriptor.priceCurrency) {
      tags.push(
        `<meta property="product:price:currency" content="${escapeHtml(descriptor.priceCurrency)}" />`
      );
    }
    if (descriptor.availability) {
      tags.push(
        `<meta property="product:availability" content="${escapeHtml(descriptor.availability)}" />`
      );
    }
  }
  for (const schema of descriptor.jsonLd) {
    const safeJson = JSON.stringify(schema).replace(/<\/script>/gi, "<\\/script>");
    tags.push(
      `<script type="application/ld+json" data-fizah-seo="jsonld">${safeJson}</script>`
    );
  }
  return tags.join("\n    ");
}
function buildSemanticSsrBody(route, products, categories, collections, settings) {
  const published = products.filter((p) => p.published !== false);
  const brand = escapeHtml(settings?.brandName || STORE_CONFIG.brandName);
  const waDisplay = escapeHtml(
    settings?.whatsappDisplayNumber || STORE_CONFIG.whatsappDisplayNumber
  );
  const waNum = escapeHtml(
    (settings?.whatsappBusinessNumber || STORE_CONFIG.whatsappBusinessNumber).replace(/[^\d]/g, "")
  );
  const igUrl = escapeHtml(settings?.instagramUrl || STORE_CONFIG.instagramUrl);
  const navLinks = `
    <header style="padding:16px;border-bottom:1px solid #EBDCE1;">
      <a href="/"><strong>${brand}</strong></a>
      <nav aria-label="Primary">
        <a href="/">Home</a> |
        <a href="/shop">Shop</a> |
        <a href="/collections">Collections</a> |
        <a href="/new">New Arrivals</a> |
        <a href="/about">About Us</a> |
        <a href="/contact">Contact</a>
      </nav>
    </header>
  `;
  let mainContent = "";
  if (route.page === "home") {
    const featured = published.slice(0, 8);
    mainContent = `
      <main>
        <h1>Little Stitches, Big Warmth \u2014 ${brand}</h1>
        <p>Handcrafted crochet bags, crochet sweaters, everlasting crochet flowers, gloves, plushies, and custom crochet products stitched slowly with love.</p>
        <section>
          <h2>Explore Crochet Collections</h2>
          <ul>
            ${CANONICAL_COLLECTION_SLUGS.map(
      (c) => `<li><a href="/collections/${escapeHtml(c.slug)}">${escapeHtml(c.h1)}</a></li>`
    ).join("\n")}
          </ul>
        </section>
        <section>
          <h2>Featured Handmade Crochet Pieces</h2>
          <ul>
            ${featured.map(
      (p) => `<li><a href="/product/${escapeHtml(p.slug || p.id)}">${escapeHtml(
        p.name
      )}</a> \u2014 ${escapeHtml(formatPKR(getEffectiveProductPrice(p)))}</li>`
    ).join("\n")}
          </ul>
        </section>
      </main>
    `;
  } else if (route.page === "collections") {
    mainContent = `
      <main>
        <h1>Fizah Crochet Collections &amp; Handmade Designs</h1>
        <p>Explore curated handmade crochet products across crochet fashion, sweaters, clothing, bags, accessories, gloves, flowers, plushies, and home decor.</p>
        <ul>
          ${CANONICAL_COLLECTION_SLUGS.map(
      (c) => `<li><a href="/collections/${escapeHtml(c.slug)}">${escapeHtml(c.h1)}</a> \u2014 ${escapeHtml(
        c.description
      )}</li>`
    ).join("\n")}
        </ul>
      </main>
    `;
  } else if (route.page === "shop") {
    const activeSlug = route.collection && route.collection !== "all" ? route.collection : route.category && route.category !== "all" ? resolveCollectionSlugFromCategory(route.category) : "";
    const meta = activeSlug ? findCollectionLandingMeta(activeSlug, categories, collections) : null;
    const list = published.filter((p) => {
      if (route.newOnly && !p.isNewArrival) return false;
      if (meta?.filterType === "collection" && p.collection !== meta.filterId) return false;
      if (meta?.filterType === "category" && p.category !== meta.filterId) return false;
      if (!meta && route.collection && route.collection !== "all" && p.collection !== route.collection) {
        return false;
      }
      return true;
    });
    const heading = route.newOnly ? "New Arrivals \u2014 Latest Fizah Crochet Designs" : meta ? meta.h1 : "Shop Handmade Crochet Products";
    const intro = route.newOnly ? "Discover the newest small-batch crochet pieces fresh off the hook at FIZAH.KNITS." : meta ? meta.intro : "Browse every handmade crochet bag, cardigan, sweater, flower bouquet, glove pair, plushie, and home decor creation at the Fizah store.";
    mainContent = `
      <main>
        <h1>${escapeHtml(heading)}</h1>
        <p>${escapeHtml(intro)}</p>
        <ul>
          ${list.map(
      (p) => `<li><a href="/product/${escapeHtml(p.slug || p.id)}">${escapeHtml(
        p.name
      )}</a> \u2014 ${escapeHtml(formatPKR(getEffectiveProductPrice(p)))} (${escapeHtml(
        p.categoryLabel
      )})</li>`
    ).join("\n")}
        </ul>
      </main>
    `;
  } else if (route.page === "product") {
    const product = published.find(
      (p) => p.slug === route.productId || p.id === route.productId
    );
    if (product) {
      const colSlug = product.collection || resolveCollectionSlugFromCategory(product.category);
      mainContent = `
        <main>
          <nav aria-label="Breadcrumb">
            <a href="/">Home</a> / <a href="/shop">Shop</a> /
            <a href="/collections/${escapeHtml(colSlug)}">${escapeHtml(
        product.collectionLabel || product.categoryLabel
      )}</a> /
            <span>${escapeHtml(product.name)}</span>
          </nav>
          <h1>${escapeHtml(product.name)}</h1>
          <p>${escapeHtml(formatPKR(getEffectiveProductPrice(product)))}</p>
          <p>${escapeHtml(product.description)}</p>
          <p>Yarn &amp; Craft: ${escapeHtml(product.yarnMaterial)}. Preparation Time: ${escapeHtml(
        product.preparationTime
      )}.</p>
        </main>
      `;
    } else {
      mainContent = `
        <main>
          <h1>Product Not Found</h1>
          <p>We could not find that handmade crochet creation. <a href="/shop">Browse the Fizah store</a>.</p>
        </main>
      `;
    }
  } else if (route.page === "about") {
    mainContent = `
      <main>
        <h1>About ${brand} \u2014 Handmade Crochet Boutique</h1>
        <p>${brand} began around a sunlit wooden table with pastel yarn and a single crochet hook\u2014creating handmade crochet clothing, crochet bags, sweaters, and everlasting flower bouquets one stitch at a time.</p>
        <p><a href="/shop">Explore our handmade catalogue</a> or <a href="/contact">request a custom crochet order</a>.</p>
      </main>
    `;
  } else if (route.page === "contact") {
    mainContent = `
      <main>
        <h1>Contact ${brand} \u2014 Custom Crochet Orders &amp; Store Support</h1>
        <p>Reach out to the Fizah store on WhatsApp (${waDisplay}) or Instagram (<a href="${igUrl}">${igUrl}</a>) for custom crochet orders, bespoke shades, sizing, and delivery support across Pakistan.</p>
        <p><a href="https://wa.me/${waNum}">Chat on WhatsApp</a></p>
      </main>
    `;
  } else if (route.page === "checkout" || route.page === "admin") {
    mainContent = `<main><h1>${brand}</h1></main>`;
  } else {
    mainContent = `
      <main>
        <h1>Page Not Found</h1>
        <p>The page you requested could not be found. <a href="/">Return Home</a> or <a href="/shop">Browse All Products</a>.</p>
      </main>
    `;
  }
  return `<div data-ssr-fallback="true" style="max-width:72rem;margin:0 auto;padding:16px;font-family:sans-serif;color:#30262B;">${navLinks}${mainContent}</div>`;
}
function injectSeoIntoHtml(templateHtml, descriptor, route, products, categories, collections, settings) {
  const headTags = buildSeoHeadBlock(descriptor);
  let html = templateHtml.replace(
    /<!--\s*SEO_META_START\s*-->[\s\S]*?<!--\s*SEO_META_END\s*-->/,
    `<!-- SEO_META_START -->
    ${headTags}
    <!-- SEO_META_END -->`
  );
  const ssrBody = buildSemanticSsrBody(route, products, categories, collections, settings);
  html = html.replace(
    /<!--\s*SEO_SSR_START\s*-->[\s\S]*?<!--\s*SEO_SSR_END\s*-->/,
    `<!-- SEO_SSR_START -->${ssrBody}<!-- SEO_SSR_END -->`
  );
  return html;
}
function resolveHtmlTemplatePath() {
  const candidates = [
    path.resolve(process.cwd(), "api/_lib/index.html"),
    path.resolve(process.cwd(), "dist/index.html"),
    path.resolve(process.cwd(), "index.html")
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  return candidates[candidates.length - 1];
}
async function renderSeoPageHtml(req, store, templateOverride) {
  const origin = resolveRequestOrigin(req);
  const { route, hasNonIndexableQuery } = parseServerPageRoute(
    req.path,
    req.query
  );
  const [products, categories, collections, settings] = await Promise.all([
    store.listProducts(false),
    store.listCategories(false),
    store.listCollections(false),
    store.getSettings()
  ]);
  let productReviews = [];
  if (route.page === "product") {
    const matched = products.find(
      (p) => p.published !== false && (p.slug === route.productId || p.id === route.productId)
    );
    if (matched) {
      productReviews = await store.listReviewsForProduct(matched.id);
    }
  }
  const descriptor = buildSeoDescriptor({
    origin,
    route,
    products,
    categories,
    collections,
    settings,
    productReviews,
    hasNonIndexableQuery
  });
  const templateHtml = templateOverride ?? fs.readFileSync(resolveHtmlTemplatePath(), "utf8");
  const html = injectSeoIntoHtml(
    templateHtml,
    descriptor,
    route,
    products,
    categories,
    collections,
    settings
  );
  return { html, descriptor };
}

// server/createApp.ts
var VALID_ORDER_STATUSES = [
  "PENDING_CONFIRMATION",
  "PENDING",
  "CONFIRMED",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
  "REFUNDED"
];
var VALID_PAYMENT_STATUSES = [
  "UNPAID",
  "PENDING_VERIFICATION",
  "PAID",
  "REFUNDED"
];
var VALID_INQUIRY_STATUSES = ["New", "Replied", "Archived"];
var VALID_REVIEW_STATUSES = ["PENDING", "APPROVED", "HIDDEN"];
var VALID_CUSTOM_ORDER_STATUSES = [
  "PENDING",
  "QUOTED",
  "ACCEPTED",
  "IN_CRAFTING",
  "COMPLETED",
  "REJECTED"
];
var upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
    // 5MB
    files: 5
  }
});
async function initializeStore() {
  const mongoUri = process.env.MONGODB_URI?.trim().replace(/^["']+|["']+$/g, "");
  if (mongoUri) {
    try {
      const mongoStore = await MongoStore.connectAndInit(mongoUri);
      console.log("FIZAH.KNITS database connected: MongoDB Atlas (Mongoose)");
      return mongoStore;
    } catch (err) {
      console.error("MongoDB connection error:", err instanceof Error ? err.message : err);
      throw err;
    }
  }
  const { SqliteStore: SqliteStore2 } = await Promise.resolve().then(() => (init_sqliteStore(), sqliteStore_exports));
  const sqliteStore = new SqliteStore2();
  console.log("FIZAH.KNITS database active: Local SQLite fallback (set MONGODB_URI for MongoDB Atlas)");
  return sqliteStore;
}
var DEFAULT_ADMIN_EMAIL = "fizah14@gmail.com";
function normalizeEnvEmail(raw) {
  return (raw || DEFAULT_ADMIN_EMAIL).trim().replace(/^["']+|["']+$/g, "").toLowerCase();
}
function getEnvAdminConfig() {
  const rawPassword = process.env.ADMIN_INITIAL_PASSWORD ?? process.env.ADMIN_PASSWORD;
  if (!rawPassword || !rawPassword.trim()) return null;
  const cleanEmail = normalizeEnvEmail(process.env.ADMIN_EMAIL);
  const cleanPassword = rawPassword.trim().replace(/^["'](.*)["']$/, "$1");
  if (!cleanEmail || !cleanPassword) return null;
  return { email: cleanEmail, password: cleanPassword };
}
async function seedInitialAdminFromEnv(store) {
  const envAdmin = getEnvAdminConfig();
  if (!envAdmin) return;
  const existingAdmin = await store.getAdminByEmail(envAdmin.email);
  if (existingAdmin) {
    const matchesEnvPassword = await verifyPassword(envAdmin.password, existingAdmin.passwordHash);
    if (!matchesEnvPassword || existingAdmin.mustChangePassword || existingAdmin.lockedUntil) {
      const passwordHash2 = await hashPassword(envAdmin.password);
      await store.updateAdminPassword(existingAdmin.id, passwordHash2, false);
      console.log(`Studio admin credentials synchronized from environment (${envAdmin.email}).`);
    }
    return;
  }
  const passwordHash = await hashPassword(envAdmin.password);
  await store.createInitialAdmin({
    email: envAdmin.email,
    name: "Fizah Studio Admin",
    passwordHash,
    mustChangePassword: false
  });
  console.log(`Studio admin provisioned from environment (${envAdmin.email}).`);
}
function getAllowedHostSet(req) {
  const allowed = /* @__PURE__ */ new Set();
  const host = req.get("host");
  const forwardedHost = req.get("x-forwarded-host");
  if (host) allowed.add(host.toLowerCase());
  if (forwardedHost) {
    forwardedHost.split(",").forEach((h) => allowed.add(h.trim().toLowerCase()));
  }
  const vercelHosts = [
    process.env.VERCEL_URL,
    process.env.VERCEL_BRANCH_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL
  ].filter(Boolean);
  for (const vh of vercelHosts) {
    allowed.add(vh.trim().toLowerCase());
  }
  const envUrls = [process.env.APP_URL, process.env.CLIENT_ORIGIN].filter(Boolean);
  for (const raw of envUrls) {
    try {
      allowed.add(new URL(raw).host.toLowerCase());
    } catch {
    }
  }
  return allowed;
}
function verifyMutationOrigin(req) {
  if (["GET", "HEAD", "OPTIONS"].includes(req.method.toUpperCase())) return true;
  if (req.headers["x-requested-with"] === "XMLHttpRequest") return true;
  const origin = req.get("origin");
  const allowedHosts = getAllowedHostSet(req);
  if (origin) {
    try {
      return allowedHosts.has(new URL(origin).host.toLowerCase());
    } catch {
      return false;
    }
  }
  const referer = req.get("referer");
  if (referer) {
    try {
      return allowedHosts.has(new URL(referer).host.toLowerCase());
    } catch {
      return false;
    }
  }
  return true;
}
function parseDateParam(raw, endOfDay = false) {
  if (typeof raw !== "string" || !raw.trim()) return void 0;
  const d = new Date(raw.trim());
  if (Number.isNaN(d.getTime())) return void 0;
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw.trim()) && endOfDay) {
    d.setUTCHours(23, 59, 59, 999);
  }
  return d;
}
async function createApiApp(options = {}) {
  const store = await initializeStore();
  await seedInitialAdminFromEnv(store);
  const sessionSecretSource = process.env.SESSION_SECRET?.trim() || await store.getOrCreateSessionSecret();
  const sessionSecret = crypto5.createHash("sha256").update(sessionSecretSource).digest();
  const app = express();
  app.locals.store = store;
  app.locals.renderSeoPage = (req, templateOverride) => renderSeoPageHtml(req, store, templateOverride);
  app.set("trust proxy", 1);
  app.disable("x-powered-by");
  app.use(
    helmet({
      contentSecurityPolicy: false,
      xFrameOptions: false,
      crossOriginResourcePolicy: false,
      crossOriginEmbedderPolicy: false
    })
  );
  app.use((req, res, next) => {
    const allowedHosts = getAllowedHostSet(req);
    cors({
      origin(origin, callback) {
        if (!origin) {
          callback(null, true);
          return;
        }
        try {
          const parsedHost = new URL(origin).host.toLowerCase();
          if (allowedHosts.has(parsedHost) || parsedHost.startsWith("localhost:") || parsedHost.startsWith("127.0.0.1:")) {
            callback(null, true);
            return;
          }
        } catch {
        }
        callback(new Error("Origin not allowed by CORS policy."));
      },
      credentials: true
    })(req, res, next);
  });
  app.use(express.json({ limit: "2mb" }));
  app.use((req, _res, next) => {
    if (req.body && typeof req.body === "object") {
      req.body = sanitizeNoSqlPayload(req.body);
    }
    if (req.query && typeof req.query === "object") {
      const cleaned = sanitizeNoSqlPayload(req.query);
      for (const k of Object.keys(req.query)) {
        if (!(k in cleaned)) {
          delete req.query[k];
        }
      }
    }
    next();
  });
  const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1e3,
    max: 500,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many requests. Please slow down and try again shortly." }
  });
  const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1e3,
    max: 5,
    skipSuccessfulRequests: true,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      error: "Too many failed sign-in attempts. Please wait 15 minutes before trying again."
    }
  });
  const resetLimiter = rateLimit({
    windowMs: 60 * 60 * 1e3,
    max: 3,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many password reset requests. Please try again in an hour." }
  });
  const formLimiter = rateLimit({
    windowMs: 15 * 60 * 1e3,
    max: 25,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many submissions. Please wait a few minutes." }
  });
  const strictSubmissionLimiter = rateLimit({
    windowMs: 15 * 60 * 1e3,
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      error: "Too many order or contact submissions from your network. Please wait 15 minutes before trying again."
    }
  });
  app.use("/api", (_req, res, next) => {
    res.setHeader("X-Robots-Tag", "noindex, nofollow");
    next();
  });
  app.use("/api", apiLimiter);
  app.get(["/robots.txt", "/api/robots.txt"], (req, res) => {
    const origin = resolveRequestOrigin(req);
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
    res.removeHeader("X-Robots-Tag");
    res.send(generateRobotsTxt(origin));
  });
  app.get(["/sitemap.xml", "/api/sitemap.xml"], async (req, res, next) => {
    try {
      const origin = resolveRequestOrigin(req);
      const xml = await generateSitemapXml(origin, store);
      res.setHeader("Content-Type", "application/xml; charset=utf-8");
      res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
      res.removeHeader("X-Robots-Tag");
      res.send(xml);
    } catch (err) {
      next(err);
    }
  });
  app.use((req, res, next) => {
    const redirectTarget = getCanonicalRedirectUrl(req);
    if (redirectTarget) {
      res.redirect(301, redirectTarget);
      return;
    }
    next();
  });
  async function requireAdminAuth(req, res, next) {
    if (!verifyMutationOrigin(req)) {
      res.status(403).json({ error: "Cross-origin mutation blocked." });
      return;
    }
    const token = extractSessionTokenFromRequest(req);
    if (!token) {
      res.status(401).json({ error: "Authentication required. Please sign in." });
      return;
    }
    const payload = verifySessionToken(token, sessionSecret);
    if (!payload) {
      clearAuthCookie(res);
      res.status(401).json({ error: "Session expired or invalid. Please sign in again." });
      return;
    }
    if (payload.role !== "ADMIN") {
      res.status(403).json({ error: "Insufficient permissions." });
      return;
    }
    const sessionActive = await store.isSessionActive(payload.sid);
    if (!sessionActive) {
      clearAuthCookie(res);
      res.status(401).json({ error: "Session has been revoked. Please sign in again." });
      return;
    }
    const admin = await store.getAdminById(payload.sub);
    if (!admin) {
      clearAuthCookie(res);
      res.status(401).json({ error: "Admin account not found." });
      return;
    }
    req.sessionId = payload.sid;
    req.adminUser = {
      id: admin.id,
      email: admin.email,
      name: admin.name,
      role: "ADMIN",
      mustChangePassword: admin.mustChangePassword,
      lastLoginAt: admin.lastLoginAt
    };
    next();
  }
  function requirePasswordUpdated(req, res, next) {
    if (req.adminUser?.mustChangePassword) {
      res.status(403).json({
        error: "Please update your temporary initial password before managing the store.",
        mustChangePassword: true
      });
      return;
    }
    next();
  }
  app.get("/api/health", (_req, res) => {
    res.json({
      ok: true,
      brand: "FIZAH.KNITS",
      databaseEngine: store.engine,
      cloudinaryConfigured: isCloudinaryConfigured()
    });
  });
  app.get("/api/storefront", async (_req, res, next) => {
    try {
      const [products, categories, collections, settings, reviews] = await Promise.all([
        store.listProducts(false),
        store.listCategories(false),
        store.listCollections(false),
        store.getSettings(),
        store.listReviews("APPROVED")
      ]);
      res.setHeader("Cache-Control", "no-store");
      res.json({ products, categories, collections, settings, reviews });
    } catch (err) {
      next(err);
    }
  });
  app.get("/api/products", async (_req, res, next) => {
    try {
      const products = await store.listProducts(false);
      res.json({ products });
    } catch (err) {
      next(err);
    }
  });
  app.get("/api/products/:id", async (req, res, next) => {
    try {
      const product = await store.getProductById(String(req.params.id || ""));
      if (!product || product.published === false) {
        res.status(404).json({ error: "Product not found." });
        return;
      }
      const reviews = await store.listReviewsForProduct(product.id);
      res.json({ product, reviews });
    } catch (err) {
      next(err);
    }
  });
  app.get("/api/categories", async (_req, res, next) => {
    try {
      const categories = await store.listCategories(false);
      res.json({ categories });
    } catch (err) {
      next(err);
    }
  });
  app.get("/api/collections", async (_req, res, next) => {
    try {
      const collections = await store.listCollections(false);
      res.json({ collections });
    } catch (err) {
      next(err);
    }
  });
  app.get("/api/reviews", async (req, res, next) => {
    try {
      const productId = typeof req.query.productId === "string" ? req.query.productId.trim() : "";
      const reviews = productId ? await store.listReviewsForProduct(productId) : await store.listReviews("APPROVED");
      res.json({ reviews });
    } catch (err) {
      next(err);
    }
  });
  app.post("/api/reviews", formLimiter, async (req, res, next) => {
    try {
      const b = req.body;
      const productId = String(b.productId || "").trim();
      const customerName = String(b.customerName || "").trim();
      const customerEmail = String(b.customerEmail || "").trim();
      const city = String(b.city || "").trim() || "Pakistan";
      const rating = Number(b.rating);
      const comment = String(b.comment || "").trim();
      if (!productId || !customerName || !Number.isFinite(rating) || rating < 1 || rating > 5 || comment.length < 8) {
        res.status(400).json({
          error: "Please enter your name, a 1\u20135 star rating, and at least 8 characters in your review."
        });
        return;
      }
      const review = await store.createReview({
        productId,
        customerName,
        customerEmail,
        city,
        rating,
        comment
      });
      res.status(201).json({ review });
    } catch (err) {
      res.status(400).json({ error: err instanceof Error ? err.message : "Unable to submit review." });
      void next;
    }
  });
  app.post("/api/coupons/validate", async (req, res, next) => {
    try {
      const b = req.body;
      const code = String(b.code || "").trim();
      const subtotal = Math.max(0, Number(b.subtotal) || 0);
      if (!code) {
        res.status(400).json({ valid: false, discountAmount: 0, reason: "Please enter a coupon code." });
        return;
      }
      const result = await store.validateCoupon(code, subtotal);
      res.json(result);
    } catch (err) {
      next(err);
    }
  });
  app.post("/api/orders/preview", async (req, res, next) => {
    try {
      const settings = await store.getSettings();
      const body = req.body;
      const rawItems = Array.isArray(body.items) ? body.items : [];
      const resolvedItems = [];
      const stockWarnings = [];
      let subtotal = 0;
      for (const reqItem of rawItems) {
        const product = await store.getProductById(String(reqItem.productId || "").trim());
        const quantity = Math.max(1, Math.min(20, Math.round(Number(reqItem.quantity) || 1)));
        if (!product || product.published === false) {
          stockWarnings.push(`"${String(reqItem.productId)}" is no longer available.`);
          continue;
        }
        const availableStock = product.stockQty ?? 12;
        const inStock = product.inStock !== false && availableStock >= quantity;
        if (!inStock) {
          stockWarnings.push(
            availableStock <= 0 ? `"${product.name}" is currently out of stock.` : `"${product.name}" only has ${availableStock} piece(s) remaining.`
          );
        }
        const unitPrice = getEffectiveProductPrice(product);
        const lineTotal = unitPrice * quantity;
        subtotal += lineTotal;
        resolvedItems.push({
          productId: product.id,
          name: product.name,
          selectedColor: String(reqItem.selectedColor || product.colors[0]?.name || "Pastel Pink"),
          selectedSize: String(reqItem.selectedSize || product.sizes?.[0] || "One Size"),
          quantity,
          unitPrice,
          lineTotal,
          inStock,
          availableStock
        });
      }
      let discountAmount = 0;
      let appliedCouponCode;
      if (typeof body.couponCode === "string" && body.couponCode.trim()) {
        const couponRes = await store.validateCoupon(body.couponCode.trim(), subtotal);
        if (couponRes.valid) {
          discountAmount = couponRes.discountAmount;
          appliedCouponCode = couponRes.coupon?.code;
        }
      }
      const afterDiscount = Math.max(0, subtotal - discountAmount);
      const city = String(body.city || "").trim();
      const deliveryFee = afterDiscount > 0 ? resolveDeliveryFee(settings, afterDiscount, city) : 0;
      const total = afterDiscount + deliveryFee;
      res.json({
        items: resolvedItems,
        subtotal,
        discountAmount,
        couponCode: appliedCouponCode,
        deliveryFee,
        total,
        stockWarnings,
        bankTransferAvailable: Boolean(
          settings.bankTransferEnabled && settings.bankAccountNumber?.trim()
        )
      });
    } catch (err) {
      next(err);
    }
  });
  app.post("/api/orders", strictSubmissionLimiter, async (req, res) => {
    try {
      const settings = await store.getSettings();
      if (!settings.storeAvailable) {
        res.status(503).json({
          error: "Our crochet studio is temporarily paused for new orders. Please reach us via WhatsApp."
        });
        return;
      }
      const body = req.body;
      const rawCustomer = body.customer || {};
      const customerInput = {
        fullName: String(rawCustomer.fullName || ""),
        phone: String(rawCustomer.primaryPhone ?? rawCustomer.phone ?? ""),
        primaryPhone: String(rawCustomer.primaryPhone ?? rawCustomer.phone ?? ""),
        whatsappPhone: String(rawCustomer.whatsappPhone || ""),
        sameAsPrimaryForWhatsapp: rawCustomer.sameAsPrimaryForWhatsapp !== false,
        contactPreference: rawCustomer.contactPreference === "Phone Call" || rawCustomer.contactPreference === "Email" || rawCustomer.contactPreference === "WhatsApp" ? rawCustomer.contactPreference : "WhatsApp",
        email: String(rawCustomer.email || ""),
        city: String(rawCustomer.city || ""),
        address: String(rawCustomer.deliveryAddress ?? rawCustomer.address ?? ""),
        deliveryAddress: String(rawCustomer.deliveryAddress ?? rawCustomer.address ?? ""),
        notes: String(rawCustomer.additionalInstructions ?? rawCustomer.notes ?? ""),
        additionalInstructions: String(rawCustomer.additionalInstructions ?? rawCustomer.notes ?? "")
      };
      const errors = validateCheckoutForm(customerInput);
      if (Object.keys(errors).length > 0) {
        res.status(400).json({
          error: "Please review the highlighted customer and delivery fields.",
          errors
        });
        return;
      }
      const customer = normalizeCheckoutDetails(customerInput);
      let paymentMethod = "Cash on Delivery";
      if (body.paymentMethod === "Bank Transfer") {
        if (!settings.bankTransferEnabled || !settings.bankAccountNumber?.trim()) {
          res.status(400).json({
            error: "Bank Transfer is not currently available. Please choose Cash on Delivery."
          });
          return;
        }
        paymentMethod = "Bank Transfer";
      } else if (body.paymentMethod === "WhatsApp Order") {
        paymentMethod = "WhatsApp Order";
      } else if (body.paymentMethod && body.paymentMethod !== "Cash on Delivery") {
        res.status(400).json({ error: "Selected payment method is not supported." });
        return;
      }
      const idempotencyKey = typeof body.idempotencyKey === "string" && body.idempotencyKey.trim() ? body.idempotencyKey.trim().slice(0, 128) : req.get("Idempotency-Key")?.trim().slice(0, 128) || void 0;
      const order = await store.createOrder({
        customer,
        items: Array.isArray(body.items) ? body.items : [],
        paymentMethod,
        couponCode: typeof body.couponCode === "string" ? body.couponCode.trim() : void 0,
        idempotencyKey
      });
      const emailResult = await sendOrderEmailNotifications(order, settings);
      res.status(201).json({
        order,
        emailNotificationSent: emailResult.customerEmailSent,
        adminEmailNotificationSent: emailResult.adminEmailSent,
        emailNotificationsConfigured: isEmailNotificationConfigured()
      });
    } catch (err) {
      res.status(400).json({
        error: err instanceof Error ? err.message : "Unable to place order."
      });
    }
  });
  app.get("/api/orders/track", async (req, res, next) => {
    try {
      const orderNumber = String(req.query.orderNumber || "").trim().toUpperCase();
      const email = normalizeEmail(String(req.query.email || ""));
      if (!orderNumber || !email) {
        res.status(400).json({ error: "Order number and email address are required." });
        return;
      }
      const order = await store.getOrderByNumber(orderNumber);
      if (!order || normalizeEmail(order.customer.email) !== email) {
        res.status(404).json({ error: "No matching order was found for that order number and email." });
        return;
      }
      res.json({
        order: {
          orderNumber: order.orderNumber,
          status: order.status,
          paymentMethod: order.paymentMethod,
          paymentStatus: order.paymentStatus,
          trackingNumber: order.trackingNumber,
          courierName: order.courierName,
          estimatedDelivery: order.estimatedDelivery,
          createdAt: order.createdAt,
          subtotal: order.subtotal,
          discountAmount: order.discountAmount,
          deliveryFee: order.deliveryFee,
          total: order.total,
          items: order.items
        }
      });
    } catch (err) {
      next(err);
    }
  });
  app.post("/api/custom-orders", strictSubmissionLimiter, async (req, res) => {
    try {
      const b = req.body;
      const customerName = String(b.customerName || "").trim();
      const phone = String(b.phone || "").trim();
      const email = normalizeEmail(String(b.email || ""));
      const productIdea = String(b.productIdea || "").trim();
      const preferredColor = String(b.preferredColor || "").trim();
      const preferredSize = String(b.preferredSize || "").trim();
      const budget = String(b.budget || "").trim();
      const instructions = String(b.instructions || "").trim();
      const referenceImageUrl = isValidImageUrl(b.referenceImageUrl) ? String(b.referenceImageUrl).trim() : void 0;
      if (!customerName || phone.length < 7 || !isValidEmailAddress(email) || !productIdea || instructions.length < 10) {
        res.status(400).json({
          error: "Please enter your name, contact phone, valid email, design idea, and at least 10 characters of notes."
        });
        return;
      }
      const created = await store.createCustomOrder({
        customerName,
        phone,
        email,
        productIdea,
        preferredColor: preferredColor || "Custom Pastel",
        preferredSize: preferredSize || "Standard",
        budget: budget || "Open",
        instructions,
        referenceImageUrl
      });
      res.status(201).json({ customOrder: created });
    } catch (err) {
      res.status(400).json({ error: err instanceof Error ? err.message : "Unable to submit custom order." });
    }
  });
  app.post("/api/inquiries", strictSubmissionLimiter, async (req, res, next) => {
    try {
      const body = req.body;
      const name = String(body.name || "").trim();
      const email = normalizeEmail(String(body.email || ""));
      const topic = String(body.topic || "Custom Crochet Order").trim();
      const message = String(body.message || "").trim();
      if (!name || !isValidEmailAddress(email) || message.length < 10) {
        res.status(400).json({
          error: "Please provide your name, a valid email address, and at least 10 characters in your message."
        });
        return;
      }
      const inquiry = await store.createInquiry({ name, email, topic, message });
      res.status(201).json({ inquiry });
    } catch (err) {
      next(err);
    }
  });
  app.get("/api/admin/auth/status", async (req, res, next) => {
    try {
      const count = await store.countAdmins();
      let authenticatedUser = null;
      const token = extractSessionTokenFromRequest(req);
      if (token) {
        const payload = verifySessionToken(token, sessionSecret);
        if (payload && payload.role === "ADMIN") {
          const active = await store.isSessionActive(payload.sid);
          if (active) {
            const admin = await store.getAdminById(payload.sub);
            if (admin) {
              authenticatedUser = {
                id: admin.id,
                email: admin.email,
                name: admin.name,
                role: "ADMIN",
                mustChangePassword: admin.mustChangePassword,
                lastLoginAt: admin.lastLoginAt
              };
            }
          }
        }
      }
      res.json({
        configured: count > 0,
        mode: count > 0 ? "login" : "setup",
        suggestedEmail: normalizeEnvEmail(process.env.ADMIN_EMAIL),
        authenticated: Boolean(authenticatedUser),
        user: authenticatedUser,
        databaseEngine: store.engine,
        cloudinaryConfigured: isCloudinaryConfigured(),
        redisConfigured: Boolean(process.env.REDIS_URL?.trim())
      });
    } catch (err) {
      next(err);
    }
  });
  app.post("/api/admin/setup", loginLimiter, async (req, res, next) => {
    try {
      if (!verifyMutationOrigin(req)) {
        res.status(403).json({ error: "Cross-origin request blocked." });
        return;
      }
      const existing = await store.countAdmins();
      if (existing > 0) {
        res.status(409).json({ error: "Admin account is already configured. Please sign in." });
        return;
      }
      const b = req.body;
      const email = String(b.email || "").trim().toLowerCase();
      const name = String(b.name || "Fizah Studio Admin").trim();
      const password = String(b.password || "");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        res.status(400).json({ error: "Please provide a valid admin email address." });
        return;
      }
      if (password.length < 8) {
        res.status(400).json({ error: "Please choose a password of at least 8 characters." });
        return;
      }
      const passwordHash = await hashPassword(password);
      const admin = await store.createInitialAdmin({
        email,
        name: name || "Fizah Studio Admin",
        passwordHash,
        mustChangePassword: false
      });
      const signed = signSessionToken(sessionSecret, {
        id: admin.id,
        email: admin.email,
        role: "ADMIN"
      }, false);
      await store.createSession({
        sessionId: signed.sessionId,
        adminId: admin.id,
        expiresAt: new Date(signed.expiresAt).toISOString(),
        rememberMe: false
      });
      await store.updateAdminLoginState(admin.id, {
        failedLoginAttempts: 0,
        lockedUntil: null,
        lastLoginAt: (/* @__PURE__ */ new Date()).toISOString()
      });
      await store.logActivity({
        adminId: admin.id,
        adminEmail: admin.email,
        action: "ADMIN_INITIAL_SETUP",
        ipAddress: req.ip
      });
      setAuthCookie(res, signed.token, signed.expiresAt);
      res.status(201).json({
        user: {
          id: admin.id,
          email: admin.email,
          name: admin.name,
          role: "ADMIN",
          mustChangePassword: false,
          lastLoginAt: (/* @__PURE__ */ new Date()).toISOString()
        }
      });
    } catch (err) {
      next(err);
    }
  });
  app.post("/api/admin/login", loginLimiter, async (req, res, next) => {
    try {
      if (!verifyMutationOrigin(req)) {
        res.status(403).json({ error: "Cross-origin request blocked." });
        return;
      }
      const b = req.body;
      const email = String(b.email || "").trim().toLowerCase();
      const password = String(b.password || "");
      const rememberMe = Boolean(b.rememberMe);
      if (!email || !password) {
        res.status(400).json({ error: "Email address and password are required." });
        return;
      }
      const envAdmin = getEnvAdminConfig();
      let admin = await store.getAdminByEmail(email);
      if (envAdmin && email === envAdmin.email && verifyConstantTimeString(password, envAdmin.password)) {
        if (!admin) {
          const passwordHash = await hashPassword(envAdmin.password);
          admin = await store.createInitialAdmin({
            email: envAdmin.email,
            name: "Fizah Studio Admin",
            passwordHash,
            mustChangePassword: false
          });
        } else {
          const matchesStored = await verifyPassword(password, admin.passwordHash);
          if (!matchesStored || admin.mustChangePassword || admin.lockedUntil) {
            const passwordHash = await hashPassword(envAdmin.password);
            await store.updateAdminPassword(admin.id, passwordHash, false);
            admin = await store.getAdminById(admin.id) || admin;
          }
        }
      } else {
        if (!admin) {
          res.status(401).json({ error: "Invalid email or password." });
          return;
        }
        if (admin.lockedUntil && new Date(admin.lockedUntil).getTime() > Date.now()) {
          res.status(423).json({
            error: "Account temporarily locked after repeated failed attempts. Please wait 15 minutes or reset your password."
          });
          return;
        }
        const valid = await verifyPassword(password, admin.passwordHash);
        if (!valid) {
          const nextAttempts = admin.failedLoginAttempts + 1;
          const lockTime = nextAttempts >= 5 ? new Date(Date.now() + 15 * 60 * 1e3).toISOString() : null;
          await store.updateAdminLoginState(admin.id, {
            failedLoginAttempts: nextAttempts,
            lockedUntil: lockTime
          });
          res.status(401).json({ error: "Invalid email or password." });
          return;
        }
      }
      const signed = signSessionToken(
        sessionSecret,
        { id: admin.id, email: admin.email, role: "ADMIN" },
        rememberMe
      );
      const nowIso = (/* @__PURE__ */ new Date()).toISOString();
      await store.createSession({
        sessionId: signed.sessionId,
        adminId: admin.id,
        expiresAt: new Date(signed.expiresAt).toISOString(),
        rememberMe
      });
      await store.updateAdminLoginState(admin.id, {
        failedLoginAttempts: 0,
        lockedUntil: null,
        lastLoginAt: nowIso
      });
      await store.logActivity({
        adminId: admin.id,
        adminEmail: admin.email,
        action: "ADMIN_LOGIN",
        ipAddress: req.ip
      });
      setAuthCookie(res, signed.token, signed.expiresAt);
      res.json({
        user: {
          id: admin.id,
          email: admin.email,
          name: admin.name,
          role: "ADMIN",
          mustChangePassword: admin.mustChangePassword,
          lastLoginAt: nowIso
        }
      });
    } catch (err) {
      next(err);
    }
  });
  app.post("/api/admin/logout", async (req, res, next) => {
    try {
      const token = extractSessionTokenFromRequest(req);
      if (token) {
        const payload = verifySessionToken(token, sessionSecret);
        if (payload) {
          await store.revokeSession(payload.sid);
          await store.logActivity({
            adminId: payload.sub,
            adminEmail: payload.email,
            action: "ADMIN_LOGOUT",
            ipAddress: req.ip
          });
        }
      }
      clearAuthCookie(res);
      res.json({ ok: true });
    } catch (err) {
      next(err);
    }
  });
  app.get("/api/admin/me", requireAdminAuth, (req, res) => {
    res.json({ user: req.adminUser });
  });
  app.post("/api/admin/change-password", requireAdminAuth, async (req, res, next) => {
    try {
      const b = req.body;
      const currentPassword = String(b.currentPassword || "");
      const newPassword = String(b.newPassword || "");
      if (newPassword.length < 8) {
        res.status(400).json({ error: "New password must be at least 8 characters long." });
        return;
      }
      const admin = await store.getAdminById(req.adminUser.id);
      if (!admin) {
        res.status(404).json({ error: "Admin account not found." });
        return;
      }
      const validCurrent = await verifyPassword(currentPassword, admin.passwordHash);
      if (!validCurrent) {
        res.status(401).json({ error: "Current password is incorrect." });
        return;
      }
      if (currentPassword === newPassword) {
        res.status(400).json({ error: "New password must be different from the current password." });
        return;
      }
      const newHash = await hashPassword(newPassword);
      await store.updateAdminPassword(admin.id, newHash, false);
      await store.revokeAllSessionsForAdmin(admin.id);
      const signed = signSessionToken(
        sessionSecret,
        { id: admin.id, email: admin.email, role: "ADMIN" },
        false
      );
      await store.createSession({
        sessionId: signed.sessionId,
        adminId: admin.id,
        expiresAt: new Date(signed.expiresAt).toISOString(),
        rememberMe: false
      });
      await store.logActivity({
        adminId: admin.id,
        adminEmail: admin.email,
        action: "CHANGE_PASSWORD",
        ipAddress: req.ip
      });
      setAuthCookie(res, signed.token, signed.expiresAt);
      res.json({
        ok: true,
        user: {
          ...req.adminUser,
          mustChangePassword: false
        }
      });
    } catch (err) {
      next(err);
    }
  });
  app.post("/api/admin/forgot-password", resetLimiter, async (req, res, next) => {
    try {
      const email = String(req.body?.email || "").trim().toLowerCase();
      if (!email) {
        res.status(400).json({ error: "Please enter your admin email address." });
        return;
      }
      const rawToken = crypto5.randomBytes(24).toString("hex");
      const tokenHash = hashOpaqueToken(rawToken);
      const expiresAt = new Date(Date.now() + 30 * 60 * 1e3).toISOString();
      const exists = await store.setAdminResetToken(email, tokenHash, expiresAt);
      if (exists) {
        console.log(`Password reset requested for ${email} (token issued, expires at ${expiresAt}).`);
      }
      res.json({
        ok: true,
        message: "If that email belongs to an active studio admin account, a password reset token has been generated."
      });
    } catch (err) {
      next(err);
    }
  });
  app.post("/api/admin/reset-password", resetLimiter, async (req, res, next) => {
    try {
      const b = req.body;
      const email = String(b.email || "").trim().toLowerCase();
      const token = String(b.token || "").trim();
      const newPassword = String(b.newPassword || "");
      if (!email || !token || newPassword.length < 8) {
        res.status(400).json({
          error: "Email, valid reset token, and a new password (min 8 chars) are required."
        });
        return;
      }
      const tokenHash = hashOpaqueToken(token);
      const newHash = await hashPassword(newPassword);
      const consumed = await store.consumeAdminResetToken(email, tokenHash, newHash);
      if (!consumed) {
        res.status(400).json({ error: "Invalid or expired reset token." });
        return;
      }
      res.json({ ok: true, message: "Password updated. Please sign in with your new password." });
    } catch (err) {
      next(err);
    }
  });
  app.get("/api/admin/dashboard", requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const fromDate = parseDateParam(req.query.from);
      const toDate = parseDateParam(req.query.to, true);
      const [analytics, products, categories, collections, orders, customers, coupons, reviews, customOrders, inquiries, inventoryLogs, mediaAssets, settings, activityLogs] = await Promise.all([
        store.getAnalyticsOverview(fromDate, toDate),
        store.listProducts(true),
        store.listCategories(true),
        store.listCollections(true),
        store.listOrders(),
        store.listCustomers(),
        store.listCoupons(),
        store.listReviews("ALL"),
        store.listCustomOrders(),
        store.listInquiries(),
        store.listInventoryTransactions(80),
        store.listMediaAssets(),
        store.getSettings(),
        store.listActivityLogs(80)
      ]);
      res.json({
        analytics,
        products,
        categories,
        collections,
        orders,
        customers,
        coupons,
        reviews,
        customOrders,
        inquiries,
        inventoryLogs,
        mediaAssets,
        settings,
        activityLogs,
        systemStatus: {
          databaseEngine: store.engine,
          cloudinaryConfigured: isCloudinaryConfigured(),
          redisConfigured: Boolean(process.env.REDIS_URL?.trim())
        }
      });
    } catch (err) {
      next(err);
    }
  });
  app.get("/api/admin/analytics/overview", requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const analytics = await store.getAnalyticsOverview(
        parseDateParam(req.query.from),
        parseDateParam(req.query.to, true)
      );
      res.json(analytics);
    } catch (err) {
      next(err);
    }
  });
  app.get("/api/admin/analytics/revenue", requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const analytics = await store.getAnalyticsOverview(
        parseDateParam(req.query.from),
        parseDateParam(req.query.to, true)
      );
      res.json({
        totalRevenue: analytics.totalRevenue,
        averageOrderValue: analytics.averageOrderValue,
        revenueOverTime: analytics.revenueOverTime,
        monthlyComparison: analytics.monthlyComparison
      });
    } catch (err) {
      next(err);
    }
  });
  app.get("/api/admin/analytics/products", requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const analytics = await store.getAnalyticsOverview(
        parseDateParam(req.query.from),
        parseDateParam(req.query.to, true)
      );
      res.json({
        totalProducts: analytics.totalProducts,
        lowStockProducts: analytics.lowStockProducts,
        outOfStockProducts: analytics.outOfStockProducts,
        salesByCategory: analytics.salesByCategory,
        topSellingProducts: analytics.topSellingProducts
      });
    } catch (err) {
      next(err);
    }
  });
  app.get("/api/admin/analytics/orders", requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const analytics = await store.getAnalyticsOverview(
        parseDateParam(req.query.from),
        parseDateParam(req.query.to, true)
      );
      res.json({
        totalOrders: analytics.totalOrders,
        pendingOrders: analytics.pendingOrders,
        completedOrders: analytics.completedOrders,
        cancelledOrders: analytics.cancelledOrders,
        orderStatusDistribution: analytics.orderStatusDistribution,
        recentOrders: analytics.recentOrders
      });
    } catch (err) {
      next(err);
    }
  });
  app.get("/api/admin/products", requireAdminAuth, requirePasswordUpdated, async (_req, res, next) => {
    try {
      const products = await store.listProducts(true);
      res.json({ products });
    } catch (err) {
      next(err);
    }
  });
  app.post("/api/admin/products", requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const b = req.body;
      const name = String(b.name || "").trim();
      const price = Number(b.price);
      const shortDescription = String(b.shortDescription || "").trim();
      const description = String(b.description || shortDescription).trim();
      if (!name || !Number.isFinite(price) || price < 100 || !shortDescription) {
        res.status(400).json({
          error: "Product name, valid PKR price (>= 100), and short description are required."
        });
        return;
      }
      const discountPriceRaw = b.discountPrice !== void 0 && b.discountPrice !== "" && b.discountPrice !== null ? Number(b.discountPrice) : void 0;
      if (discountPriceRaw !== void 0 && (!Number.isFinite(discountPriceRaw) || discountPriceRaw <= 0 || discountPriceRaw >= price)) {
        res.status(400).json({
          error: "Discount price must be greater than 0 and lower than the regular price."
        });
        return;
      }
      const primaryImage = isValidImageUrl(b.primaryImage) ? String(b.primaryImage).trim() : void 0;
      const secondaryLifestyleImage = isValidImageUrl(b.secondaryLifestyleImage) ? String(b.secondaryLifestyleImage).trim() : void 0;
      const galleryImages = Array.isArray(b.galleryImages) ? b.galleryImages.filter((img) => Boolean(img && isValidImageUrl(img.url))) : [];
      const created = await store.createProduct({
        name,
        sku: typeof b.sku === "string" && b.sku.trim() ? b.sku.trim().toUpperCase() : void 0,
        category: String(b.category || "accessories"),
        categoryLabel: String(b.categoryLabel || "Crochet Accessories"),
        collection: String(b.collection || "crochet-accessories"),
        collectionLabel: String(b.collectionLabel || "Crochet Accessories"),
        price: Math.round(price),
        discountPrice: discountPriceRaw ? Math.round(discountPriceRaw) : void 0,
        shortDescription,
        description,
        colors: Array.isArray(b.colors) && b.colors.length > 0 ? b.colors : [{ name: "Dusty Rose", hex: "#C58F9D" }],
        sizes: Array.isArray(b.sizes) && b.sizes.length > 0 ? b.sizes : ["One Size"],
        tags: Array.isArray(b.tags) ? b.tags : [],
        motif: String(b.motif || "hair-bow"),
        primaryImage,
        secondaryLifestyleImage,
        galleryImages,
        preparationTime: String(b.preparationTime || "3\u20135 business days"),
        yarnMaterial: String(b.yarnMaterial || "100% Combed Milk Cotton"),
        careInstructions: String(b.careInstructions || "Hand wash cold; dry flat."),
        dimensions: typeof b.dimensions === "string" ? b.dimensions.trim() : void 0,
        isFeatured: Boolean(b.isFeatured),
        isBestSeller: Boolean(b.isBestSeller),
        isNewArrival: Boolean(b.isNewArrival),
        published: b.published === false ? false : true,
        stockQty: b.stockQty !== void 0 ? Math.max(0, Math.round(Number(b.stockQty))) : 12,
        lowStockThreshold: b.lowStockThreshold !== void 0 ? Math.max(0, Math.round(Number(b.lowStockThreshold))) : 3,
        inStock: b.inStock === false ? false : true
      });
      await store.logActivity({
        adminId: req.adminUser.id,
        adminEmail: req.adminUser.email,
        action: "CREATE_PRODUCT",
        recordId: created.id,
        metadata: created.name,
        ipAddress: req.ip
      });
      res.status(201).json({ product: created });
    } catch (err) {
      next(err);
    }
  });
  async function handleUpdateProduct(req, res, next) {
    try {
      const id = String(req.params.id || "");
      const b = req.body;
      const patch = {};
      if (typeof b.name === "string" && b.name.trim()) patch.name = b.name.trim();
      if (typeof b.sku === "string") patch.sku = b.sku.trim().toUpperCase();
      if (typeof b.category === "string") patch.category = b.category.trim();
      if (typeof b.categoryLabel === "string") patch.categoryLabel = b.categoryLabel.trim();
      if (typeof b.collection === "string") patch.collection = b.collection.trim();
      if (typeof b.collectionLabel === "string") patch.collectionLabel = b.collectionLabel.trim();
      if (b.price !== void 0) {
        const numericPrice = Number(b.price);
        if (!Number.isFinite(numericPrice) || numericPrice < 100) {
          res.status(400).json({ error: "Price must be at least PKR 100." });
          return;
        }
        patch.price = Math.round(numericPrice);
      }
      if (b.discountPrice === null || b.discountPrice === "") {
        patch.discountPrice = void 0;
      } else if (b.discountPrice !== void 0) {
        const dp = Number(b.discountPrice);
        if (Number.isFinite(dp) && dp > 0) patch.discountPrice = Math.round(dp);
      }
      if (typeof b.shortDescription === "string") patch.shortDescription = b.shortDescription.trim();
      if (typeof b.description === "string") patch.description = b.description.trim();
      if (typeof b.preparationTime === "string") patch.preparationTime = b.preparationTime.trim();
      if (typeof b.yarnMaterial === "string") patch.yarnMaterial = b.yarnMaterial.trim();
      if (typeof b.careInstructions === "string") patch.careInstructions = b.careInstructions.trim();
      if (typeof b.dimensions === "string") patch.dimensions = b.dimensions.trim();
      if (typeof b.motif === "string") patch.motif = b.motif.trim();
      if (Array.isArray(b.colors)) patch.colors = b.colors;
      if (Array.isArray(b.sizes)) patch.sizes = b.sizes;
      if (Array.isArray(b.tags)) patch.tags = b.tags;
      if (isValidImageUrl(b.primaryImage)) patch.primaryImage = String(b.primaryImage).trim();
      if (isValidImageUrl(b.secondaryLifestyleImage)) {
        patch.secondaryLifestyleImage = String(b.secondaryLifestyleImage).trim();
      }
      if (Array.isArray(b.galleryImages)) {
        patch.galleryImages = b.galleryImages.filter(
          (img) => Boolean(img && isValidImageUrl(img.url))
        );
      }
      if (typeof b.isFeatured === "boolean") patch.isFeatured = b.isFeatured;
      if (typeof b.isBestSeller === "boolean") patch.isBestSeller = b.isBestSeller;
      if (typeof b.isNewArrival === "boolean") patch.isNewArrival = b.isNewArrival;
      if (typeof b.published === "boolean") patch.published = b.published;
      if (typeof b.inStock === "boolean") patch.inStock = b.inStock;
      if (b.stockQty !== void 0) patch.stockQty = Math.max(0, Math.round(Number(b.stockQty)));
      if (b.lowStockThreshold !== void 0) {
        patch.lowStockThreshold = Math.max(0, Math.round(Number(b.lowStockThreshold)));
      }
      const updated = await store.updateProduct(id, patch);
      if (!updated) {
        res.status(404).json({ error: "Product not found." });
        return;
      }
      await store.logActivity({
        adminId: req.adminUser.id,
        adminEmail: req.adminUser.email,
        action: "UPDATE_PRODUCT",
        recordId: updated.id,
        metadata: updated.name,
        ipAddress: req.ip
      });
      res.json({ product: updated });
    } catch (err) {
      next(err);
    }
  }
  app.patch("/api/admin/products/:id", requireAdminAuth, requirePasswordUpdated, handleUpdateProduct);
  app.put("/api/admin/products/:id", requireAdminAuth, requirePasswordUpdated, handleUpdateProduct);
  app.post("/api/admin/products/bulk-delete", requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const ids = Array.isArray(req.body?.ids) ? req.body.ids.map(String) : [];
      const deletedCount = await store.bulkDeleteProducts(ids);
      await store.logActivity({
        adminId: req.adminUser.id,
        adminEmail: req.adminUser.email,
        action: "BULK_DELETE_PRODUCTS",
        metadata: `${deletedCount} products removed`,
        ipAddress: req.ip
      });
      res.json({ deletedCount });
    } catch (err) {
      next(err);
    }
  });
  app.delete("/api/admin/products/:id", requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const id = String(req.params.id || "");
      const removed = await store.deleteProduct(id);
      if (!removed) {
        res.status(404).json({ error: "Product not found." });
        return;
      }
      await store.logActivity({
        adminId: req.adminUser.id,
        adminEmail: req.adminUser.email,
        action: "DELETE_PRODUCT",
        recordId: id,
        ipAddress: req.ip
      });
      res.json({ deleted: true, id });
    } catch (err) {
      next(err);
    }
  });
  app.get("/api/admin/inventory", requireAdminAuth, requirePasswordUpdated, async (_req, res, next) => {
    try {
      const [products, transactions] = await Promise.all([
        store.listProducts(true),
        store.listInventoryTransactions(100)
      ]);
      res.json({ products, transactions });
    } catch (err) {
      next(err);
    }
  });
  app.post("/api/admin/inventory/adjust", requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const b = req.body;
      const productId = String(b.productId || "").trim();
      const delta = Math.round(Number(b.delta));
      const reason = String(b.reason || "Manual stock adjustment").trim();
      if (!productId || !Number.isFinite(delta) || delta === 0) {
        res.status(400).json({ error: "Product ID and non-zero quantity change are required." });
        return;
      }
      const product = await store.adjustInventory({
        productId,
        delta,
        reason,
        adminEmail: req.adminUser.email
      });
      if (!product) {
        res.status(404).json({ error: "Product not found." });
        return;
      }
      await store.logActivity({
        adminId: req.adminUser.id,
        adminEmail: req.adminUser.email,
        action: "ADJUST_INVENTORY",
        recordId: product.id,
        metadata: `${delta > 0 ? `+${delta}` : delta} (${reason})`,
        ipAddress: req.ip
      });
      res.json({ product });
    } catch (err) {
      next(err);
    }
  });
  app.get("/api/admin/categories", requireAdminAuth, requirePasswordUpdated, async (_req, res, next) => {
    try {
      const categories = await store.listCategories(true);
      res.json({ categories });
    } catch (err) {
      next(err);
    }
  });
  app.post("/api/admin/categories", requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const b = req.body;
      const name = String(b.name || "").trim();
      if (!name) {
        res.status(400).json({ error: "Category name is required." });
        return;
      }
      const category = await store.upsertCategory({
        id: typeof b.id === "string" && b.id.trim() ? b.id.trim() : void 0,
        slug: typeof b.slug === "string" ? b.slug.trim() : void 0,
        name,
        subtitle: String(b.subtitle || ""),
        description: String(b.description || b.subtitle || ""),
        motif: String(b.motif || "daisy-tote"),
        accentHex: String(b.accentHex || "#C58F9D"),
        image: isValidImageUrl(b.image) ? String(b.image).trim() : void 0,
        cloudinaryPublicId: typeof b.cloudinaryPublicId === "string" ? b.cloudinaryPublicId : void 0,
        visible: b.visible !== false,
        sortOrder: Number.isFinite(Number(b.sortOrder)) ? Number(b.sortOrder) : 10
      });
      await store.logActivity({
        adminId: req.adminUser.id,
        adminEmail: req.adminUser.email,
        action: "SAVE_CATEGORY",
        recordId: category.id,
        metadata: category.name,
        ipAddress: req.ip
      });
      res.status(201).json({ category });
    } catch (err) {
      next(err);
    }
  });
  app.patch("/api/admin/categories/:id", requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const id = String(req.params.id || "");
      const b = req.body;
      const category = await store.upsertCategory({
        id,
        slug: typeof b.slug === "string" ? b.slug.trim() : id,
        name: String(b.name || "Category").trim(),
        subtitle: typeof b.subtitle === "string" ? b.subtitle : void 0,
        description: typeof b.description === "string" ? b.description : void 0,
        motif: typeof b.motif === "string" ? b.motif : void 0,
        accentHex: typeof b.accentHex === "string" ? b.accentHex : void 0,
        image: isValidImageUrl(b.image) ? String(b.image).trim() : void 0,
        visible: typeof b.visible === "boolean" ? b.visible : void 0,
        sortOrder: b.sortOrder !== void 0 ? Number(b.sortOrder) : void 0
      });
      await store.logActivity({
        adminId: req.adminUser.id,
        adminEmail: req.adminUser.email,
        action: "UPDATE_CATEGORY",
        recordId: category.id,
        metadata: category.name,
        ipAddress: req.ip
      });
      res.json({ category });
    } catch (err) {
      next(err);
    }
  });
  app.delete("/api/admin/categories/:id", requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const id = String(req.params.id || "");
      const deleted = await store.deleteCategory(id);
      if (!deleted) {
        res.status(404).json({ error: "Category not found." });
        return;
      }
      await store.logActivity({
        adminId: req.adminUser.id,
        adminEmail: req.adminUser.email,
        action: "DELETE_CATEGORY",
        recordId: id,
        ipAddress: req.ip
      });
      res.json({ deleted: true });
    } catch (err) {
      next(err);
    }
  });
  app.get("/api/admin/collections", requireAdminAuth, requirePasswordUpdated, async (_req, res, next) => {
    try {
      const collections = await store.listCollections(true);
      res.json({ collections });
    } catch (err) {
      next(err);
    }
  });
  app.post("/api/admin/collections", requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const b = req.body;
      const name = String(b.name || "").trim();
      if (!name) {
        res.status(400).json({ error: "Collection name is required." });
        return;
      }
      const collection = await store.upsertCollection({
        id: typeof b.id === "string" && b.id.trim() ? b.id.trim() : void 0,
        slug: typeof b.slug === "string" ? b.slug.trim() : void 0,
        name,
        description: String(b.description || ""),
        accentHex: String(b.accentHex || "#DCD2F0"),
        coverImage: isValidImageUrl(b.coverImage) ? String(b.coverImage).trim() : void 0,
        visible: b.visible !== false,
        sortOrder: Number.isFinite(Number(b.sortOrder)) ? Number(b.sortOrder) : 10
      });
      await store.logActivity({
        adminId: req.adminUser.id,
        adminEmail: req.adminUser.email,
        action: "SAVE_COLLECTION",
        recordId: collection.id,
        metadata: collection.name,
        ipAddress: req.ip
      });
      res.status(201).json({ collection });
    } catch (err) {
      next(err);
    }
  });
  app.delete("/api/admin/collections/:id", requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const id = String(req.params.id || "");
      const deleted = await store.deleteCollection(id);
      if (!deleted) {
        res.status(404).json({ error: "Collection not found." });
        return;
      }
      res.json({ deleted: true });
    } catch (err) {
      next(err);
    }
  });
  app.get("/api/admin/orders", requireAdminAuth, requirePasswordUpdated, async (_req, res, next) => {
    try {
      const orders = await store.listOrders();
      res.json({ orders });
    } catch (err) {
      next(err);
    }
  });
  app.get("/api/admin/orders/export/csv", requireAdminAuth, requirePasswordUpdated, async (_req, res, next) => {
    try {
      const orders = await store.listOrders();
      const headers = [
        "Order Number",
        "Date",
        "Customer Name",
        "Primary Phone",
        "WhatsApp Phone",
        "Preferred Contact",
        "Email",
        "City",
        "Address",
        "Payment Method",
        "Payment Status",
        "Order Status",
        "Subtotal",
        "Discount",
        "Delivery",
        "Total",
        "Tracking Number",
        "Admin Note"
      ];
      const rows = orders.map((o) => [
        o.orderNumber,
        o.createdAt,
        o.customer.fullName,
        o.primaryPhone || o.customer.primaryPhone || o.customer.phone,
        o.whatsappPhone || o.customer.whatsappPhone || o.customer.phone,
        o.contactPreference || o.customer.contactPreference || "WhatsApp",
        o.email || o.customer.email,
        o.customer.city,
        o.deliveryAddress || o.customer.deliveryAddress || o.customer.address,
        o.paymentMethod,
        o.paymentStatus,
        o.status,
        o.subtotal,
        o.discountAmount,
        o.deliveryFee,
        o.total,
        o.trackingNumber || "",
        o.adminNote || ""
      ]);
      const csv = [headers, ...rows].map((r) => r.map(escapeCsvCell).join(",")).join("\n");
      res.setHeader("Content-Type", "text/csv; charset=utf-8");
      res.setHeader("Content-Disposition", 'attachment; filename="fizah-knits-orders.csv"');
      res.send(csv);
    } catch (err) {
      next(err);
    }
  });
  app.get("/api/admin/orders/:id", requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const order = await store.getOrderByNumber(String(req.params.id || ""));
      if (!order) {
        res.status(404).json({ error: "Order not found." });
        return;
      }
      res.json({ order });
    } catch (err) {
      next(err);
    }
  });
  async function handleOrderStatusPatch(req, res, next) {
    try {
      const orderNumber = String(req.params.id || req.params.orderNumber || "");
      const b = req.body;
      if (b.status && !VALID_ORDER_STATUSES.includes(b.status)) {
        res.status(400).json({ error: "Invalid order status." });
        return;
      }
      if (b.paymentStatus && !VALID_PAYMENT_STATUSES.includes(b.paymentStatus)) {
        res.status(400).json({ error: "Invalid payment status." });
        return;
      }
      const updated = await store.updateOrderStatus(
        orderNumber,
        {
          status: b.status,
          paymentStatus: b.paymentStatus,
          adminNote: typeof b.adminNote === "string" ? b.adminNote.trim().slice(0, 1e3) : void 0,
          trackingNumber: typeof b.trackingNumber === "string" ? b.trackingNumber.trim() : void 0,
          courierName: typeof b.courierName === "string" ? b.courierName.trim() : void 0,
          estimatedDelivery: typeof b.estimatedDelivery === "string" ? b.estimatedDelivery.trim() : void 0
        },
        req.adminUser.email
      );
      if (!updated) {
        res.status(404).json({ error: "Order not found." });
        return;
      }
      await store.logActivity({
        adminId: req.adminUser.id,
        adminEmail: req.adminUser.email,
        action: "UPDATE_ORDER_STATUS",
        recordId: updated.orderNumber,
        metadata: `${updated.status} \xB7 ${updated.paymentStatus}${updated.trackingNumber ? ` \xB7 ${updated.trackingNumber}` : ""}`,
        ipAddress: req.ip
      });
      res.json({ order: updated });
    } catch (err) {
      next(err);
    }
  }
  app.patch("/api/admin/orders/:id/status", requireAdminAuth, requirePasswordUpdated, handleOrderStatusPatch);
  app.patch("/api/admin/orders/:orderNumber", requireAdminAuth, requirePasswordUpdated, handleOrderStatusPatch);
  app.get("/api/admin/customers", requireAdminAuth, requirePasswordUpdated, async (_req, res, next) => {
    try {
      const customers = await store.listCustomers();
      res.json({ customers });
    } catch (err) {
      next(err);
    }
  });
  app.get("/api/admin/customers/:email/orders", requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const orders = await store.getCustomerOrders(String(req.params.email || ""));
      res.json({ orders });
    } catch (err) {
      next(err);
    }
  });
  app.get("/api/admin/customers/export/csv", requireAdminAuth, requirePasswordUpdated, async (_req, res, next) => {
    try {
      const customers = await store.listCustomers();
      const headers = ["Full Name", "Email", "Phone", "City", "Address", "Orders Count", "Total Spent (PKR)", "Last Order"];
      const rows = customers.map((c) => [
        c.fullName,
        c.email,
        c.phone,
        c.city,
        c.address,
        c.ordersCount,
        c.totalSpent,
        c.lastOrderAt
      ]);
      const csv = [headers, ...rows].map((r) => r.map(escapeCsvCell).join(",")).join("\n");
      res.setHeader("Content-Type", "text/csv; charset=utf-8");
      res.setHeader("Content-Disposition", 'attachment; filename="fizah-knits-customers.csv"');
      res.send(csv);
    } catch (err) {
      next(err);
    }
  });
  app.get("/api/admin/coupons", requireAdminAuth, requirePasswordUpdated, async (_req, res, next) => {
    try {
      const coupons = await store.listCoupons();
      res.json({ coupons });
    } catch (err) {
      next(err);
    }
  });
  app.post("/api/admin/coupons", requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const b = req.body;
      const code = String(b.code || "").trim().toUpperCase();
      const discountType = b.discountType === "fixed" ? "fixed" : "percentage";
      const discountValue = Number(b.discountValue);
      if (!code || !Number.isFinite(discountValue) || discountValue <= 0) {
        res.status(400).json({ error: "Valid coupon code and positive discount value are required." });
        return;
      }
      if (discountType === "percentage" && discountValue > 90) {
        res.status(400).json({ error: "Percentage discount cannot exceed 90%." });
        return;
      }
      const coupon = await store.upsertCoupon({
        id: typeof b.id === "string" && b.id.trim() ? b.id.trim() : void 0,
        code,
        discountType,
        discountValue: Math.round(discountValue),
        minOrderAmount: Math.max(0, Number(b.minOrderAmount) || 0),
        maxDiscountAmount: b.maxDiscountAmount ? Math.max(0, Number(b.maxDiscountAmount)) : void 0,
        usageLimit: b.usageLimit ? Math.max(1, Math.round(Number(b.usageLimit))) : void 0,
        expiresAt: typeof b.expiresAt === "string" && b.expiresAt.trim() ? b.expiresAt.trim() : void 0,
        enabled: b.enabled !== false
      });
      await store.logActivity({
        adminId: req.adminUser.id,
        adminEmail: req.adminUser.email,
        action: "SAVE_COUPON",
        recordId: coupon.id,
        metadata: coupon.code,
        ipAddress: req.ip
      });
      res.status(201).json({ coupon });
    } catch (err) {
      next(err);
    }
  });
  app.delete("/api/admin/coupons/:id", requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const id = String(req.params.id || "");
      const deleted = await store.deleteCoupon(id);
      if (!deleted) {
        res.status(404).json({ error: "Coupon not found." });
        return;
      }
      res.json({ deleted: true });
    } catch (err) {
      next(err);
    }
  });
  app.get("/api/admin/reviews", requireAdminAuth, requirePasswordUpdated, async (_req, res, next) => {
    try {
      const reviews = await store.listReviews("ALL");
      res.json({ reviews });
    } catch (err) {
      next(err);
    }
  });
  app.patch("/api/admin/reviews/:id", requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const id = String(req.params.id || "");
      const b = req.body;
      if (b.status && !VALID_REVIEW_STATUSES.includes(b.status)) {
        res.status(400).json({ error: "Invalid review status." });
        return;
      }
      const review = await store.updateReview(id, {
        status: b.status,
        adminReply: typeof b.adminReply === "string" ? b.adminReply.trim() : void 0
      });
      if (!review) {
        res.status(404).json({ error: "Review not found." });
        return;
      }
      await store.logActivity({
        adminId: req.adminUser.id,
        adminEmail: req.adminUser.email,
        action: "MODERATE_REVIEW",
        recordId: review.id,
        metadata: `${review.status}`,
        ipAddress: req.ip
      });
      res.json({ review });
    } catch (err) {
      next(err);
    }
  });
  app.delete("/api/admin/reviews/:id", requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const deleted = await store.deleteReview(String(req.params.id || ""));
      if (!deleted) {
        res.status(404).json({ error: "Review not found." });
        return;
      }
      res.json({ deleted: true });
    } catch (err) {
      next(err);
    }
  });
  app.get("/api/admin/custom-orders", requireAdminAuth, requirePasswordUpdated, async (_req, res, next) => {
    try {
      const customOrders = await store.listCustomOrders();
      res.json({ customOrders });
    } catch (err) {
      next(err);
    }
  });
  app.patch("/api/admin/custom-orders/:id", requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const b = req.body;
      if (b.status && !VALID_CUSTOM_ORDER_STATUSES.includes(b.status)) {
        res.status(400).json({ error: "Invalid custom order status." });
        return;
      }
      const updated = await store.updateCustomOrder(String(req.params.id || ""), {
        status: b.status,
        adminNotes: typeof b.adminNotes === "string" ? b.adminNotes.trim() : void 0
      });
      if (!updated) {
        res.status(404).json({ error: "Custom order request not found." });
        return;
      }
      await store.logActivity({
        adminId: req.adminUser.id,
        adminEmail: req.adminUser.email,
        action: "UPDATE_CUSTOM_ORDER",
        recordId: updated.requestNumber,
        metadata: updated.status,
        ipAddress: req.ip
      });
      res.json({ customOrder: updated });
    } catch (err) {
      next(err);
    }
  });
  app.patch("/api/admin/inquiries/:id", requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const id = String(req.params.id || "");
      const status = String(req.body?.status || "");
      if (!id || !VALID_INQUIRY_STATUSES.includes(status)) {
        res.status(400).json({ error: "Invalid inquiry status." });
        return;
      }
      const updated = await store.updateInquiryStatus(id, status);
      if (!updated) {
        res.status(404).json({ error: "Inquiry not found." });
        return;
      }
      res.json({ inquiry: updated });
    } catch (err) {
      next(err);
    }
  });
  app.get("/api/admin/media", requireAdminAuth, requirePasswordUpdated, async (_req, res, next) => {
    try {
      const assets = await store.listMediaAssets();
      res.json({
        assets,
        cloudinaryConfigured: isCloudinaryConfigured()
      });
    } catch (err) {
      next(err);
    }
  });
  app.post("/api/admin/media/sign", requireAdminAuth, requirePasswordUpdated, (_req, res) => {
    if (!isCloudinaryConfigured()) {
      res.status(503).json({
        error: "Cloudinary is not configured yet. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in Secrets."
      });
      return;
    }
    res.json(createCloudinarySignedParams("fizah-knits"));
  });
  app.post(
    "/api/admin/media/upload",
    requireAdminAuth,
    requirePasswordUpdated,
    upload.single("file"),
    async (req, res, next) => {
      try {
        if (!isCloudinaryConfigured()) {
          res.status(503).json({
            error: "Cloudinary credentials are not configured yet. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in AI Studio Settings \u2192 Secrets to upload images to Cloudinary, or link a valid HTTPS image URL directly."
          });
          return;
        }
        if (!req.file || !req.file.buffer) {
          res.status(400).json({ error: "Please select an image file to upload." });
          return;
        }
        const detectedType = validateImageBufferMagicBytes(req.file.buffer);
        if (!detectedType) {
          res.status(400).json({
            error: "Unsupported image format. Allowed types: JPEG, PNG, WebP, GIF, AVIF."
          });
          return;
        }
        const folder = typeof req.body?.folder === "string" && req.body.folder.trim() ? `fizah-knits/${req.body.folder.trim().replace(/[^a-z0-9_-]/gi, "")}` : "fizah-knits";
        const uploaded = await uploadImageBufferToCloudinary(req.file.buffer, folder);
        const asset = await store.saveMediaAsset({
          publicId: uploaded.publicId,
          url: uploaded.optimizedUrl,
          width: uploaded.width,
          height: uploaded.height,
          format: uploaded.format,
          productId: typeof req.body?.productId === "string" ? req.body.productId : void 0,
          label: typeof req.body?.label === "string" ? req.body.label : req.file.originalname,
          uploadedAt: (/* @__PURE__ */ new Date()).toISOString()
        });
        await store.logActivity({
          adminId: req.adminUser.id,
          adminEmail: req.adminUser.email,
          action: "UPLOAD_CLOUDINARY_MEDIA",
          recordId: asset.publicId,
          metadata: asset.url,
          ipAddress: req.ip
        });
        res.status(201).json({ asset });
      } catch (err) {
        next(err);
      }
    }
  );
  app.delete("/api/admin/media/:publicId", requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const publicId = decodeURIComponent(String(req.params.publicId || ""));
      if (!publicId) {
        res.status(400).json({ error: "Missing media public ID." });
        return;
      }
      await deleteImageFromCloudinary(publicId);
      const deleted = await store.deleteMediaAsset(publicId);
      await store.logActivity({
        adminId: req.adminUser.id,
        adminEmail: req.adminUser.email,
        action: "DELETE_MEDIA",
        recordId: publicId,
        ipAddress: req.ip
      });
      res.json({ deleted, publicId });
    } catch (err) {
      next(err);
    }
  });
  app.get("/api/admin/settings", requireAdminAuth, requirePasswordUpdated, async (_req, res, next) => {
    try {
      const settings = await store.getSettings();
      res.json({ settings });
    } catch (err) {
      next(err);
    }
  });
  app.put("/api/admin/settings", requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      if (!verifyMutationOrigin(req)) {
        res.status(403).json({ error: "Cross-origin request blocked." });
        return;
      }
      const rawPatch = sanitizeNoSqlPayload(
        req.body && typeof req.body === "object" ? req.body : {}
      );
      const cleanPatch = { ...rawPatch };
      if (rawPatch.whatsappBusinessNumber !== void 0) {
        const normalizedWa = normalizeWhatsAppBusinessNumber(
          String(rawPatch.whatsappBusinessNumber || "")
        );
        if (!normalizedWa) {
          res.status(400).json({
            error: "Please provide a valid WhatsApp phone number (e.g. 03275443502 or 923275443502)."
          });
          return;
        }
        cleanPatch.whatsappBusinessNumber = normalizedWa;
      }
      if (rawPatch.whatsappDisplayNumber !== void 0) {
        const displayWa = String(rawPatch.whatsappDisplayNumber || "").trim();
        if (!/^[\d+\s\-()]{7,25}$/.test(displayWa)) {
          res.status(400).json({
            error: "Please provide a valid WhatsApp display phone number (e.g. 03275443502)."
          });
          return;
        }
        cleanPatch.whatsappDisplayNumber = displayWa;
      }
      if (rawPatch.whatsappDefaultMessage !== void 0) {
        const msg = String(rawPatch.whatsappDefaultMessage || "").trim();
        if (msg.length > 300) {
          res.status(400).json({
            error: "WhatsApp prefilled message must be 300 characters or fewer."
          });
          return;
        }
        cleanPatch.whatsappDefaultMessage = msg;
      }
      if (rawPatch.instagramUrl !== void 0) {
        const igUrl = String(rawPatch.instagramUrl || "").trim();
        if (!isValidInstagramUrl(igUrl)) {
          res.status(400).json({
            error: "Please provide a valid Instagram profile URL (e.g. https://www.instagram.com/fizah.knits/)."
          });
          return;
        }
        cleanPatch.instagramUrl = new URL(igUrl).toString();
      }
      if (rawPatch.instagramHandle !== void 0) {
        const igHandle = normalizeInstagramHandle(String(rawPatch.instagramHandle || ""));
        if (!/^@[a-zA-Z0-9._]{2,40}$/.test(igHandle)) {
          res.status(400).json({
            error: "Please provide a valid Instagram display username (e.g. @fizah.knits)."
          });
          return;
        }
        cleanPatch.instagramHandle = igHandle;
      }
      if (rawPatch.contactEmail !== void 0) {
        const email = normalizeEmail(String(rawPatch.contactEmail || ""));
        if (!isValidEmailAddress(email)) {
          res.status(400).json({ error: "Please provide a valid studio contact email address." });
          return;
        }
        cleanPatch.contactEmail = email;
      }
      if (rawPatch.facebookUrl !== void 0 && String(rawPatch.facebookUrl || "").trim()) {
        const fbRaw = String(rawPatch.facebookUrl).trim();
        try {
          const parsed = new URL(fbRaw);
          if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
            throw new Error("Invalid scheme");
          }
          cleanPatch.facebookUrl = parsed.toString();
        } catch {
          res.status(400).json({ error: "Please provide a valid Facebook URL." });
          return;
        }
      }
      const updated = await store.updateSettings(cleanPatch);
      await store.logActivity({
        adminId: req.adminUser.id,
        adminEmail: req.adminUser.email,
        action: "UPDATE_WEBSITE_SETTINGS",
        ipAddress: req.ip
      });
      res.json({ settings: updated });
    } catch (err) {
      next(err);
    }
  });
  app.get("/api/admin/logs", requireAdminAuth, requirePasswordUpdated, async (_req, res, next) => {
    try {
      const logs = await store.listActivityLogs(100);
      res.json({ logs });
    } catch (err) {
      next(err);
    }
  });
  app.use("/api", (_req, res) => {
    res.status(404).json({ error: "API route not found." });
  });
  if (options.enableSsrPageFallback !== false) {
    app.get("*", async (req, res, next) => {
      if (req.path.startsWith("/api")) {
        next();
        return;
      }
      try {
        const { html, descriptor } = await renderSeoPageHtml(req, store);
        if (descriptor.robots.includes("noindex")) {
          res.setHeader("X-Robots-Tag", "noindex, nofollow");
          res.setHeader("Cache-Control", "no-store");
        } else {
          res.setHeader("Cache-Control", "public, s-maxage=60, stale-while-revalidate=300");
        }
        res.status(descriptor.statusCode).type("text/html; charset=utf-8").send(html);
      } catch (err) {
        next(err);
      }
    });
  }
  app.use((err, req, res, next) => {
    if (res.headersSent) {
      next(err);
      return;
    }
    if (req.path.startsWith("/api")) {
      console.error(`API error on ${req.method} ${req.path}:`, err instanceof Error ? err.message : err);
      res.status(500).json({ error: "An unexpected server error occurred. Please try again." });
      return;
    }
    next(err);
  });
  return app;
}

// server/vercelHandler.ts
var appPromise = null;
function getApp() {
  if (!appPromise) {
    appPromise = createApiApp().catch((err) => {
      appPromise = null;
      throw err;
    });
  }
  return appPromise;
}
function normalizeVercelRequestUrl(req) {
  const rawUrl = req.url || "/";
  const parsed = new URL(rawUrl, "http://localhost");
  const pathParam = parsed.searchParams.get("__path");
  if (pathParam === "__seo_sitemap") {
    req.url = "/sitemap.xml";
    return;
  }
  if (pathParam === "__seo_robots") {
    req.url = "/robots.txt";
    return;
  }
  if (pathParam === "__seo_page") {
    const routeParam = parsed.searchParams.get("__route") || "/";
    parsed.searchParams.delete("__path");
    parsed.searchParams.delete("__route");
    const cleanRoute = routeParam.startsWith("/") ? routeParam : `/${routeParam}`;
    const qs = parsed.searchParams.toString();
    req.url = `${cleanRoute}${qs ? `?${qs}` : ""}`;
    return;
  }
  if (pathParam !== null && (parsed.pathname === "/api" || parsed.pathname === "/api/" || parsed.pathname === "/api/index" || parsed.pathname === "/api/index.js")) {
    parsed.searchParams.delete("__path");
    const cleanSub = pathParam.replace(/^\/+/, "");
    const qs = parsed.searchParams.toString();
    req.url = `/api${cleanSub ? `/${cleanSub}` : ""}${qs ? `?${qs}` : ""}`;
    return;
  }
  if (pathParam !== null) {
    parsed.searchParams.delete("__path");
    const qs = parsed.searchParams.toString();
    req.url = `${parsed.pathname}${qs ? `?${qs}` : ""}`;
  }
}
async function handler(req, res) {
  normalizeVercelRequestUrl(req);
  const app = await getApp();
  app(req, res);
}
export {
  handler as default
};
