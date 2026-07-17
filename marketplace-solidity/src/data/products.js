// Каталог хранится на фронтенде (или в будущем — в IPFS/бэкенде).
// Поле onChainId связывает карточку с id лота в контракте Marketplace.sol.
// В контракте лежит только { seller, name, price, sold } — остальное здесь.
export const PRODUCTS = [
  {
    onChainId: 1,
    title: "Кондиционер сплит Vestfrost VFE10AF24",
    category: "Электроника",
    priceEth: "0.045",
    blurb: "З 90 відгуків 94% рекомендують цей кондиціонер. Головні переваги: тиха робота",
    image:
      "https://cdn.comfy.ua/media/catalog/product/cache/5/image/600x/9df78eab33525d08d6e5fb8d27136e95/v/f/vfe08af24_11__1.jpg",
  },
  {
    onChainId: 2,
    title: "Ноутбук игровой Lenovo LOQ 15ARP9 (83JC00K6RA) Luna Grey",
    category: "Электроника",
    priceEth: "0.09",
    blurb: "З 32 відгуків 100% рекомендують цей ноутбук. Головні переваги: висока продуктивність, чіткий екран та якісний звук.",
    image:
      "https://cdn.comfy.ua/media/catalog/product/cache/5/image/600x/9df78eab33525d08d6e5fb8d27136e95/l/o/loq_15arp9_3050_white_1.jpg",
  },
  {
    onChainId: 3,
    title: "Ноутбук Apple MacBook Pro 16\" M4 Pro 24Gb/512Gb Space Black (Восстановленный, Как новый)",
    category: "Электроника",
    priceEth: "0.032",
    blurb: "З 1 відгуків 100% рекомендують цей ноутбук. Головні переваги: висока продуктивність, чіткий екран та якісний звук.",
    image:
      "https://cdn.comfy.ua/media/catalog/product/cache/5/image/600x/9df78eab33525d08d6e5fb8d27136e95/m/a/macbook_pro_16-inch_m4_pro_or_max_chip_space_black_pdp_image_position_1__ce-ww.jpg",
  },
  {
    onChainId: 4,
    title: "Ноутбук Dell Pro 16 Plus PB16250 (210-BPCK_U732512_UBU) Silver",
    category: "Электроника",
    priceEth: "0.15",
    blurb: "З 5 відгуків 100% рекомендують цей ноутбук. Головні переваги: висока продуктивність, чіткий екран та якісний звук.",
    image:
      "https://cdn.comfy.ua/media/catalog/product/cache/5/image/600x/9df78eab33525d08d6e5fb8d27136e95/b/t/bto212pb16250ua_ubu_001_1_.jpg",
  },
  {
    onChainId: 5,
    title: "Беговая дорожка KingSmith WalkingPad R3 JustWalk",
    category: "Спорт и отдых",
    priceEth: "0.021",
    blurb: "З 1 відгуків 100% рекомендують цю бегову доріжку. Головні переваги: компактний дизайн, стабільна робота.",
    image:
      "https://cdn.comfy.ua/media/catalog/product/cache/5/image/600x/9df78eab33525d08d6e5fb8d27136e95/r/3/r3_2.jpg",
  },
  {
    onChainId: 6,
    title: "Смарт-часы Apple Watch SE 3 GPS 40mm Starlight Aluminium Case with Starlight Sport Band - S/M",
    category: "Электроника",
    priceEth: "0.012",
    blurb: "З 1 відгуків 100% рекомендують ці годинники. Головні переваги: стильний дизайн, точна синхронізація.",
    image:
      "https://cdn.comfy.ua/media/catalog/product/cache/5/image/600x/9df78eab33525d08d6e5fb8d27136e95/a/p/apple_watch_se_3_40mm_gps_starlight_aluminum_sport_band_starlight_pdp_image_position_1__ce-ww_1_.jpg",
  },
];
