export const ROUND_SECONDS = 30;
export const ROUND_COUNT = 5;
export const MAX_POINTS_PER_ROUND = 5000;
export const DAILY_RESULT_PREFIX = "metaguessr.dailyResult.v1:";

// Distance scoring: points = MAX * exp(-distanceKm / SCORE_DECAY_KM).
// Exact country = 0 km = full points; a neighbouring country still scores well.
export const SCORE_DECAY_KM = 2000;
// Each guess beyond the first reduces the round's points by this fraction.
export const MULTI_GUESS_PENALTY = 0.2;

// Each meta lists every country its visual tell applies to (1+). Near-identical
// metas were grouped; a tell shared by >5 countries was dropped as too generic.
export const META_LIBRARY = [
  {
    "id": "06c66a77-c65b-4dab-8ca1-b7f77c3fee03",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/06c66a77-c65b-4dab-8ca1-b7f77c3fee03.jpg",
    "description": "Bangladeshi bollards look like chimneys and are painted in alternating red and white sections. Sometimes the bollards are shorter than this image and thus have less red and white sections.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Bangladesh",
        "flag": "🇧🇩"
      }
    ],
    "memberIds": [
      "06c66a77-c65b-4dab-8ca1-b7f77c3fee03"
    ]
  },
  {
    "id": "095f59e1-1bae-4728-9f7f-17328f01b63f",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/095f59e1-1bae-4728-9f7f-17328f01b63f.jpg",
    "description": "Although bollards are relatively rare in the UK compared to some other European countries, they are rather unique looking and consist of black and white sections with a large red rectangle on top.",
    "category": "Bollards",
    "countries": [
      {
        "name": "United Kingdom (UK)",
        "flag": "🇬🇧"
      }
    ],
    "memberIds": [
      "095f59e1-1bae-4728-9f7f-17328f01b63f"
    ]
  },
  {
    "id": "0cae0d4d-499c-43ba-8cbf-f259b72cdec4",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/0cae0d4d-499c-43ba-8cbf-f259b72cdec4.jpg",
    "description": "Bollards in Luxembourg are wedge-shaped with a grey rectangular reflector in the front and two circular reflectors in the rear.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Luxembourg",
        "flag": "🇱🇺"
      }
    ],
    "memberIds": [
      "0cae0d4d-499c-43ba-8cbf-f259b72cdec4"
    ]
  },
  {
    "id": "101b5d11-af4d-4c51-bf38-1e5947e36483",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/101b5d11-af4d-4c51-bf38-1e5947e36483.jpg",
    "description": "In Ecuador, bollards are quite common, which is unique in Latin America. Bollards are either round with two red stripes or flat with two red reflectors on a black background. While various other styles of bollards can be found in Ecuador, they typically maintain a consistent color scheme and style.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Ecuador",
        "flag": "🇪🇨"
      }
    ],
    "memberIds": [
      "101b5d11-af4d-4c51-bf38-1e5947e36483"
    ]
  },
  {
    "id": "c748b56d-232d-4671-9434-4d89e1f9bfab",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/c748b56d-232d-4671-9434-4d89e1f9bfab.jpg",
    "description": "North Macedonian bollards have a red rectangle on the front. The back side has the same rectangle but in white.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Bulgaria",
        "flag": "🇧🇬"
      },
      {
        "name": "Croatia",
        "flag": "🇭🇷"
      },
      {
        "name": "Hungary",
        "flag": "🇭🇺"
      },
      {
        "name": "North Macedonia",
        "flag": "🇲🇰"
      }
    ],
    "memberIds": [
      "1d02b729-5120-47d7-93ec-3d8983306088",
      "3da6db4f-e3f4-4b3c-8acd-095ebdf0ce26",
      "c748b56d-232d-4671-9434-4d89e1f9bfab",
      "f3881fd6-50fd-4e99-a5d0-9df39e232594"
    ]
  },
  {
    "id": "1d75be28-cd3d-4a75-85df-46473ef5547f",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/1d75be28-cd3d-4a75-85df-46473ef5547f.jpg",
    "description": "These white and yellow stone markers indicate how far away the nearest village, town or city is in Bhutan. In this example, the village of Dewathang is 1km away. The other side of the stone also has information about how far away the nearest village is for those travelling in the opposite direction.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Bhutan",
        "flag": "🇧🇹"
      }
    ],
    "memberIds": [
      "1d75be28-cd3d-4a75-85df-46473ef5547f"
    ]
  },
  {
    "id": "b6a361d1-2fd2-4b8f-99a7-e4b2ec73316e",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/b6a361d1-2fd2-4b8f-99a7-e4b2ec73316e.jpg",
    "description": "The is a Slovakian bollard. It has unique fluro orange stripes in the black section of the bollard. The back of the bollard has a white rectangle in the black section.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Czech Republic",
        "flag": "🇨🇿"
      },
      {
        "name": "Slovakia",
        "flag": "🇸🇰"
      }
    ],
    "memberIds": [
      "1d9e6c73-ce5a-465d-ab1d-5f5a45e635cf",
      "b6a361d1-2fd2-4b8f-99a7-e4b2ec73316e"
    ]
  },
  {
    "id": "25d289aa-1439-4084-804f-ce95675eacdd",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/25d289aa-1439-4084-804f-ce95675eacdd.jpg",
    "description": "These narrow, red and white chevrons are very common in South Africa.",
    "category": "Bollards",
    "countries": [
      {
        "name": "South Africa",
        "flag": "🇿🇦"
      }
    ],
    "memberIds": [
      "25d289aa-1439-4084-804f-ce95675eacdd"
    ]
  },
  {
    "id": "2610ac17-18b3-40a3-a71b-764b3ede60fe",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/2610ac17-18b3-40a3-a71b-764b3ede60fe.jpg",
    "description": "Germany has these bollards featuring a white, vertical strip on the front and two white dots on the rear.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Germany",
        "flag": "🇩🇪"
      }
    ],
    "memberIds": [
      "2610ac17-18b3-40a3-a71b-764b3ede60fe"
    ]
  },
  {
    "id": "2a73a39a-a9e2-4f9a-87bd-bae88293645c",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/2a73a39a-a9e2-4f9a-87bd-bae88293645c.jpg",
    "description": "In Australia, bollards are typically white, featuring a red reflector on the front and a grey reflector on the back.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Australia",
        "flag": "🇦🇺"
      }
    ],
    "memberIds": [
      "2a73a39a-a9e2-4f9a-87bd-bae88293645c"
    ]
  },
  {
    "id": "339966f5-cde5-4dc7-9267-23bb038a6220",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/339966f5-cde5-4dc7-9267-23bb038a6220.jpg",
    "description": "You will regularly see a long row of these stone slabs in Bhutan. Sometimes you will see more elongated road side markers made from stone slabs.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Bhutan",
        "flag": "🇧🇹"
      }
    ],
    "memberIds": [
      "339966f5-cde5-4dc7-9267-23bb038a6220"
    ]
  },
  {
    "id": "364938f2-f720-472f-825f-bdf882f025cc",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/364938f2-f720-472f-825f-bdf882f025cc.jpg",
    "description": "There are two types of French bollard, both are the same distinct shape and different from typical European bollard shapes. This is the first type with a gray reflector strip running around it. The second type has a red reflector strip.",
    "category": "Bollards",
    "countries": [
      {
        "name": "France",
        "flag": "🇫🇷"
      }
    ],
    "memberIds": [
      "364938f2-f720-472f-825f-bdf882f025cc"
    ]
  },
  {
    "id": "44a37f02-2d2d-4df0-8365-aa4e7b605918",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/44a37f02-2d2d-4df0-8365-aa4e7b605918.jpg",
    "description": "Mexican bollards are typically white and cigarette-shaped, with a black section near the base of the bollard and a yellow section at the back.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Mexico",
        "flag": "🇲🇽"
      }
    ],
    "memberIds": [
      "44a37f02-2d2d-4df0-8365-aa4e7b605918"
    ]
  },
  {
    "id": "4de5297a-6389-4c58-82d9-71cb147a589b",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/4de5297a-6389-4c58-82d9-71cb147a589b.jpg",
    "description": "Swiss bollards are often this curved-cylindrical shape. This is the front of the bollard.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Switzerland",
        "flag": "🇨🇭"
      }
    ],
    "memberIds": [
      "4de5297a-6389-4c58-82d9-71cb147a589b"
    ]
  },
  {
    "id": "537f624b-15ab-4cdf-a1ef-7d7d5de5238a",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/537f624b-15ab-4cdf-a1ef-7d7d5de5238a.jpg",
    "description": "Polish bollards have a red diagonal stripe wrapping around the bollard.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Poland",
        "flag": "🇵🇱"
      }
    ],
    "memberIds": [
      "537f624b-15ab-4cdf-a1ef-7d7d5de5238a"
    ]
  },
  {
    "id": "5d24de05-139f-45ca-ad7c-a6dbaaa306d0",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/5d24de05-139f-45ca-ad7c-a6dbaaa306d0.jpg",
    "description": "The most common type of Ukrainian bollard features a red rectangle wider than those in Hungary, Bulgaria, Croatia, and North Macedonia. Typically, these bollards in Ukraine appear run-down, with the red rectangle often damaged.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Ukraine",
        "flag": "🇺🇦"
      }
    ],
    "memberIds": [
      "5d24de05-139f-45ca-ad7c-a6dbaaa306d0"
    ]
  },
  {
    "id": "5deb24a5-f529-4b74-b626-8c60cd04bc85",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/5deb24a5-f529-4b74-b626-8c60cd04bc85.jpg",
    "description": "Thai bollards have alternating black-and-white colors and have a square shape.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Thailand",
        "flag": "🇹🇭"
      }
    ],
    "memberIds": [
      "5deb24a5-f529-4b74-b626-8c60cd04bc85"
    ]
  },
  {
    "id": "5fd001c4-6397-4347-959f-7e53169838a2",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/5fd001c4-6397-4347-959f-7e53169838a2.jpg",
    "description": "Sri Lanka uses small white and black stone bollards.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Sri Lanka",
        "flag": "🇱🇰"
      }
    ],
    "memberIds": [
      "5fd001c4-6397-4347-959f-7e53169838a2"
    ]
  },
  {
    "id": "64150c91-bd0e-4f91-9d34-15a946d5974e",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/64150c91-bd0e-4f91-9d34-15a946d5974e.jpg",
    "description": "The most common bollards in Peru look like cigarettes. Sometimes they feature black stripes, but in other instances like here, they lack these stripes.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Peru",
        "flag": "🇵🇪"
      }
    ],
    "memberIds": [
      "64150c91-bd0e-4f91-9d34-15a946d5974e"
    ]
  },
  {
    "id": "64bbbb97-7b02-4020-8b88-698b4bb5ab00",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/64bbbb97-7b02-4020-8b88-698b4bb5ab00.jpg",
    "description": "Greece has wedge-shaped bollards with a rectangular reflector, which is red in the front and white on the back.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Greece",
        "flag": "🇬🇷"
      }
    ],
    "memberIds": [
      "64bbbb97-7b02-4020-8b88-698b4bb5ab00"
    ]
  },
  {
    "id": "651b294c-6267-44f7-91a0-37bcddd67da8",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/651b294c-6267-44f7-91a0-37bcddd67da8.jpg",
    "description": "Estonian bollards are cylindrical with a rectangular reflector in the front and two circular ones in the back.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Estonia",
        "flag": "🇪🇪"
      }
    ],
    "memberIds": [
      "651b294c-6267-44f7-91a0-37bcddd67da8"
    ]
  },
  {
    "id": "6c3d9612-c820-4f85-93cf-b22e4b192b90",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/6c3d9612-c820-4f85-93cf-b22e4b192b90.jpg",
    "description": "The main type of Serbian bollard resembles those in Slovenia and Montenegro, with the key difference being that the red rectangle on Serbian bollards is always positioned to one side, not in the center.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Serbia",
        "flag": "🇷🇸"
      }
    ],
    "memberIds": [
      "6c3d9612-c820-4f85-93cf-b22e4b192b90"
    ]
  },
  {
    "id": "fdc4a63b-709a-4608-89b7-5c4f0d762aa5",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/fdc4a63b-709a-4608-89b7-5c4f0d762aa5.jpg",
    "description": "This is the front view of the Montenegrin bollard.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Montenegro",
        "flag": "🇲🇪"
      },
      {
        "name": "Slovenia",
        "flag": "🇸🇮"
      }
    ],
    "memberIds": [
      "872ec114-376d-4fe1-8ddd-9d9fcbbba2ba",
      "fdc4a63b-709a-4608-89b7-5c4f0d762aa5"
    ]
  },
  {
    "id": "90c7ebb4-38e6-4bf7-b26b-7cd1e1b0362e",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/90c7ebb4-38e6-4bf7-b26b-7cd1e1b0362e.jpg",
    "description": "Uruguayan bollards are distinctive, with the front painted white and a rectangular reflector near the top.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Uruguay",
        "flag": "🇺🇾"
      }
    ],
    "memberIds": [
      "90c7ebb4-38e6-4bf7-b26b-7cd1e1b0362e"
    ]
  },
  {
    "id": "95a0c5d4-88c0-4c4d-bab1-71f23e0b7fab",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/95a0c5d4-88c0-4c4d-bab1-71f23e0b7fab.jpg",
    "description": "Albanian bollards have a unique design with a vertical red rectangle inside a black diagonal strip on the front, where the black part extends to the top of the bollard, a rarity in bollard designs. The rear of these bollards features a white rectangle instead of the front's red one.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Albania",
        "flag": "🇦🇱"
      },
      {
        "name": "Italy",
        "flag": "🇮🇹"
      }
    ],
    "memberIds": [
      "95a0c5d4-88c0-4c4d-bab1-71f23e0b7fab",
      "d10d0ea4-a58d-4363-8404-35012fef70b1"
    ]
  },
  {
    "id": "984d2c80-34f0-48ad-9809-5b09572b43a6",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/984d2c80-34f0-48ad-9809-5b09572b43a6.jpg",
    "description": "These bollards are a common sight throughout Turkey and resemble the Australian and Netherlands bollards however they have a slightly fatter rectangle in Turkey.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Turkey",
        "flag": "🇹🇷"
      }
    ],
    "memberIds": [
      "984d2c80-34f0-48ad-9809-5b09572b43a6"
    ]
  },
  {
    "id": "9b9c7593-7f05-44ca-9797-27fb19d047e8",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/9b9c7593-7f05-44ca-9797-27fb19d047e8.jpg",
    "description": "In Denmark, bollards have a distinctive appearance and are abundant throughout the country. The front of these bollards features a yellow section, which is absent on the rear.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Denmark",
        "flag": "🇩🇰"
      }
    ],
    "memberIds": [
      "9b9c7593-7f05-44ca-9797-27fb19d047e8"
    ]
  },
  {
    "id": "9c5f6685-03b3-4c67-8a27-244041d0d6c7",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/9c5f6685-03b3-4c67-8a27-244041d0d6c7.jpg",
    "description": "Finnish bollards appear cylindrical from the front, a shape not shared with bollards in other Nordic countries.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Finland",
        "flag": "🇫🇮"
      }
    ],
    "memberIds": [
      "9c5f6685-03b3-4c67-8a27-244041d0d6c7"
    ]
  },
  {
    "id": "9e0c7fbf-3254-4a1c-ae1e-38996dcd8033",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/9e0c7fbf-3254-4a1c-ae1e-38996dcd8033.jpg",
    "description": "In Sweden, bollards are typically black-and-white, often featuring a grey reflector. Near intersections, reflectors can be orange. These bollards come in various shapes, including wedge-shaped, round, or thin and curved.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Sweden",
        "flag": "🇸🇪"
      }
    ],
    "memberIds": [
      "9e0c7fbf-3254-4a1c-ae1e-38996dcd8033"
    ]
  },
  {
    "id": "a297feee-90ab-4ef7-9877-6f6435ec4bb3",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/a297feee-90ab-4ef7-9877-6f6435ec4bb3.jpg",
    "description": "Cambodian bollards are red and white. They can be striped or divided into just two sections as shown here.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Cambodia",
        "flag": "🇰🇭"
      }
    ],
    "memberIds": [
      "a297feee-90ab-4ef7-9877-6f6435ec4bb3"
    ]
  },
  {
    "id": "b255edef-f5bb-4c20-9fad-e09780eb9992",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/b255edef-f5bb-4c20-9fad-e09780eb9992.jpg",
    "description": "Malaysian bollards will often have the colours black, white, grey and red. Here is an example of a black & white bollard.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Malaysia",
        "flag": "🇲🇾"
      }
    ],
    "memberIds": [
      "b255edef-f5bb-4c20-9fad-e09780eb9992"
    ]
  },
  {
    "id": "f14ee420-bd12-4244-a63a-4df7f5a657be",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/f14ee420-bd12-4244-a63a-4df7f5a657be.jpg",
    "description": "Malaysian bollards will often have the colours black, white, grey and red. Here is an example of a white & red bollard.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Malaysia",
        "flag": "🇲🇾"
      }
    ],
    "memberIds": [
      "f14ee420-bd12-4244-a63a-4df7f5a657be"
    ]
  },
  {
    "id": "bc4731f5-6946-4424-9e8e-86af054b8191",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/bc4731f5-6946-4424-9e8e-86af054b8191.jpg",
    "description": "In Iceland, bollards are recognizable for their distinct yellow color and top edge.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Iceland",
        "flag": "🇮🇸"
      }
    ],
    "memberIds": [
      "bc4731f5-6946-4424-9e8e-86af054b8191"
    ]
  },
  {
    "id": "c8508f55-4472-4604-81fe-d6028377dd7b",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/c8508f55-4472-4604-81fe-d6028377dd7b.jpg",
    "description": "Spain uses wedge-shaped bollards with an orange rectangular reflector in the front and two white circular reflectors in the back. They are typically hollow.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Spain",
        "flag": "🇪🇸"
      }
    ],
    "memberIds": [
      "c8508f55-4472-4604-81fe-d6028377dd7b"
    ]
  },
  {
    "id": "dac8676d-fa5e-41a5-b825-2993716b2150",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/dac8676d-fa5e-41a5-b825-2993716b2150.jpg",
    "description": "Lithuania has wedge-style bollards, similar to many other European countries, with orange rectangular reflectors on the front and white ones on the back.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Lithuania",
        "flag": "🇱🇹"
      }
    ],
    "memberIds": [
      "dac8676d-fa5e-41a5-b825-2993716b2150"
    ]
  },
  {
    "id": "e23c96d5-d4ac-4ef6-9152-b6ee2ad10fe1",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/e23c96d5-d4ac-4ef6-9152-b6ee2ad10fe1.jpg",
    "description": "Latvian bollards are thin with a white rectangle on the front and two white circles on the back.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Latvia",
        "flag": "🇱🇻"
      }
    ],
    "memberIds": [
      "e23c96d5-d4ac-4ef6-9152-b6ee2ad10fe1"
    ]
  },
  {
    "id": "ec2ea5ea-aeea-4dc2-8ec2-5944687b0f87",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/ec2ea5ea-aeea-4dc2-8ec2-5944687b0f87.jpg",
    "description": "The front and back view of Japanese bollards.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Japan",
        "flag": "🇯🇵"
      }
    ],
    "memberIds": [
      "ec2ea5ea-aeea-4dc2-8ec2-5944687b0f87"
    ]
  },
  {
    "id": "f07a04f3-ef5d-42aa-bd01-863a00d3d6b7",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/f07a04f3-ef5d-42aa-bd01-863a00d3d6b7.jpg",
    "description": "The reflectors on the front of Austrian bollards are either blackish or dark red in colour. Seeing this black reflector and the black hat on the bollard is one of the easiest ways to tell that you are in Austria. No other countries have both of these features on their bollards.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Austria",
        "flag": "🇦🇹"
      }
    ],
    "memberIds": [
      "f07a04f3-ef5d-42aa-bd01-863a00d3d6b7"
    ]
  },
  {
    "id": "f3e2915d-3eec-42a8-9ffb-72b953be23c1",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/f3e2915d-3eec-42a8-9ffb-72b953be23c1.jpg",
    "description": "This is a Russian bollard.",
    "category": "Bollards",
    "countries": [
      {
        "name": "Russia",
        "flag": "🇷🇺"
      }
    ],
    "memberIds": [
      "f3e2915d-3eec-42a8-9ffb-72b953be23c1"
    ]
  },
  {
    "id": "ffd2ad65-b204-4d59-94ea-2f97d3720552",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/ffd2ad65-b204-4d59-94ea-2f97d3720552.jpg",
    "description": "In New Zealand, bollards have a red strip around the upper part of the bollard.",
    "category": "Bollards",
    "countries": [
      {
        "name": "New Zealand",
        "flag": "🇳🇿"
      }
    ],
    "memberIds": [
      "ffd2ad65-b204-4d59-94ea-2f97d3720552"
    ]
  },
  {
    "id": "11fe844c-8348-4d71-a478-51912987c85a",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/11fe844c-8348-4d71-a478-51912987c85a.jpg",
    "description": "Rickshaws featuring a bike at the front and two wheels at the back are common across other parts of Asia but they are especially common in Bangladesh. Bangladeshi vehicles drive on the left.",
    "category": "Cars",
    "countries": [
      {
        "name": "Bangladesh",
        "flag": "🇧🇩"
      }
    ],
    "memberIds": [
      "11fe844c-8348-4d71-a478-51912987c85a"
    ]
  },
  {
    "id": "58e2dcab-20c1-4489-aa83-c8aae2fa7b4c",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/58e2dcab-20c1-4489-aa83-c8aae2fa7b4c.jpg",
    "description": "Pink-colored taxis are unique to Mexico City, often marked with the letters 'CDMX', which stands for 'Ciudad de México'. This phrase is also frequently seen on various signs throughout Mexico City.",
    "category": "Cars",
    "countries": [
      {
        "name": "Mexico",
        "flag": "🇲🇽"
      }
    ],
    "memberIds": [
      "58e2dcab-20c1-4489-aa83-c8aae2fa7b4c"
    ]
  },
  {
    "id": "613e108c-6c74-4f92-ae04-06eae6423b91",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/613e108c-6c74-4f92-ae04-06eae6423b91.jpg",
    "description": "These brightly colored mini buses are common in the Philippines.",
    "category": "Cars",
    "countries": [
      {
        "name": "Philippines",
        "flag": "🇵🇭"
      }
    ],
    "memberIds": [
      "613e108c-6c74-4f92-ae04-06eae6423b91"
    ]
  },
  {
    "id": "6292b053-8d89-4155-ae46-5f9648e04255",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/6292b053-8d89-4155-ae46-5f9648e04255.jpg",
    "description": "Most Japanese cars have a boxy shape.",
    "category": "Cars",
    "countries": [
      {
        "name": "Japan",
        "flag": "🇯🇵"
      }
    ],
    "memberIds": [
      "6292b053-8d89-4155-ae46-5f9648e04255"
    ]
  },
  {
    "id": "7859ed90-e524-4328-b6a2-5255c7b92c11",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/7859ed90-e524-4328-b6a2-5255c7b92c11.jpg",
    "description": "The Philippines have many of these distinct rickshaw bikes with side cars.",
    "category": "Cars",
    "countries": [
      {
        "name": "Philippines",
        "flag": "🇵🇭"
      }
    ],
    "memberIds": [
      "7859ed90-e524-4328-b6a2-5255c7b92c11"
    ]
  },
  {
    "id": "a8295759-ab79-4427-9ef4-df2923b979e8",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/a8295759-ab79-4427-9ef4-df2923b979e8.jpg",
    "description": "In Colombia, taxis often have license plates printed on their side. These plates may sometimes be blurred, but if they are clear, they display the name of the city or area.",
    "category": "Cars",
    "countries": [
      {
        "name": "Colombia",
        "flag": "🇨🇴"
      }
    ],
    "memberIds": [
      "a8295759-ab79-4427-9ef4-df2923b979e8"
    ]
  },
  {
    "id": "ae74a175-8de4-458c-b45f-e31fcd8f2643",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/ae74a175-8de4-458c-b45f-e31fcd8f2643.jpg",
    "description": "In Rwanda, motorcyclists have to wear a red vest and helmet.",
    "category": "Cars",
    "countries": [
      {
        "name": "Rwanda",
        "flag": "🇷🇼"
      }
    ],
    "memberIds": [
      "ae74a175-8de4-458c-b45f-e31fcd8f2643"
    ]
  },
  {
    "id": "ca80d4d3-538f-4fa3-beff-5cfdbdf11ee4",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/ca80d4d3-538f-4fa3-beff-5cfdbdf11ee4.jpg",
    "description": "If you're in Latin America and you see Tuktuks, you're in Peru. No other Latin American country has them.",
    "category": "Cars",
    "countries": [
      {
        "name": "Peru",
        "flag": "🇵🇪"
      }
    ],
    "memberIds": [
      "ca80d4d3-538f-4fa3-beff-5cfdbdf11ee4"
    ]
  },
  {
    "id": "dd23d8ad-5e1a-4744-b69f-ef5d382e96f5",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/dd23d8ad-5e1a-4744-b69f-ef5d382e96f5.jpg",
    "description": "Hong Kong has a large number of these green and red taxis. You won’t have to travel too far before seeing one.",
    "category": "Cars",
    "countries": [
      {
        "name": "Hong Kong",
        "flag": "🇭🇰"
      }
    ],
    "memberIds": [
      "dd23d8ad-5e1a-4744-b69f-ef5d382e96f5"
    ]
  },
  {
    "id": "0bc71eb8-eea9-4bf6-8b13-c1f04576cd12",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/0bc71eb8-eea9-4bf6-8b13-c1f04576cd12.jpg",
    "description": "Madagascar has a small area of trekker coverage in the middle of the country that's fairly common on the Geoguessr \"World\" map.",
    "category": "Coverage",
    "countries": [
      {
        "name": "Madagascar",
        "flag": "🇲🇬"
      }
    ],
    "memberIds": [
      "0bc71eb8-eea9-4bf6-8b13-c1f04576cd12"
    ]
  },
  {
    "id": "6d38158e-e339-493d-a3f1-99831e6e1cfe",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/6d38158e-e339-493d-a3f1-99831e6e1cfe.jpg",
    "description": "Monaco, the second smallest country in the world, also has Geoguessr coverage. The city has tons of yachts, expensive buildings, as well as the distinctive harbor in the center and mountains in the background.",
    "category": "Coverage",
    "countries": [
      {
        "name": "Monaco",
        "flag": "🇲🇨"
      }
    ],
    "memberIds": [
      "6d38158e-e339-493d-a3f1-99831e6e1cfe"
    ]
  },
  {
    "id": "6f2abc87-f2c2-4196-bb22-ad248db31f72",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/6f2abc87-f2c2-4196-bb22-ad248db31f72.jpg",
    "description": "Hong Kong is easily recognizable due to its many skyscrapers along the large bay of water, combined with its many Chinese language signs.",
    "category": "Coverage",
    "countries": [
      {
        "name": "Hong Kong",
        "flag": "🇭🇰"
      }
    ],
    "memberIds": [
      "6f2abc87-f2c2-4196-bb22-ad248db31f72"
    ]
  },
  {
    "id": "7ffc4226-ab7d-4628-a620-994dbe602237",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/7ffc4226-ab7d-4628-a620-994dbe602237.jpg",
    "description": "When you see a dirt or gravel road in a Nordic country without other meaningful clues, Finland typically is the best option.",
    "category": "Coverage",
    "countries": [
      {
        "name": "Finland",
        "flag": "🇫🇮"
      }
    ],
    "memberIds": [
      "7ffc4226-ab7d-4628-a620-994dbe602237"
    ]
  },
  {
    "id": "8559f383-5800-4bd7-99ff-a091a4b8ec0f",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/8559f383-5800-4bd7-99ff-a091a4b8ec0f.jpg",
    "description": "India’s Street View footage was taken by an unofficial camera. It therefore appears different from all the standard generation imagery. The Indian camera is of low-quality, unique and easily recognisable. Everything appears slightly ‘foggy’.",
    "category": "Coverage",
    "countries": [
      {
        "name": "India",
        "flag": "🇮🇳"
      }
    ],
    "memberIds": [
      "8559f383-5800-4bd7-99ff-a091a4b8ec0f"
    ]
  },
  {
    "id": "85c0f570-e176-47a3-9382-58a980d3f0a3",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/85c0f570-e176-47a3-9382-58a980d3f0a3.jpg",
    "description": "In Nigeria, a white police car will often be following you. The following car can alternatively be a black police car, or a silver, white, black, or red SUV.",
    "category": "Coverage",
    "countries": [
      {
        "name": "Nigeria",
        "flag": "🇳🇬"
      }
    ],
    "memberIds": [
      "85c0f570-e176-47a3-9382-58a980d3f0a3"
    ]
  },
  {
    "id": "b4b544f3-8207-4afe-9bc6-9d87a888e24d",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/b4b544f3-8207-4afe-9bc6-9d87a888e24d.jpg",
    "description": "Street View coverage in Costa Rica is limited to footpaths as it was captured by a person walking around and not a car. A big clue in identifying Costa Rica is that you won’t be able to leave the footpath.",
    "category": "Coverage",
    "countries": [
      {
        "name": "Costa Rica",
        "flag": "🇨🇷"
      }
    ],
    "memberIds": [
      "b4b544f3-8207-4afe-9bc6-9d87a888e24d"
    ]
  },
  {
    "id": "d23221ab-9c49-493d-b436-95f1a64d10e9",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/d23221ab-9c49-493d-b436-95f1a64d10e9.jpg",
    "description": "In Montenegro, when panning upwards in the sky, rifts are often visible.",
    "category": "Coverage",
    "countries": [
      {
        "name": "Albania",
        "flag": "🇦🇱"
      },
      {
        "name": "Montenegro",
        "flag": "🇲🇪"
      }
    ],
    "memberIds": [
      "c835cab5-7bf4-4aa9-b540-fd9633aa7f6c",
      "d23221ab-9c49-493d-b436-95f1a64d10e9"
    ]
  },
  {
    "id": "109ea4e5-f2ab-4901-985e-6026461e9c04",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/109ea4e5-f2ab-4901-985e-6026461e9c04.jpg",
    "description": "In Malta, the cars drive on the left. The only other countries within Europe that drive on the left are the U.K. and Ireland. Malta looks much more Mediterranean than these places.",
    "category": "Driving Direction",
    "countries": [
      {
        "name": "Malta",
        "flag": "🇲🇹"
      }
    ],
    "memberIds": [
      "109ea4e5-f2ab-4901-985e-6026461e9c04"
    ]
  },
  {
    "id": "37ae455c-723a-44cc-8d16-20972e688448",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/37ae455c-723a-44cc-8d16-20972e688448.jpg",
    "description": "Cars drive on the right in American Samoa (which is rare for an island) and there is often a double yellow line in the centre of the road. The most populated island in American Samoa is Tutuila. This island features coverage along lots of roads and the island is more inhabited.",
    "category": "Driving Direction",
    "countries": [
      {
        "name": "American Samoa",
        "flag": "🇦🇸"
      }
    ],
    "memberIds": [
      "37ae455c-723a-44cc-8d16-20972e688448"
    ]
  },
  {
    "id": "7ccdb5f5-2b35-40e9-a003-2c2b8746754b",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/7ccdb5f5-2b35-40e9-a003-2c2b8746754b.jpg",
    "description": "In Eastern Russia, most cars have the steering wheel on the right-hand side, contrasting with Western Russia and almost all of Europe, where steering wheels are on the left side of the car.",
    "category": "Driving Direction",
    "countries": [
      {
        "name": "Russia",
        "flag": "🇷🇺"
      }
    ],
    "memberIds": [
      "7ccdb5f5-2b35-40e9-a003-2c2b8746754b"
    ]
  },
  {
    "id": "8fb29181-261f-4b48-9f55-0f99debc4bec",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/8fb29181-261f-4b48-9f55-0f99debc4bec.jpg",
    "description": "Vehicles drive on the left side of the road in Bermuda and there is most commonly a single, yellow centre line on the roads.",
    "category": "Driving Direction",
    "countries": [
      {
        "name": "Bermuda",
        "flag": "🇧🇲"
      }
    ],
    "memberIds": [
      "8fb29181-261f-4b48-9f55-0f99debc4bec"
    ]
  },
  {
    "id": "c24b04ad-426f-4899-8094-1c2a015c65c9",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/c24b04ad-426f-4899-8094-1c2a015c65c9.jpg",
    "description": "The Northern Mariana landscape features a large number of palm trees. The territory is very tropical feeling and there are often hills nearby. Cars drive on the right in the Northern Mariana Islands which is rare for an island area.",
    "category": "Driving Direction",
    "countries": [
      {
        "name": "Northern Mariana Islands",
        "flag": "🇲🇵"
      }
    ],
    "memberIds": [
      "c24b04ad-426f-4899-8094-1c2a015c65c9"
    ]
  },
  {
    "id": "ea4ed560-4512-46e1-9936-a351c5a8f378",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/ea4ed560-4512-46e1-9936-a351c5a8f378.jpg",
    "description": "Cars drive on the left in the US Virgin Islands, contrasting the US.",
    "category": "Driving Direction",
    "countries": [
      {
        "name": "U.S. Virgin Islands",
        "flag": "🇻🇮"
      }
    ],
    "memberIds": [
      "ea4ed560-4512-46e1-9936-a351c5a8f378"
    ]
  },
  {
    "id": "0885b686-50a8-4bfe-852a-7e5dc8622a0e",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/0885b686-50a8-4bfe-852a-7e5dc8622a0e.jpg",
    "description": "Tall mountains are a common fixture in Switzerland. The houses in Switzerland are often wooden and multi-storey with terracotta-coloured slanting roofs.",
    "category": "Flora",
    "countries": [
      {
        "name": "Switzerland",
        "flag": "🇨🇭"
      }
    ],
    "memberIds": [
      "0885b686-50a8-4bfe-852a-7e5dc8622a0e"
    ]
  },
  {
    "id": "1e975ca6-87c7-43bb-bd28-80f6b749ebba",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/1e975ca6-87c7-43bb-bd28-80f6b749ebba.jpg",
    "description": "Across most of Luxembourg, the country has undulating terrain. It's rarely steep and often consists of gentle slopes. It is rare to see flat land in Luxembourg (something that the Netherlands has a lot of). Much of the Luxembourg landscape consists of green grass fields.",
    "category": "Flora",
    "countries": [
      {
        "name": "Luxembourg",
        "flag": "🇱🇺"
      }
    ],
    "memberIds": [
      "1e975ca6-87c7-43bb-bd28-80f6b749ebba"
    ]
  },
  {
    "id": "4c5cfc3c-e08c-48da-bfce-6f5bafbf4e2d",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/4c5cfc3c-e08c-48da-bfce-6f5bafbf4e2d.jpg",
    "description": "In Australia, Eucalyptus trees are a prominent feature, typically tall with white bark.",
    "category": "Flora",
    "countries": [
      {
        "name": "Australia",
        "flag": "🇦🇺"
      }
    ],
    "memberIds": [
      "4c5cfc3c-e08c-48da-bfce-6f5bafbf4e2d"
    ]
  },
  {
    "id": "65bd4f2d-5a1f-42fa-b5ef-ce0df8f40ae7",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/65bd4f2d-5a1f-42fa-b5ef-ce0df8f40ae7.jpg",
    "description": "A typical Maltese scene comprises little vegetation other than grass, fields of different colours, a rock wall and everything in the landscape being close to the ground.",
    "category": "Flora",
    "countries": [
      {
        "name": "Malta",
        "flag": "🇲🇹"
      }
    ],
    "memberIds": [
      "65bd4f2d-5a1f-42fa-b5ef-ce0df8f40ae7"
    ]
  },
  {
    "id": "6787e30e-59db-412a-98f8-0657b99cc5c9",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/6787e30e-59db-412a-98f8-0657b99cc5c9.jpg",
    "description": "A typical scenario in Uruguay often includes overcast weather and landscapes dominated by open grasslands with gentle hills. The roads here are generally in poorer condition compared to those in neighboring countries.",
    "category": "Flora",
    "countries": [
      {
        "name": "Uruguay",
        "flag": "🇺🇾"
      }
    ],
    "memberIds": [
      "6787e30e-59db-412a-98f8-0657b99cc5c9"
    ]
  },
  {
    "id": "84ad0d71-991c-4a44-8694-66c62a778bef",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/84ad0d71-991c-4a44-8694-66c62a778bef.jpg",
    "description": "A portion of the Madagascar’s limited coverage includes the beach. This is mainly found along small parts of the east coast.",
    "category": "Flora",
    "countries": [
      {
        "name": "Madagascar",
        "flag": "🇲🇬"
      }
    ],
    "memberIds": [
      "84ad0d71-991c-4a44-8694-66c62a778bef"
    ]
  },
  {
    "id": "898ffe6a-08cc-44f2-bb06-8926d91a694a",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/898ffe6a-08cc-44f2-bb06-8926d91a694a.jpg",
    "description": "Norway's landscape is predominantly undulating, hilly, or mountainous, setting it apart from other Nordic countries, which are generally flat.",
    "category": "Flora",
    "countries": [
      {
        "name": "Norway",
        "flag": "🇳🇴"
      }
    ],
    "memberIds": [
      "898ffe6a-08cc-44f2-bb06-8926d91a694a"
    ]
  },
  {
    "id": "8c432df4-9ba6-4f7e-bdb9-1504a2852c1b",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/8c432df4-9ba6-4f7e-bdb9-1504a2852c1b.jpg",
    "description": "Palm trees are common in Tunisia. The architecture is normally white and has Mediterranean elements fused with Middle-Eastern elements. The sky is normally blue in Tunisia.",
    "category": "Flora",
    "countries": [
      {
        "name": "Tunisia",
        "flag": "🇹🇳"
      }
    ],
    "memberIds": [
      "8c432df4-9ba6-4f7e-bdb9-1504a2852c1b"
    ]
  },
  {
    "id": "93690e8c-80bc-49d5-8fcc-c465631527f7",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/93690e8c-80bc-49d5-8fcc-c465631527f7.jpg",
    "description": "Thailand is characterized by its tropical ambiance, with palm trees, thick green vegetation, and visible dirt common throughout the country.",
    "category": "Flora",
    "countries": [
      {
        "name": "Thailand",
        "flag": "🇹🇭"
      }
    ],
    "memberIds": [
      "93690e8c-80bc-49d5-8fcc-c465631527f7"
    ]
  },
  {
    "id": "949d4be6-26e1-425f-bad5-5ea14fe8c6bc",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/949d4be6-26e1-425f-bad5-5ea14fe8c6bc.jpg",
    "description": "South Africa's landscape is quite diverse. You can find anything from rocky, treeless mountains to dry landscape with red soil to vineyards and sugarcane plantations.",
    "category": "Flora",
    "countries": [
      {
        "name": "South Africa",
        "flag": "🇿🇦"
      }
    ],
    "memberIds": [
      "949d4be6-26e1-425f-bad5-5ea14fe8c6bc"
    ]
  },
  {
    "id": "9554350a-fbd6-495c-aff0-65c7ef2da05f",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/9554350a-fbd6-495c-aff0-65c7ef2da05f.jpg",
    "description": "Eswatini is green, very hilly, and typically has trees visible.",
    "category": "Flora",
    "countries": [
      {
        "name": "Eswatini",
        "flag": "🇸🇿"
      }
    ],
    "memberIds": [
      "9554350a-fbd6-495c-aff0-65c7ef2da05f"
    ]
  },
  {
    "id": "9b9355ce-b39b-45ae-aa94-0a3510b94017",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/9b9355ce-b39b-45ae-aa94-0a3510b94017.jpg",
    "description": "If you're on a dirt road in an open European-style field and you have no other clues, Estonia tends to be a good bet.",
    "category": "Flora",
    "countries": [
      {
        "name": "Estonia",
        "flag": "🇪🇪"
      }
    ],
    "memberIds": [
      "9b9355ce-b39b-45ae-aa94-0a3510b94017"
    ]
  },
  {
    "id": "acfde63d-574b-4f46-a6d7-51ba892c4928",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/acfde63d-574b-4f46-a6d7-51ba892c4928.jpg",
    "description": "In Brazil, particularly in the northern regions and central states like Goias, the soil often has a distinctive reddish color.",
    "category": "Flora",
    "countries": [
      {
        "name": "Brazil",
        "flag": "🇧🇷"
      }
    ],
    "memberIds": [
      "acfde63d-574b-4f46-a6d7-51ba892c4928"
    ]
  },
  {
    "id": "b9fef1d3-0375-43ca-925a-c4d6e45a07c9",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/b9fef1d3-0375-43ca-925a-c4d6e45a07c9.jpg",
    "description": "Japan’s northern most island- Hokkaido (and sometimes northern Honshu) house this unique cabbage looking vegetation.",
    "category": "Flora",
    "countries": [
      {
        "name": "Japan",
        "flag": "🇯🇵"
      }
    ],
    "memberIds": [
      "b9fef1d3-0375-43ca-925a-c4d6e45a07c9"
    ]
  },
  {
    "id": "becc0ffe-7cfe-4e97-be48-adb20e17a2e3",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/becc0ffe-7cfe-4e97-be48-adb20e17a2e3.jpg",
    "description": "It's common to see fern growing in forested areas in New Zealand.",
    "category": "Flora",
    "countries": [
      {
        "name": "New Zealand",
        "flag": "🇳🇿"
      }
    ],
    "memberIds": [
      "becc0ffe-7cfe-4e97-be48-adb20e17a2e3"
    ]
  },
  {
    "id": "c6b6b919-2c84-461f-bded-4fe4f279dca0",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/c6b6b919-2c84-461f-bded-4fe4f279dca0.jpg",
    "description": "Tunisia’s landscape has a real Middle-Eastern vibe.",
    "category": "Flora",
    "countries": [
      {
        "name": "Tunisia",
        "flag": "🇹🇳"
      }
    ],
    "memberIds": [
      "c6b6b919-2c84-461f-bded-4fe4f279dca0"
    ]
  },
  {
    "id": "c85fa8a5-0187-42a6-8788-089faabb21a0",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/c85fa8a5-0187-42a6-8788-089faabb21a0.jpg",
    "description": "Sri Lanka has a very tropical feel with many palm trees. It also can have distinct reddish soil. Generally, if you see palm trees with few other clues, Sri Lanka can be a reasonable guess.",
    "category": "Flora",
    "countries": [
      {
        "name": "Sri Lanka",
        "flag": "🇱🇰"
      }
    ],
    "memberIds": [
      "c85fa8a5-0187-42a6-8788-089faabb21a0"
    ]
  },
  {
    "id": "cdc5681b-575e-449c-9a77-a4b2ce785fd9",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/cdc5681b-575e-449c-9a77-a4b2ce785fd9.jpg",
    "description": "The Icelandic landscape is characterized by an absence of vegetation other than grass. Roads are usually flat, with hills and mountains visible in the distance and undulating terrain surrounding the roads.",
    "category": "Flora",
    "countries": [
      {
        "name": "Iceland",
        "flag": "🇮🇸"
      }
    ],
    "memberIds": [
      "cdc5681b-575e-449c-9a77-a4b2ce785fd9"
    ]
  },
  {
    "id": "cff2082c-6484-4738-874d-40ecf9bce492",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/cff2082c-6484-4738-874d-40ecf9bce492.jpg",
    "description": "In Ukraine, it's common to see the base of tree trunks painted white.",
    "category": "Flora",
    "countries": [
      {
        "name": "Ukraine",
        "flag": "🇺🇦"
      }
    ],
    "memberIds": [
      "cff2082c-6484-4738-874d-40ecf9bce492"
    ]
  },
  {
    "id": "d5860ff7-66b1-4ea3-9d5d-0ed45bc192ed",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/d5860ff7-66b1-4ea3-9d5d-0ed45bc192ed.jpg",
    "description": "A key identifier of Lesotho is its characteristic 'Lesotho mountains', which are bare and treeless, often showcasing tabletop-like shapes and distinct horizontal rocky ridgelines. Grass tends to be short in Lesotho.",
    "category": "Flora",
    "countries": [
      {
        "name": "Lesotho",
        "flag": "🇱🇸"
      }
    ],
    "memberIds": [
      "d5860ff7-66b1-4ea3-9d5d-0ed45bc192ed"
    ]
  },
  {
    "id": "dcd578ae-0137-49e1-abc7-2282911fb6e1",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/dcd578ae-0137-49e1-abc7-2282911fb6e1.jpg",
    "description": "Although Laos’ urban areas, where the Street View coverage exists, are flat, there are often visible hills or mountains in the background.",
    "category": "Flora",
    "countries": [
      {
        "name": "Laos",
        "flag": "🇱🇦"
      }
    ],
    "memberIds": [
      "dcd578ae-0137-49e1-abc7-2282911fb6e1"
    ]
  },
  {
    "id": "ea4867c3-59bf-4218-a3da-a8d4a8f84c34",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/ea4867c3-59bf-4218-a3da-a8d4a8f84c34.jpg",
    "description": "Bhutan is the most mountainous country in GeoGuessr. If you see tall mountains, mainly covered in trees, then there is a good chance you are in Bhutan.",
    "category": "Flora",
    "countries": [
      {
        "name": "Bhutan",
        "flag": "🇧🇹"
      }
    ],
    "memberIds": [
      "ea4867c3-59bf-4218-a3da-a8d4a8f84c34"
    ]
  },
  {
    "id": "f3619178-626b-4cb8-bdf8-a732859c65a4",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/f3619178-626b-4cb8-bdf8-a732859c65a4.jpg",
    "description": "Ugandan soil is typically very red.",
    "category": "Flora",
    "countries": [
      {
        "name": "Uganda",
        "flag": "🇺🇬"
      }
    ],
    "memberIds": [
      "f3619178-626b-4cb8-bdf8-a732859c65a4"
    ]
  },
  {
    "id": "fb87b79a-c4ee-47e8-a8a9-1e47611913b7",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/fb87b79a-c4ee-47e8-a8a9-1e47611913b7.jpg",
    "description": "In Australia, rolling hills suggest you are most likely in Tasmania or Victoria. The rest of the country is predominantly flat.",
    "category": "Flora",
    "countries": [
      {
        "name": "Australia",
        "flag": "🇦🇺"
      }
    ],
    "memberIds": [
      "fb87b79a-c4ee-47e8-a8a9-1e47611913b7"
    ]
  },
  {
    "id": "01f51ab2-12ea-4625-836b-bc33982090a4",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/01f51ab2-12ea-4625-836b-bc33982090a4.jpg",
    "description": "This is the Rwandan Google car. It can be white, black, or grey/brown. It's almost always visible, including its camera mount.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Rwanda",
        "flag": "🇷🇼"
      }
    ],
    "memberIds": [
      "01f51ab2-12ea-4625-836b-bc33982090a4"
    ]
  },
  {
    "id": "03fdfb7a-efed-489d-9a99-1230192108d4",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/03fdfb7a-efed-489d-9a99-1230192108d4.jpg",
    "description": "Kenya has a snorkel on the front of the Google Streetview car.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Kenya",
        "flag": "🇰🇪"
      }
    ],
    "memberIds": [
      "03fdfb7a-efed-489d-9a99-1230192108d4"
    ]
  },
  {
    "id": "09c9daaa-f25d-4490-89a6-e812d043b409",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/09c9daaa-f25d-4490-89a6-e812d043b409.jpg",
    "description": "In Iceland, the Street View car often has an aerial visible, and sometimes a section of the car painted in white, red, and blue can also be seen.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Iceland",
        "flag": "🇮🇸"
      }
    ],
    "memberIds": [
      "09c9daaa-f25d-4490-89a6-e812d043b409"
    ]
  },
  {
    "id": "0f89a7c7-f365-4c71-b762-be71e2630cf7",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/0f89a7c7-f365-4c71-b762-be71e2630cf7.jpg",
    "description": "In Madagascar, Streetview includes boat coverage. This coverage is particularly common on the Geoguessr World map.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Madagascar",
        "flag": "🇲🇬"
      }
    ],
    "memberIds": [
      "0f89a7c7-f365-4c71-b762-be71e2630cf7"
    ]
  },
  {
    "id": "15b0fdbe-56d1-4e55-b15c-32b488c059a8",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/15b0fdbe-56d1-4e55-b15c-32b488c059a8.jpg",
    "description": "New Kenya coverage (since 2022) has a different Google Streetview car than before. The truck can appear with a snorkel, antenna, both, or neither.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Kenya",
        "flag": "🇰🇪"
      }
    ],
    "memberIds": [
      "15b0fdbe-56d1-4e55-b15c-32b488c059a8"
    ]
  },
  {
    "id": "18112065-d056-460a-bc0a-38a57d34583c",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/18112065-d056-460a-bc0a-38a57d34583c.jpg",
    "description": "The front of the Street View car is normally this ghostly, black colour in Argentina.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Argentina",
        "flag": "🇦🇷"
      },
      {
        "name": "Uruguay",
        "flag": "🇺🇾"
      }
    ],
    "memberIds": [
      "18112065-d056-460a-bc0a-38a57d34583c",
      "c0a2666b-bf37-4b58-8ffe-52f6501dafde"
    ]
  },
  {
    "id": "1c12e790-5ddd-4430-9076-76d3e0c10fcd",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/1c12e790-5ddd-4430-9076-76d3e0c10fcd.jpg",
    "description": "The Street View car in Panama has this unique antenna that is found nowhere else on Earth. It should be visible when you pan down- although not necessarily as visible as this image.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Panama",
        "flag": "🇵🇦"
      }
    ],
    "memberIds": [
      "1c12e790-5ddd-4430-9076-76d3e0c10fcd"
    ]
  },
  {
    "id": "1d1ef5ea-113b-46c7-8812-a2b5698fe3e6",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/1d1ef5ea-113b-46c7-8812-a2b5698fe3e6.jpg",
    "description": "In 2023, Google released new, generation 4 Street View coverage across virtually the entire Germany. This means you should see the blue tinge of the Street View car if you pan down.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Germany",
        "flag": "🇩🇪"
      }
    ],
    "memberIds": [
      "1d1ef5ea-113b-46c7-8812-a2b5698fe3e6"
    ]
  },
  {
    "id": "24c09ed9-3173-4442-a541-d77908e0cdb0",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/24c09ed9-3173-4442-a541-d77908e0cdb0.jpg",
    "description": "Most of Ukraine has a red Google car with a long antenna visible.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Ukraine",
        "flag": "🇺🇦"
      }
    ],
    "memberIds": [
      "24c09ed9-3173-4442-a541-d77908e0cdb0"
    ]
  },
  {
    "id": "26a37855-a8b8-4621-b1d7-c441003e6d0e",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/26a37855-a8b8-4621-b1d7-c441003e6d0e.jpg",
    "description": "This lighter green Toyota follows the Street View car in Tunis and indeed everywhere in the northern part of Tunisia- north of Hammamet.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Tunisia",
        "flag": "🇹🇳"
      }
    ],
    "memberIds": [
      "26a37855-a8b8-4621-b1d7-c441003e6d0e"
    ]
  },
  {
    "id": "27c2c453-d687-4281-9a80-69a6ab41a89f",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/27c2c453-d687-4281-9a80-69a6ab41a89f.jpg",
    "description": "In south-western Kyrgyzstan, around the city of Osh, if you look in the left side-view mirror, you will see approximately 90% of the Kyrgyzstan silver car being reflected. In the remainder of Kyrgyzstan, you will only see approximately 60% of the Kyrgyzstan silver car being reflected.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Kyrgyzstan",
        "flag": "🇰🇬"
      }
    ],
    "memberIds": [
      "27c2c453-d687-4281-9a80-69a6ab41a89f"
    ]
  },
  {
    "id": "2d83589c-2645-459f-b352-eef711d797fd",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/2d83589c-2645-459f-b352-eef711d797fd.jpg",
    "description": "The generation 4 coverage in UEA was taken with this truck. It can only be found in Dubai and Sharjah.",
    "category": "Google Car",
    "countries": [
      {
        "name": "United Arab Emirates (UAE)",
        "flag": "🇦🇪"
      }
    ],
    "memberIds": [
      "2d83589c-2645-459f-b352-eef711d797fd"
    ]
  },
  {
    "id": "3aa5cbeb-f453-42f1-96fb-696110cbdaff",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/3aa5cbeb-f453-42f1-96fb-696110cbdaff.jpg",
    "description": "The Faroe Islands have a unique jagged green mountain landscape without trees.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Faroe Islands",
        "flag": "🇫🇴"
      }
    ],
    "memberIds": [
      "3aa5cbeb-f453-42f1-96fb-696110cbdaff"
    ]
  },
  {
    "id": "426e623c-77df-40e8-85d6-5ae8f822020b",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/426e623c-77df-40e8-85d6-5ae8f822020b.jpg",
    "description": "In Nigera's generation 3 coverage, you can sometimes see the Google car's roof rack. It sometimes shows the yellow-and-black rack pattern, which is unique to Nigeria.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Nigeria",
        "flag": "🇳🇬"
      }
    ],
    "memberIds": [
      "426e623c-77df-40e8-85d6-5ae8f822020b"
    ]
  },
  {
    "id": "4465e13f-21e4-42db-a7f3-a188caf77265",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/4465e13f-21e4-42db-a7f3-a188caf77265.jpg",
    "description": "The Jordan car is black if you pan down. This contrasts the white car of the UAE.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Jordan",
        "flag": "🇯🇴"
      }
    ],
    "memberIds": [
      "4465e13f-21e4-42db-a7f3-a188caf77265"
    ]
  },
  {
    "id": "4479601d-3534-4a42-9401-d5c241ce5886",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/4479601d-3534-4a42-9401-d5c241ce5886.jpg",
    "description": "When you pan down in India, one of the more common things you will see is a very large circular blur. You can sometimes see the rectangular car, as in this image.",
    "category": "Google Car",
    "countries": [
      {
        "name": "India",
        "flag": "🇮🇳"
      }
    ],
    "memberIds": [
      "4479601d-3534-4a42-9401-d5c241ce5886"
    ]
  },
  {
    "id": "497dbad3-9d6d-42b8-aa3f-16e44fa1274f",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/497dbad3-9d6d-42b8-aa3f-16e44fa1274f.jpg",
    "description": "In Uganda's national parks, the Google car has a black bar on the front of the car.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Uganda",
        "flag": "🇺🇬"
      }
    ],
    "memberIds": [
      "497dbad3-9d6d-42b8-aa3f-16e44fa1274f"
    ]
  },
  {
    "id": "539efe22-a5a6-4a1b-9e31-3886c5ecacfb",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/539efe22-a5a6-4a1b-9e31-3886c5ecacfb.jpg",
    "description": "In Senegal a silver or white truck cab is visible in the Generation 4 coverage. This is the white truck.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Senegal",
        "flag": "🇸🇳"
      }
    ],
    "memberIds": [
      "539efe22-a5a6-4a1b-9e31-3886c5ecacfb"
    ]
  },
  {
    "id": "c54088f6-a939-4053-be56-a8304b2634cd",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/c54088f6-a939-4053-be56-a8304b2634cd.jpg",
    "description": "In Senegal a silver or white truck cab is visible in the Generation 4 coverage. This is the silver truck.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Senegal",
        "flag": "🇸🇳"
      }
    ],
    "memberIds": [
      "c54088f6-a939-4053-be56-a8304b2634cd"
    ]
  },
  {
    "id": "554621dc-cec3-45dc-8983-3ce2fbb5c086",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/554621dc-cec3-45dc-8983-3ce2fbb5c086.jpg",
    "description": "Pakistan’s coverage in unique as it wasn’t captured by a car but rather a person. This means when you pan down, you should see the outline pictured above. A number of other countries around the world also have trekker coverage.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Pakistan",
        "flag": "🇵🇰"
      }
    ],
    "memberIds": [
      "554621dc-cec3-45dc-8983-3ce2fbb5c086"
    ]
  },
  {
    "id": "58308aff-efed-4ef8-9e15-ea64e563151b",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/58308aff-efed-4ef8-9e15-ea64e563151b.jpg",
    "description": "There is some boat coverage in one of the eastern harbors of Bermuda.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Bermuda",
        "flag": "🇧🇲"
      }
    ],
    "memberIds": [
      "58308aff-efed-4ef8-9e15-ea64e563151b"
    ]
  },
  {
    "id": "58e62131-ed60-450b-9b11-dc2a8f8f981b",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/58e62131-ed60-450b-9b11-dc2a8f8f981b.jpg",
    "description": "A car will often be beneath you in Tutuila, American Samoa. Other locations in American Samoa feature a person holding the Street View camera.",
    "category": "Google Car",
    "countries": [
      {
        "name": "American Samoa",
        "flag": "🇦🇸"
      }
    ],
    "memberIds": [
      "58e62131-ed60-450b-9b11-dc2a8f8f981b"
    ]
  },
  {
    "id": "59c720b4-40a4-4fa9-98d6-e37de618bad9",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/59c720b4-40a4-4fa9-98d6-e37de618bad9.jpg",
    "description": "In Colombia's Generation 3 Streetview coverage, a short, thick antenna is sometimes visible on black, white, or grey cars. In Generation 4 coverage, white or silver cars are common.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Colombia",
        "flag": "🇨🇴"
      }
    ],
    "memberIds": [
      "59c720b4-40a4-4fa9-98d6-e37de618bad9"
    ]
  },
  {
    "id": "5c685467-108b-4264-a337-5ef9e1d8afe1",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/5c685467-108b-4264-a337-5ef9e1d8afe1.jpg",
    "description": "If you look at the rear-left of the Guam car (right-side on the above picture), you will see a tiny bit of a bar sticking out- this distinguishes Guam from the Northern Mariana Islands.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Guam",
        "flag": "🇬🇺"
      }
    ],
    "memberIds": [
      "5c685467-108b-4264-a337-5ef9e1d8afe1"
    ]
  },
  {
    "id": "5fd61eb3-1171-4565-b119-a5bb915c3767",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/5fd61eb3-1171-4565-b119-a5bb915c3767.jpg",
    "description": "The Google car in Uganda is a boxy white SUV with square side mirrors.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Uganda",
        "flag": "🇺🇬"
      }
    ],
    "memberIds": [
      "5fd61eb3-1171-4565-b119-a5bb915c3767"
    ]
  },
  {
    "id": "5fecd0db-b004-40ae-bb90-d32c5150eb4d",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/5fecd0db-b004-40ae-bb90-d32c5150eb4d.jpg",
    "description": "A key way to identify North Macedonia is by the absence of an antenna on the Google Streetview car, a feature that is usually visible in most of Eastern Europe.",
    "category": "Google Car",
    "countries": [
      {
        "name": "North Macedonia",
        "flag": "🇲🇰"
      },
      {
        "name": "Serbia",
        "flag": "🇷🇸"
      }
    ],
    "memberIds": [
      "5fecd0db-b004-40ae-bb90-d32c5150eb4d",
      "baf20372-dfab-4fa3-b13e-a54965c1d237"
    ]
  },
  {
    "id": "62fdaa94-3dc1-4544-8e24-258101736126",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/62fdaa94-3dc1-4544-8e24-258101736126.jpg",
    "description": "The Nigerian Google car is a large pickup truck with the cab and bed often visible. It can be white or red.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Nigeria",
        "flag": "🇳🇬"
      }
    ],
    "memberIds": [
      "62fdaa94-3dc1-4544-8e24-258101736126"
    ]
  },
  {
    "id": "65a304ed-786f-4e18-a1a9-cbbc36294d81",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/65a304ed-786f-4e18-a1a9-cbbc36294d81.jpg",
    "description": "If you pan down in the Northern Mariana Islands you should see a thick blur beneath you. There is also an antenna extending from the front-right section of the Street View car.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Northern Mariana Islands",
        "flag": "🇲🇵"
      }
    ],
    "memberIds": [
      "65a304ed-786f-4e18-a1a9-cbbc36294d81"
    ]
  },
  {
    "id": "68df6658-3860-4726-ac5a-431b253d9136",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/68df6658-3860-4726-ac5a-431b253d9136.jpg",
    "description": "If you pan down in the US Virgin Islands, you will see a bulky ute (pick-up truck) that has the bars visible and a tray in the rear.",
    "category": "Google Car",
    "countries": [
      {
        "name": "U.S. Virgin Islands",
        "flag": "🇻🇮"
      }
    ],
    "memberIds": [
      "68df6658-3860-4726-ac5a-431b253d9136"
    ]
  },
  {
    "id": "6a85c58e-10ee-405b-9877-499732310389",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/6a85c58e-10ee-405b-9877-499732310389.jpg",
    "description": "The bars underneath the Street View car and side view mirrors are visible in many parts of Bangladesh however they don’t appear everywhere.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Bangladesh",
        "flag": "🇧🇩"
      }
    ],
    "memberIds": [
      "6a85c58e-10ee-405b-9877-499732310389"
    ]
  },
  {
    "id": "6ca29679-b508-40e5-b83b-51f844ea72b8",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/6ca29679-b508-40e5-b83b-51f844ea72b8.jpg",
    "description": "South Africa has Gen 2 camera coverage. You will often see the halo in the sky and/or the circular blur beneath the Street View car.",
    "category": "Google Car",
    "countries": [
      {
        "name": "South Africa",
        "flag": "🇿🇦"
      }
    ],
    "memberIds": [
      "6ca29679-b508-40e5-b83b-51f844ea72b8"
    ]
  },
  {
    "id": "6d716176-d764-4de7-9196-89a7f216f5c4",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/6d716176-d764-4de7-9196-89a7f216f5c4.jpg",
    "description": "The second variant of the Mongolian Street View car is the visible bars along with the red side view mirrors.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Mongolia",
        "flag": "🇲🇳"
      }
    ],
    "memberIds": [
      "6d716176-d764-4de7-9196-89a7f216f5c4"
    ]
  },
  {
    "id": "794706f4-557a-4ade-8e80-3fa279332f88",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/794706f4-557a-4ade-8e80-3fa279332f88.jpg",
    "description": "Street View coverage in Vietnam was recorded on a motorbike. In Vietnam you will either see the motorbike, the blurred outline of the motorbike or a helmet.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Vietnam",
        "flag": "🇻🇳"
      }
    ],
    "memberIds": [
      "794706f4-557a-4ade-8e80-3fa279332f88"
    ]
  },
  {
    "id": "8293f27c-dd00-4a55-8033-cb72ecc5a564",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/8293f27c-dd00-4a55-8033-cb72ecc5a564.jpg",
    "description": "In Bermuda’s official Street View coverage, you will see either a black truck, a jagged blurred car or both, as pictured below. This is all the same vehicle taking the Street View imagery, just sometimes the black truck has been completely blurred out.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Bermuda",
        "flag": "🇧🇲"
      }
    ],
    "memberIds": [
      "8293f27c-dd00-4a55-8033-cb72ecc5a564"
    ]
  },
  {
    "id": "87835301-c799-4460-8346-52c9c3a980c4",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/87835301-c799-4460-8346-52c9c3a980c4.jpg",
    "description": "Sri Lanka’s Google car in Generation 3 coverage has blue, white and red stripes, resembling the French flag.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Sri Lanka",
        "flag": "🇱🇰"
      }
    ],
    "memberIds": [
      "87835301-c799-4460-8346-52c9c3a980c4"
    ]
  },
  {
    "id": "94a0a9a8-39e9-4bc2-b337-04bad1651d88",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/94a0a9a8-39e9-4bc2-b337-04bad1651d88.jpg",
    "description": "Sri Lanka's Gen 4 coverage uses low-cam, meaning that (1) objects around you are seen from a lower vantage point, (2) roads look wider, (3) the Google car generally looks bigger and has a wide circular blur.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Sri Lanka",
        "flag": "🇱🇰"
      }
    ],
    "memberIds": [
      "94a0a9a8-39e9-4bc2-b337-04bad1651d88"
    ]
  },
  {
    "id": "96ad3257-362b-43cc-bfec-9fb7973faa7b",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/96ad3257-362b-43cc-bfec-9fb7973faa7b.jpg",
    "description": "A large part of Chile can be recognized by the white rear of the Google car being visible.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Chile",
        "flag": "🇨🇱"
      }
    ],
    "memberIds": [
      "96ad3257-362b-43cc-bfec-9fb7973faa7b"
    ]
  },
  {
    "id": "972ca4ac-81cc-42b8-903e-8cd8a37e01da",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/972ca4ac-81cc-42b8-903e-8cd8a37e01da.jpg",
    "description": "In the Faroe Islands you will see the Google Car with plain grey roof racks and side mirrors.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Faroe Islands",
        "flag": "🇫🇴"
      }
    ],
    "memberIds": [
      "972ca4ac-81cc-42b8-903e-8cd8a37e01da"
    ]
  },
  {
    "id": "9877a80e-2240-4c17-a663-a8637434045f",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/9877a80e-2240-4c17-a663-a8637434045f.jpg",
    "description": "In Senegal's generation 3 coverage, you can see the Google car's roof rack.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Senegal",
        "flag": "🇸🇳"
      }
    ],
    "memberIds": [
      "9877a80e-2240-4c17-a663-a8637434045f"
    ]
  },
  {
    "id": "9d1d2c33-8769-4deb-993f-38cc3bcc37c5",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/9d1d2c33-8769-4deb-993f-38cc3bcc37c5.jpg",
    "description": "Qatar features a white truck beneath you, similar to the UAE and Senegal.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Qatar",
        "flag": "🇶🇦"
      }
    ],
    "memberIds": [
      "9d1d2c33-8769-4deb-993f-38cc3bcc37c5"
    ]
  },
  {
    "id": "ad14cdb1-204d-4c71-ada5-4e9b8b70a02a",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/ad14cdb1-204d-4c71-ada5-4e9b8b70a02a.jpg",
    "description": "There is a simple meta that can typically inform you of whether you are in the western or eastern half of Mongolia. If the bars are filled in with black, rubber, you should be in Western Mongolia (or Ulan Bataar). If the bars aren’t filled in with black rubber, then you should be in the eastern half",
    "category": "Google Car",
    "countries": [
      {
        "name": "Mongolia",
        "flag": "🇲🇳"
      }
    ],
    "memberIds": [
      "ad14cdb1-204d-4c71-ada5-4e9b8b70a02a"
    ]
  },
  {
    "id": "b116d6a0-165b-4651-a483-30b519e0e872",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/b116d6a0-165b-4651-a483-30b519e0e872.jpg",
    "description": "If you pan down in Christmas Island, you will see the tray of a ute (pick-up truck). The tray is a light silver colour.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Christmas Island",
        "flag": "🇨🇽"
      }
    ],
    "memberIds": [
      "b116d6a0-165b-4651-a483-30b519e0e872"
    ]
  },
  {
    "id": "b698dcd2-4950-41e2-a1af-1a934dae3790",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/b698dcd2-4950-41e2-a1af-1a934dae3790.jpg",
    "description": "Part of Madagascar’s coverage includes a person walking, carrying the Street View camera around an elevated part of the capital, Antananarivo, with the city visible below.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Madagascar",
        "flag": "🇲🇬"
      }
    ],
    "memberIds": [
      "b698dcd2-4950-41e2-a1af-1a934dae3790"
    ]
  },
  {
    "id": "bd110dbc-088d-4bc0-b185-3df9eadfdacd",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/bd110dbc-088d-4bc0-b185-3df9eadfdacd.jpg",
    "description": "Kyrgyzstan has the bars under the car visible as well as black/white side mirrors.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Guatemala",
        "flag": "🇬🇹"
      },
      {
        "name": "Kyrgyzstan",
        "flag": "🇰🇬"
      }
    ],
    "memberIds": [
      "bd110dbc-088d-4bc0-b185-3df9eadfdacd",
      "e9c35087-7652-43cb-813c-06e616e1d69e"
    ]
  },
  {
    "id": "c1c91d09-60c5-4862-bdd8-6255422a4577",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/c1c91d09-60c5-4862-bdd8-6255422a4577.jpg",
    "description": "This dark green Mazda follows the Street View car in central and southern Tunisia- anywhere south of Hammamet. Also note the red and black license plate.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Tunisia",
        "flag": "🇹🇳"
      }
    ],
    "memberIds": [
      "c1c91d09-60c5-4862-bdd8-6255422a4577"
    ]
  },
  {
    "id": "c68d6beb-adaa-4a39-8ff7-de470ea7289f",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/c68d6beb-adaa-4a39-8ff7-de470ea7289f.jpg",
    "description": "Ghana's Google car has a visible roof rack with a black tape on the right end of the front bar.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Ghana",
        "flag": "🇬🇭"
      }
    ],
    "memberIds": [
      "c68d6beb-adaa-4a39-8ff7-de470ea7289f"
    ]
  },
  {
    "id": "d2b43b1b-601d-4a56-ac85-2e2cc9c90275",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/d2b43b1b-601d-4a56-ac85-2e2cc9c90275.jpg",
    "description": "If you pan down in the UAE, you will almost always see a white Street View car. This can be an easy way to tell the country apart from Jordan which has a black Street View car.",
    "category": "Google Car",
    "countries": [
      {
        "name": "United Arab Emirates (UAE)",
        "flag": "🇦🇪"
      }
    ],
    "memberIds": [
      "d2b43b1b-601d-4a56-ac85-2e2cc9c90275"
    ]
  },
  {
    "id": "d3dc7b76-975d-47d3-aad0-548ac0158ba3",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/d3dc7b76-975d-47d3-aad0-548ac0158ba3.jpg",
    "description": "In the few locations in Laos that are covered by Street View, you will see the bars and side view mirrors of the Street View car. These aren’t visible in Vientiane.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Laos",
        "flag": "🇱🇦"
      }
    ],
    "memberIds": [
      "d3dc7b76-975d-47d3-aad0-548ac0158ba3"
    ]
  },
  {
    "id": "df26f0e4-160e-452e-b11a-8fdc025d47d1",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/df26f0e4-160e-452e-b11a-8fdc025d47d1.jpg",
    "description": "In the area inland from Andavadoaka, the Street View coverage was captured on ox.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Madagascar",
        "flag": "🇲🇬"
      }
    ],
    "memberIds": [
      "df26f0e4-160e-452e-b11a-8fdc025d47d1"
    ]
  },
  {
    "id": "e1f3a32a-cf90-458f-b689-b2bc2c4f52d2",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/e1f3a32a-cf90-458f-b689-b2bc2c4f52d2.jpg",
    "description": "In American Samoa, you will commonly just see the back of a black ute if you pan down.",
    "category": "Google Car",
    "countries": [
      {
        "name": "American Samoa",
        "flag": "🇦🇸"
      }
    ],
    "memberIds": [
      "e1f3a32a-cf90-458f-b689-b2bc2c4f52d2"
    ]
  },
  {
    "id": "e38e95d2-9303-46b3-b532-5795bfa40724",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/e38e95d2-9303-46b3-b532-5795bfa40724.jpg",
    "description": "Ecuador has a white Google car equipped with a short and thick (\"stubby\") antenna.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Ecuador",
        "flag": "🇪🇨"
      }
    ],
    "memberIds": [
      "e38e95d2-9303-46b3-b532-5795bfa40724"
    ]
  },
  {
    "id": "edc71e7a-8fb7-4cf8-b64d-1f87f33416f0",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/edc71e7a-8fb7-4cf8-b64d-1f87f33416f0.jpg",
    "description": "This ‘camping equipment’ look is often found under the Street View car in Mongolia along with the bars.",
    "category": "Google Car",
    "countries": [
      {
        "name": "Mongolia",
        "flag": "🇲🇳"
      }
    ],
    "memberIds": [
      "edc71e7a-8fb7-4cf8-b64d-1f87f33416f0"
    ]
  },
  {
    "id": "103469b9-b824-4096-8cdd-83219c9dadc1",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/103469b9-b824-4096-8cdd-83219c9dadc1.jpg",
    "description": "In Latvia, guardrail reflectors are white or red.",
    "category": "Guardrails",
    "countries": [
      {
        "name": "Latvia",
        "flag": "🇱🇻"
      }
    ],
    "memberIds": [
      "103469b9-b824-4096-8cdd-83219c9dadc1"
    ]
  },
  {
    "id": "361e626a-844b-46a2-8f73-5b1a38561d64",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/361e626a-844b-46a2-8f73-5b1a38561d64.jpg",
    "description": "Ecuador frequently uses double guardrails, a feature that is much less common in other South American countries.",
    "category": "Guardrails",
    "countries": [
      {
        "name": "Ecuador",
        "flag": "🇪🇨"
      }
    ],
    "memberIds": [
      "361e626a-844b-46a2-8f73-5b1a38561d64"
    ]
  },
  {
    "id": "f2354f24-795e-4dbe-8624-ec6a06f1ae4d",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/f2354f24-795e-4dbe-8624-ec6a06f1ae4d.jpg",
    "description": "Slovakia uses a special type B guardrail that is wider in the middle section.",
    "category": "Guardrails",
    "countries": [
      {
        "name": "Czech Republic",
        "flag": "🇨🇿"
      },
      {
        "name": "Slovakia",
        "flag": "🇸🇰"
      }
    ],
    "memberIds": [
      "80eb1387-8c5a-4398-9e14-9c8152ea18e6",
      "f2354f24-795e-4dbe-8624-ec6a06f1ae4d"
    ]
  },
  {
    "id": "e3ad0b8e-ab23-4f9a-80b4-b49b1c48b6fb",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/e3ad0b8e-ab23-4f9a-80b4-b49b1c48b6fb.jpg",
    "description": "Lithuania's guardrail reflectors are orange. They are not present on all guardrails though.",
    "category": "Guardrails",
    "countries": [
      {
        "name": "Lithuania",
        "flag": "🇱🇹"
      }
    ],
    "memberIds": [
      "e3ad0b8e-ab23-4f9a-80b4-b49b1c48b6fb"
    ]
  },
  {
    "id": "f9e6278f-cff1-44ce-a5d4-b27760fd7626",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/f9e6278f-cff1-44ce-a5d4-b27760fd7626.jpg",
    "description": "Guardrails in Spain typically have orange reflectors. They are fairly common in Spain.",
    "category": "Guardrails",
    "countries": [
      {
        "name": "Spain",
        "flag": "🇪🇸"
      }
    ],
    "memberIds": [
      "f9e6278f-cff1-44ce-a5d4-b27760fd7626"
    ]
  },
  {
    "id": "01c1d046-ba98-4c2b-9b87-c4b1b17850d8",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/01c1d046-ba98-4c2b-9b87-c4b1b17850d8.jpg",
    "description": "This is Arabic, a language is largely spoken across the middle-east and northern Africa. You can recognise this written language due to its similarity to calligraphy and many of the words having a line underneath them.",
    "category": "Language",
    "countries": [
      {
        "name": "United Arab Emirates (UAE)",
        "flag": "🇦🇪"
      }
    ],
    "memberIds": [
      "01c1d046-ba98-4c2b-9b87-c4b1b17850d8"
    ]
  },
  {
    "id": "06874812-5f64-426f-b178-66ae4d1c5921",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/06874812-5f64-426f-b178-66ae4d1c5921.jpg",
    "description": "Senegal's official language is French.",
    "category": "Language",
    "countries": [
      {
        "name": "Senegal",
        "flag": "🇸🇳"
      }
    ],
    "memberIds": [
      "06874812-5f64-426f-b178-66ae4d1c5921"
    ]
  },
  {
    "id": "06c55e13-bed9-4330-ac12-1d8382986806",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/06c55e13-bed9-4330-ac12-1d8382986806.jpg",
    "description": "Estonian is similar to Finnish. Compared to the Baltic languages, the Õ and Ä characters are unique. Compared to Finnish, the Õ is unique.",
    "category": "Language",
    "countries": [
      {
        "name": "Estonia",
        "flag": "🇪🇪"
      }
    ],
    "memberIds": [
      "06c55e13-bed9-4330-ac12-1d8382986806"
    ]
  },
  {
    "id": "0ba2e7b6-03a7-47fc-a7fb-f7cbe309347c",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/0ba2e7b6-03a7-47fc-a7fb-f7cbe309347c.jpg",
    "description": "The main language spoken in Bangladesh is Bengali. Bengali is notable for having a horizontal line over its letters. The written language is different from Hindi as it sometimes has small triangles that point to the left.",
    "category": "Language",
    "countries": [
      {
        "name": "Bangladesh",
        "flag": "🇧🇩"
      }
    ],
    "memberIds": [
      "0ba2e7b6-03a7-47fc-a7fb-f7cbe309347c"
    ]
  },
  {
    "id": "135a559a-cb53-44c9-8c83-d969bfeb704a",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/135a559a-cb53-44c9-8c83-d969bfeb704a.jpg",
    "description": "The Ukrainian language, written in the Cyrillic script, includes several letters unique to it, as compared to Russian: ґ, і, ї, and є (distinct from э in Russian and Belarusian)",
    "category": "Language",
    "countries": [
      {
        "name": "Ukraine",
        "flag": "🇺🇦"
      }
    ],
    "memberIds": [
      "135a559a-cb53-44c9-8c83-d969bfeb704a"
    ]
  },
  {
    "id": "16be1281-eddb-4619-b7c9-be6c0d6baa92",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/16be1281-eddb-4619-b7c9-be6c0d6baa92.jpg",
    "description": "The Slovak language, similar in appearance to Czech for non-speakers, has distinct letters unique to it: Slovak includes Ľ, Ô, Ä, Ŕ, and Ĺ; Czech, on the other hand, uses Ř, Ě, and Ů.",
    "category": "Language",
    "countries": [
      {
        "name": "Slovakia",
        "flag": "🇸🇰"
      }
    ],
    "memberIds": [
      "16be1281-eddb-4619-b7c9-be6c0d6baa92"
    ]
  },
  {
    "id": "1fdb6af6-0553-4e15-8235-e5362565d18d",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/1fdb6af6-0553-4e15-8235-e5362565d18d.jpg",
    "description": "The key aspect distinguishing Korean from other East Asian written languages is their usage of circles for instance 요 and 안. Other than the idiosyncratic circles, Korean looks quite blocky and rigid in its writing.",
    "category": "Language",
    "countries": [
      {
        "name": "South Korea",
        "flag": "🇰🇷"
      }
    ],
    "memberIds": [
      "1fdb6af6-0553-4e15-8235-e5362565d18d"
    ]
  },
  {
    "id": "a4c4c6aa-3e8d-4784-997c-c5abbbb23dac",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/a4c4c6aa-3e8d-4784-997c-c5abbbb23dac.jpg",
    "description": "The Norwegian language uses the special characters å, æ, and ø.",
    "category": "Language",
    "countries": [
      {
        "name": "Denmark",
        "flag": "🇩🇰"
      },
      {
        "name": "Norway",
        "flag": "🇳🇴"
      }
    ],
    "memberIds": [
      "268af612-8860-4f32-97f4-dc098cfc8b7c",
      "a4c4c6aa-3e8d-4784-997c-c5abbbb23dac"
    ]
  },
  {
    "id": "417648ae-556f-4a3f-bf50-d026b8e68545",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/417648ae-556f-4a3f-bf50-d026b8e68545.jpg",
    "description": "The Swedish language uses the special characters å, ä, and ö.",
    "category": "Language",
    "countries": [
      {
        "name": "Sweden",
        "flag": "🇸🇪"
      }
    ],
    "memberIds": [
      "417648ae-556f-4a3f-bf50-d026b8e68545"
    ]
  },
  {
    "id": "2acb1552-45c8-4659-a0ec-b4de406a1f6f",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/2acb1552-45c8-4659-a0ec-b4de406a1f6f.jpg",
    "description": "In Montenegro, while both Cyrillic and Latin scripts appear on the GeoGuessr map, Latin script is more commonly seen on signs. Latin Montenegrin features the letters: Č, Š, and Ž, as well as Ć, Ś, and Ž.",
    "category": "Language",
    "countries": [
      {
        "name": "Montenegro",
        "flag": "🇲🇪"
      }
    ],
    "memberIds": [
      "2acb1552-45c8-4659-a0ec-b4de406a1f6f"
    ]
  },
  {
    "id": "31031f39-baa8-4d66-944c-e4db6ebd26ee",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/31031f39-baa8-4d66-944c-e4db6ebd26ee.jpg",
    "description": "The Indonesian language is very similar to Malaysian. Indonesian is influenced by Dutch and Malaysian by English. It's often hard to distinguish the two though.",
    "category": "Language",
    "countries": [
      {
        "name": "Indonesia",
        "flag": "🇮🇩"
      },
      {
        "name": "Malaysia",
        "flag": "🇲🇾"
      }
    ],
    "memberIds": [
      "31031f39-baa8-4d66-944c-e4db6ebd26ee",
      "9f1b0ca6-e4b4-406b-908d-728742b98cae"
    ]
  },
  {
    "id": "37566e7e-6b6e-40a7-beea-063b5cceda7c",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/37566e7e-6b6e-40a7-beea-063b5cceda7c.jpg",
    "description": "Bulgaria predominantly uses Cyrillic. There are no distinguishing Cyrillic letters unique to Bulgarian Cyrillic.",
    "category": "Language",
    "countries": [
      {
        "name": "Bulgaria",
        "flag": "🇧🇬"
      }
    ],
    "memberIds": [
      "37566e7e-6b6e-40a7-beea-063b5cceda7c"
    ]
  },
  {
    "id": "3f1bfb51-2fad-4427-872c-cc9ebf641773",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/3f1bfb51-2fad-4427-872c-cc9ebf641773.jpg",
    "description": "This language is spoken in Taiwan, Hong Kong, Macau and China. Chinese tends to have more complicated characters than Japanese and Korean. Chinese characters tend to be made up of more strokes than Japanese. For example, 麼 and 名.",
    "category": "Language",
    "countries": [
      {
        "name": "China",
        "flag": "🇨🇳"
      },
      {
        "name": "Hong Kong",
        "flag": "🇭🇰"
      },
      {
        "name": "Taiwan",
        "flag": "🇹🇼"
      }
    ],
    "memberIds": [
      "3f1bfb51-2fad-4427-872c-cc9ebf641773",
      "5f8963bb-9a89-458f-bb43-5ac411aaa211",
      "a6457dbb-95f7-4810-8604-19c0d4825477"
    ]
  },
  {
    "id": "4325863b-e9b3-4703-bdd0-2d7c3bc20c70",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/4325863b-e9b3-4703-bdd0-2d7c3bc20c70.jpg",
    "description": "English words are common in the Philippines because English is one of the country's two official languages.",
    "category": "Language",
    "countries": [
      {
        "name": "Philippines",
        "flag": "🇵🇭"
      }
    ],
    "memberIds": [
      "4325863b-e9b3-4703-bdd0-2d7c3bc20c70"
    ]
  },
  {
    "id": "458694be-79f2-4603-8bd0-f6d0f5a930b1",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/458694be-79f2-4603-8bd0-f6d0f5a930b1.jpg",
    "description": "The primary language in India is Hindi. This language is rather similar to Bengali however there are some subtle differences. You can recognise Hindi for letters that resemble upside-down and backwards lowercase ‘h’. Hindi also tends to have letters that look like backwards capital ‘F’.",
    "category": "Language",
    "countries": [
      {
        "name": "India",
        "flag": "🇮🇳"
      }
    ],
    "memberIds": [
      "458694be-79f2-4603-8bd0-f6d0f5a930b1"
    ]
  },
  {
    "id": "4dce16ff-ef01-45d9-977f-f51fe3dc6190",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/4dce16ff-ef01-45d9-977f-f51fe3dc6190.jpg",
    "description": "Italian is spoken across Italy and in southern Switzerland. Italian can be recognised as most of its words end in a vowel. In some cases, every single word in Italian sentences ends in a vowel.",
    "category": "Language",
    "countries": [
      {
        "name": "Italy",
        "flag": "🇮🇹"
      }
    ],
    "memberIds": [
      "4dce16ff-ef01-45d9-977f-f51fe3dc6190"
    ]
  },
  {
    "id": "541d6917-8880-4071-b4aa-2a8b409d7d13",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/541d6917-8880-4071-b4aa-2a8b409d7d13.jpg",
    "description": "Japanese is different in that is uses many simple curved strokes that make up their characters such as ノ, シ, い and く.",
    "category": "Language",
    "countries": [
      {
        "name": "Japan",
        "flag": "🇯🇵"
      }
    ],
    "memberIds": [
      "541d6917-8880-4071-b4aa-2a8b409d7d13"
    ]
  },
  {
    "id": "5a4b45c1-82d5-40c5-883e-96e86f0b5912",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/5a4b45c1-82d5-40c5-883e-96e86f0b5912.jpg",
    "description": "The Albanian language is distinctive for its frequent use of the letters q, j, and k, and it includes the distinct characters ç and ë.",
    "category": "Language",
    "countries": [
      {
        "name": "Albania",
        "flag": "🇦🇱"
      }
    ],
    "memberIds": [
      "5a4b45c1-82d5-40c5-883e-96e86f0b5912"
    ]
  },
  {
    "id": "695d2113-96e3-47f4-adfe-4b8add3ee374",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/695d2113-96e3-47f4-adfe-4b8add3ee374.jpg",
    "description": "In Indonesia, many signs display the abbreviation 'Jl.', which stands for 'Jalan', meaning street.",
    "category": "Language",
    "countries": [
      {
        "name": "Indonesia",
        "flag": "🇮🇩"
      }
    ],
    "memberIds": [
      "695d2113-96e3-47f4-adfe-4b8add3ee374"
    ]
  },
  {
    "id": "6e785a69-36f3-4b20-8d5a-85ed43435ea6",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/6e785a69-36f3-4b20-8d5a-85ed43435ea6.jpg",
    "description": "The Dutch language appears across the Netherlands. It can often be recognised due to an abundance of ‘z’ and ‘w’ letters as well as double letters such as ‘ee’. The letters ‘i’ and ‘j’ also commonly appear together as ‘ij.’",
    "category": "Language",
    "countries": [
      {
        "name": "Netherlands",
        "flag": "🇳🇱"
      }
    ],
    "memberIds": [
      "6e785a69-36f3-4b20-8d5a-85ed43435ea6"
    ]
  },
  {
    "id": "723aa18d-ed6f-43bc-9216-5bd6025cbb6c",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/723aa18d-ed6f-43bc-9216-5bd6025cbb6c.jpg",
    "description": "Polish language is identifiable by frequent use of the letter \"z\" and the unique \"ł\" (Ł). Other commonly seen letters include j, w, and y. Additionally, Polish includes letters like ó, ż, ś, ę, and ń.",
    "category": "Language",
    "countries": [
      {
        "name": "Poland",
        "flag": "🇵🇱"
      }
    ],
    "memberIds": [
      "723aa18d-ed6f-43bc-9216-5bd6025cbb6c"
    ]
  },
  {
    "id": "764eae4c-7872-475d-804b-b7c7ccd6887c",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/764eae4c-7872-475d-804b-b7c7ccd6887c.jpg",
    "description": "The Thai language can easily be identified by its abundance of small circles on the ends of many letters.",
    "category": "Language",
    "countries": [
      {
        "name": "Thailand",
        "flag": "🇹🇭"
      }
    ],
    "memberIds": [
      "764eae4c-7872-475d-804b-b7c7ccd6887c"
    ]
  },
  {
    "id": "7921af4b-9750-4421-b468-2ef5e9386e85",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/7921af4b-9750-4421-b468-2ef5e9386e85.jpg",
    "description": "Slovene includes special letters Č, Š, and Ž and is closely related to Croatian, Serbian, and Montenegrin.",
    "category": "Language",
    "countries": [
      {
        "name": "Slovenia",
        "flag": "🇸🇮"
      }
    ],
    "memberIds": [
      "7921af4b-9750-4421-b468-2ef5e9386e85"
    ]
  },
  {
    "id": "815b32f5-edda-44bc-b59e-4b1a32ecf408",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/815b32f5-edda-44bc-b59e-4b1a32ecf408.jpg",
    "description": "Khmer, the language in Cambodia, can be identified by the small hooks on the top of almost every symbol, which point to the right.",
    "category": "Language",
    "countries": [
      {
        "name": "Cambodia",
        "flag": "🇰🇭"
      }
    ],
    "memberIds": [
      "815b32f5-edda-44bc-b59e-4b1a32ecf408"
    ]
  },
  {
    "id": "8331a236-106b-4736-beca-05a334da5fd8",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/8331a236-106b-4736-beca-05a334da5fd8.jpg",
    "description": "The Greek language has a unique alphabet. It can look a bit like Cyrillic, but generally has softer shaped letters.",
    "category": "Language",
    "countries": [
      {
        "name": "Greece",
        "flag": "🇬🇷"
      }
    ],
    "memberIds": [
      "8331a236-106b-4736-beca-05a334da5fd8"
    ]
  },
  {
    "id": "8b5266aa-0bbc-479b-8b61-480a39919807",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/8b5266aa-0bbc-479b-8b61-480a39919807.jpg",
    "description": "Brazil uses the Portuguese language. To distinguish it from Spanish, note that it includes the 'Ç' and 'ã' symbols, which do not occur in Spanish. Also, many Portuguese words end in 'ção'.",
    "category": "Language",
    "countries": [
      {
        "name": "Brazil",
        "flag": "🇧🇷"
      }
    ],
    "memberIds": [
      "8b5266aa-0bbc-479b-8b61-480a39919807"
    ]
  },
  {
    "id": "8d85084c-7f05-45f3-815a-50e24790d30f",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/8d85084c-7f05-45f3-815a-50e24790d30f.jpg",
    "description": "Romanian, a Romance language similar to Italian, includes special letters such as ă, ș, and ț.",
    "category": "Language",
    "countries": [
      {
        "name": "Romania",
        "flag": "🇷🇴"
      }
    ],
    "memberIds": [
      "8d85084c-7f05-45f3-815a-50e24790d30f"
    ]
  },
  {
    "id": "9aeac877-6185-4fba-820a-4be0ac0f985e",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/9aeac877-6185-4fba-820a-4be0ac0f985e.jpg",
    "description": "Only Czechia uses the letters Ř, Ě, and Ů.",
    "category": "Language",
    "countries": [
      {
        "name": "Czech Republic",
        "flag": "🇨🇿"
      }
    ],
    "memberIds": [
      "9aeac877-6185-4fba-820a-4be0ac0f985e"
    ]
  },
  {
    "id": "9bd439c8-2ce4-4beb-b615-52068f0d18e3",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/9bd439c8-2ce4-4beb-b615-52068f0d18e3.jpg",
    "description": "Palestine has Arabic as its dominant language. Arabic looks similar to calligraphy and many letters have horizontal lines underneath them. This language contrasts Hebrew which is predominant in Israel.",
    "category": "Language",
    "countries": [
      {
        "name": "Palestine",
        "flag": "🇵🇸"
      }
    ],
    "memberIds": [
      "9bd439c8-2ce4-4beb-b615-52068f0d18e3"
    ]
  },
  {
    "id": "9d346406-3b04-4aeb-9b3c-92baafe9e5d4",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/9d346406-3b04-4aeb-9b3c-92baafe9e5d4.jpg",
    "description": "In this image, there is a German word with ‘ss’ used as opposed to ‘ß’. The ‘ss’ is used in Switzerland whilst the ‘ß’ is used in Austria and Germany.",
    "category": "Language",
    "countries": [
      {
        "name": "Switzerland",
        "flag": "🇨🇭"
      }
    ],
    "memberIds": [
      "9d346406-3b04-4aeb-9b3c-92baafe9e5d4"
    ]
  },
  {
    "id": "9d7363ed-cd5d-402b-986e-cb9522814e2a",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/9d7363ed-cd5d-402b-986e-cb9522814e2a.jpg",
    "description": "Latvian is a Baltic language with special characters that have a horizontal line on top, like ā, ē, ī, ō, ū. It also has the special characters š, ļ, ķ, and ņ.",
    "category": "Language",
    "countries": [
      {
        "name": "Latvia",
        "flag": "🇱🇻"
      }
    ],
    "memberIds": [
      "9d7363ed-cd5d-402b-986e-cb9522814e2a"
    ]
  },
  {
    "id": "9de92a2b-e1e9-46b7-8668-da0cbd2e2b44",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/9de92a2b-e1e9-46b7-8668-da0cbd2e2b44.jpg",
    "description": "Macedonian, written in the Cyrillic script, includes road signs with Latin text, although most other signs are exclusively in Cyrillic. Unique to Macedonian are the letters ‘Ѓ’ and ‘Ќ’. The letters ‘Љ’, ‘Њ’, and ‘Џ’ are shared only with Serbian.",
    "category": "Language",
    "countries": [
      {
        "name": "North Macedonia",
        "flag": "🇲🇰"
      }
    ],
    "memberIds": [
      "9de92a2b-e1e9-46b7-8668-da0cbd2e2b44"
    ]
  },
  {
    "id": "9f00bf9f-e0d0-428c-8968-9b91b7f0d07b",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/9f00bf9f-e0d0-428c-8968-9b91b7f0d07b.jpg",
    "description": "Serbian uses both Cyrillic and Latin scripts. Unique to Serbian Cyrillic are these letters: Ђ ђ Ћ ћ",
    "category": "Language",
    "countries": [
      {
        "name": "Serbia",
        "flag": "🇷🇸"
      }
    ],
    "memberIds": [
      "9f00bf9f-e0d0-428c-8968-9b91b7f0d07b"
    ]
  },
  {
    "id": "b4bc23f8-28e3-4738-b1d1-d68c118c05cc",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/b4bc23f8-28e3-4738-b1d1-d68c118c05cc.jpg",
    "description": "Seeing the letter ‘ş’ or the letter ‘c’ with a hook underneath in a useful way to confirm that you are in Turkey.",
    "category": "Language",
    "countries": [
      {
        "name": "Turkey",
        "flag": "🇹🇷"
      }
    ],
    "memberIds": [
      "b4bc23f8-28e3-4738-b1d1-d68c118c05cc"
    ]
  },
  {
    "id": "c141c99c-9425-4459-ac2d-06bd2a806e21",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/c141c99c-9425-4459-ac2d-06bd2a806e21.jpg",
    "description": "German is spoken across Germany and Austria. It’s also spoken in most of Switzerland, north Italy and a tiny speck of eastern Belgium. The umlaut appears regularly in German: ä, ü and ö. If you see the letter ß you are in Germany or Austria, not Switzerland which uses ‘ss’ in place of ß.",
    "category": "Language",
    "countries": [
      {
        "name": "Germany",
        "flag": "🇩🇪"
      }
    ],
    "memberIds": [
      "c141c99c-9425-4459-ac2d-06bd2a806e21"
    ]
  },
  {
    "id": "c2522a10-e4ad-46ac-b843-887968773d37",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/c2522a10-e4ad-46ac-b843-887968773d37.jpg",
    "description": "Lithuanian is a Baltic language. It has the unique special character ė. It shares the special characters š, ž, and č with Latvian.",
    "category": "Language",
    "countries": [
      {
        "name": "Lithuania",
        "flag": "🇱🇹"
      }
    ],
    "memberIds": [
      "c2522a10-e4ad-46ac-b843-887968773d37"
    ]
  },
  {
    "id": "c9698e32-727d-4925-b358-16663c9d45a9",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/c9698e32-727d-4925-b358-16663c9d45a9.jpg",
    "description": "The Russian language uses the Cyrillic script.",
    "category": "Language",
    "countries": [
      {
        "name": "Russia",
        "flag": "🇷🇺"
      }
    ],
    "memberIds": [
      "c9698e32-727d-4925-b358-16663c9d45a9"
    ]
  },
  {
    "id": "cb27b566-9849-4284-b415-e5f2e93f9753",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/cb27b566-9849-4284-b415-e5f2e93f9753.jpg",
    "description": "Sinhala, the primary language in Sri Lanka, has many letters that look like a \"C\" forwards, backwards, or upside down. It appears quite \"curvy\".",
    "category": "Language",
    "countries": [
      {
        "name": "Sri Lanka",
        "flag": "🇱🇰"
      }
    ],
    "memberIds": [
      "cb27b566-9849-4284-b415-e5f2e93f9753"
    ]
  },
  {
    "id": "d0d1e1df-973d-4a48-bf08-8579aa7b6b3a",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/d0d1e1df-973d-4a48-bf08-8579aa7b6b3a.jpg",
    "description": "The Icelandic language is fairly unique and uses the unique characters Þ and ð, amongst other special characters.",
    "category": "Language",
    "countries": [
      {
        "name": "Iceland",
        "flag": "🇮🇸"
      }
    ],
    "memberIds": [
      "d0d1e1df-973d-4a48-bf08-8579aa7b6b3a"
    ]
  },
  {
    "id": "d2be37b4-6924-4476-916a-785c2fea3192",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/d2be37b4-6924-4476-916a-785c2fea3192.jpg",
    "description": "The Finnish language uses the special characters ä and ö. It often has double vowels and many long words.",
    "category": "Language",
    "countries": [
      {
        "name": "Finland",
        "flag": "🇫🇮"
      }
    ],
    "memberIds": [
      "d2be37b4-6924-4476-916a-785c2fea3192"
    ]
  },
  {
    "id": "dcd0ff75-0803-41b4-ba5c-e1041645192e",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/dcd0ff75-0803-41b4-ba5c-e1041645192e.jpg",
    "description": "Croatian is a slavic language with unique characters such as ž, š, and ć. There are a high occurrence of j and z in Croatian.",
    "category": "Language",
    "countries": [
      {
        "name": "Croatia",
        "flag": "🇭🇷"
      }
    ],
    "memberIds": [
      "dcd0ff75-0803-41b4-ba5c-e1041645192e"
    ]
  },
  {
    "id": "e1c82b33-48b5-4de2-9f50-398940ee6ba3",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/e1c82b33-48b5-4de2-9f50-398940ee6ba3.jpg",
    "description": "This is Hebrew, a language is spoken in Israel.",
    "category": "Language",
    "countries": [
      {
        "name": "Israel",
        "flag": "🇮🇱"
      }
    ],
    "memberIds": [
      "e1c82b33-48b5-4de2-9f50-398940ee6ba3"
    ]
  },
  {
    "id": "ea19c9c2-85b1-4f3b-9b24-f91e4bed2361",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/ea19c9c2-85b1-4f3b-9b24-f91e4bed2361.jpg",
    "description": "The Hungarian language is notable for its vowels marked with one or two lines, resembling apostrophes. The letters ő and ű are unique to Hungarian, featuring double italic lines. However, ö and ü also appear in Hungarian, similar to their use in other languages like German.",
    "category": "Language",
    "countries": [
      {
        "name": "Hungary",
        "flag": "🇭🇺"
      }
    ],
    "memberIds": [
      "ea19c9c2-85b1-4f3b-9b24-f91e4bed2361"
    ]
  },
  {
    "id": "fb305f3c-7f70-4152-811c-cff427c8b19e",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/fb305f3c-7f70-4152-811c-cff427c8b19e.jpg",
    "description": "This language is spoken in Laos. It is fairly similar visually to the Thai language as it contains small circles in some characters. You can distinguish it from Thai by looking for curved letters. The Lao written language has virtually every part of every character curved. This contrasts the Thai wr",
    "category": "Language",
    "countries": [
      {
        "name": "Laos",
        "flag": "🇱🇦"
      }
    ],
    "memberIds": [
      "fb305f3c-7f70-4152-811c-cff427c8b19e"
    ]
  },
  {
    "id": "00f219bd-10bb-48d1-b8e4-b6d56db3631e",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/00f219bd-10bb-48d1-b8e4-b6d56db3631e.jpg",
    "description": "Luxembourg uses yellow license plates (front and back) with the EU strip on the left side.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Luxembourg",
        "flag": "🇱🇺"
      }
    ],
    "memberIds": [
      "00f219bd-10bb-48d1-b8e4-b6d56db3631e"
    ]
  },
  {
    "id": "02aa445a-9d05-4957-a613-169dfc352776",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/02aa445a-9d05-4957-a613-169dfc352776.jpg",
    "description": "Standard license plates in Brazil are either entirely white (pre-2018) or white with a blue strip on top.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Brazil",
        "flag": "🇧🇷"
      }
    ],
    "memberIds": [
      "02aa445a-9d05-4957-a613-169dfc352776"
    ]
  },
  {
    "id": "03854c08-b375-4228-b8b3-87eb7d097f25",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/03854c08-b375-4228-b8b3-87eb7d097f25.jpg",
    "description": "In Ukraine (and Russia) public transport vehicles have yellow license plates.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Ukraine",
        "flag": "🇺🇦"
      }
    ],
    "memberIds": [
      "03854c08-b375-4228-b8b3-87eb7d097f25"
    ]
  },
  {
    "id": "047a9cdf-bcbb-4781-9946-d9357144b9b9",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/047a9cdf-bcbb-4781-9946-d9357144b9b9.jpg",
    "description": "Many Argentine cars have a black blob on their license plates.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Argentina",
        "flag": "🇦🇷"
      }
    ],
    "memberIds": [
      "047a9cdf-bcbb-4781-9946-d9357144b9b9"
    ]
  },
  {
    "id": "0c0e8cb4-933f-4f85-b3b4-f5ac81c8f6f9",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/0c0e8cb4-933f-4f85-b3b4-f5ac81c8f6f9.jpg",
    "description": "North Macedonia has a mixture of some cars with the standard European license plate and other cars with the rare white, elongated plates.",
    "category": "License Plate",
    "countries": [
      {
        "name": "North Macedonia",
        "flag": "🇲🇰"
      }
    ],
    "memberIds": [
      "0c0e8cb4-933f-4f85-b3b4-f5ac81c8f6f9"
    ]
  },
  {
    "id": "0c326b61-f75e-4d2c-8dda-da5265803e89",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/0c326b61-f75e-4d2c-8dda-da5265803e89.jpg",
    "description": "In Norway, commercial vehicles use green license plates.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Norway",
        "flag": "🇳🇴"
      }
    ],
    "memberIds": [
      "0c326b61-f75e-4d2c-8dda-da5265803e89"
    ]
  },
  {
    "id": "1302f9f3-ef20-4aed-94ab-3f12f2743f39",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/1302f9f3-ef20-4aed-94ab-3f12f2743f39.jpg",
    "description": "In Brazil, commercial vehicles use distinctive red license plates, a helpful feature for recognizing the country, particularly on long, remote roads frequented by trucks.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Brazil",
        "flag": "🇧🇷"
      }
    ],
    "memberIds": [
      "1302f9f3-ef20-4aed-94ab-3f12f2743f39"
    ]
  },
  {
    "id": "1b158481-b7dc-4601-82d8-961b25350ed3",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/1b158481-b7dc-4601-82d8-961b25350ed3.jpg",
    "description": "Laos typically has yellow license plates.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Colombia",
        "flag": "🇨🇴"
      },
      {
        "name": "Laos",
        "flag": "🇱🇦"
      }
    ],
    "memberIds": [
      "1b158481-b7dc-4601-82d8-961b25350ed3",
      "68320a4d-0903-4ab6-bf0c-e9c0121afdef"
    ]
  },
  {
    "id": "20965f8a-c678-415e-97a6-7ee0aef82263",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/20965f8a-c678-415e-97a6-7ee0aef82263.jpg",
    "description": "Tunisia has black plates that are narrow and long.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Tunisia",
        "flag": "🇹🇳"
      }
    ],
    "memberIds": [
      "20965f8a-c678-415e-97a6-7ee0aef82263"
    ]
  },
  {
    "id": "2911d3c0-de2a-49d5-9c7e-b2e7621603aa",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/2911d3c0-de2a-49d5-9c7e-b2e7621603aa.jpg",
    "description": "Japan often has yellow plates.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Japan",
        "flag": "🇯🇵"
      }
    ],
    "memberIds": [
      "2911d3c0-de2a-49d5-9c7e-b2e7621603aa"
    ]
  },
  {
    "id": "35de4003-a19d-4437-85fa-6c36cdf54e46",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/35de4003-a19d-4437-85fa-6c36cdf54e46.jpg",
    "description": "Commercial vehicles in Ghana have yellow license plates and are pretty common.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Ghana",
        "flag": "🇬🇭"
      }
    ],
    "memberIds": [
      "35de4003-a19d-4437-85fa-6c36cdf54e46"
    ]
  },
  {
    "id": "36aef52a-d796-45ce-a920-93eec7d16214",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/36aef52a-d796-45ce-a920-93eec7d16214.jpg",
    "description": "Switzerland is one of the rare European countries that lack the blue vertical stripe of Europe on their license plates. Front Swiss license plates are typically less elongated than the rest of Europe.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Switzerland",
        "flag": "🇨🇭"
      }
    ],
    "memberIds": [
      "36aef52a-d796-45ce-a920-93eec7d16214"
    ]
  },
  {
    "id": "3bb70338-94cf-471c-a7d9-e43d67eb38a5",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/3bb70338-94cf-471c-a7d9-e43d67eb38a5.jpg",
    "description": "In Denmark, commercial vehicles feature yellow license plates on the front and back, while regular vehicles have standard European white plates with a blue stripe on the left.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Denmark",
        "flag": "🇩🇰"
      }
    ],
    "memberIds": [
      "3bb70338-94cf-471c-a7d9-e43d67eb38a5"
    ]
  },
  {
    "id": "653bbea9-057c-49c8-8b5b-08b2e46e2f40",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/653bbea9-057c-49c8-8b5b-08b2e46e2f40.jpg",
    "description": "Some of Albania’s license plates are recognizable by the light blue vertical stripes on both the left and right edges. Note that Albania also has license plates with a red vertical stripe on the left edge.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Albania",
        "flag": "🇦🇱"
      },
      {
        "name": "Italy",
        "flag": "🇮🇹"
      }
    ],
    "memberIds": [
      "41605682-cafe-42b9-8e15-ba43e07d755b",
      "653bbea9-057c-49c8-8b5b-08b2e46e2f40"
    ]
  },
  {
    "id": "5660e849-9339-45bd-a910-503628ce5a2e",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/5660e849-9339-45bd-a910-503628ce5a2e.jpg",
    "description": "Plates from Bhutan have a unique red colour.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Bhutan",
        "flag": "🇧🇹"
      }
    ],
    "memberIds": [
      "5660e849-9339-45bd-a910-503628ce5a2e"
    ]
  },
  {
    "id": "58cc70bc-2928-4c85-a032-4a00a4fbe6e6",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/58cc70bc-2928-4c85-a032-4a00a4fbe6e6.jpg",
    "description": "If you look carefully, Qatari plates have a narrow band of maroon on their left. The plates are long and elongated.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Qatar",
        "flag": "🇶🇦"
      }
    ],
    "memberIds": [
      "58cc70bc-2928-4c85-a032-4a00a4fbe6e6"
    ]
  },
  {
    "id": "5a47bdd1-cf16-4d6d-9cf9-3583e61f3fb0",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/5a47bdd1-cf16-4d6d-9cf9-3583e61f3fb0.jpg",
    "description": "Portugal can be recognised because drivers normally have a yellow vertical stripe on the right hand side of the license plates to go with the vertical blue stripe on the left hand side of the plate.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Portugal",
        "flag": "🇵🇹"
      }
    ],
    "memberIds": [
      "5a47bdd1-cf16-4d6d-9cf9-3583e61f3fb0"
    ]
  },
  {
    "id": "5fe6bebe-e9b3-4817-be5d-e42747b925f6",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/5fe6bebe-e9b3-4817-be5d-e42747b925f6.jpg",
    "description": "Cars in Puerto Rico typically have no front license plate.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Puerto Rico",
        "flag": "🇵🇷"
      }
    ],
    "memberIds": [
      "5fe6bebe-e9b3-4817-be5d-e42747b925f6"
    ]
  },
  {
    "id": "69491581-eac9-4d7b-b894-7dc6b8189da3",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/69491581-eac9-4d7b-b894-7dc6b8189da3.jpg",
    "description": "In Hungary, commercial vehicles like taxis and some trucks have yellow license plates, while regular vehicles use standard European plates.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Hungary",
        "flag": "🇭🇺"
      }
    ],
    "memberIds": [
      "69491581-eac9-4d7b-b894-7dc6b8189da3"
    ]
  },
  {
    "id": "6bee1c0d-40c4-4114-8aee-4a5edeb6bab1",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/6bee1c0d-40c4-4114-8aee-4a5edeb6bab1.jpg",
    "description": "Israel has yellow license plates, both front and back. They have a blue vertical stripe on the left of their yellow plates.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Israel",
        "flag": "🇮🇱"
      }
    ],
    "memberIds": [
      "6bee1c0d-40c4-4114-8aee-4a5edeb6bab1"
    ]
  },
  {
    "id": "6dc6bd0d-28ff-41a9-a5bc-362c22dfab40",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/6dc6bd0d-28ff-41a9-a5bc-362c22dfab40.jpg",
    "description": "Cars in Bolivia have license plates with a faint, blue colour.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Bolivia",
        "flag": "🇧🇴"
      }
    ],
    "memberIds": [
      "6dc6bd0d-28ff-41a9-a5bc-362c22dfab40"
    ]
  },
  {
    "id": "6ea986cf-e801-44bf-bed2-f0927d8ac837",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/6ea986cf-e801-44bf-bed2-f0927d8ac837.jpg",
    "description": "In Malaysia, license plates typically have a black background with two blocks of white text.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Malaysia",
        "flag": "🇲🇾"
      }
    ],
    "memberIds": [
      "6ea986cf-e801-44bf-bed2-f0927d8ac837"
    ]
  },
  {
    "id": "7182d77f-f7f3-4988-b905-78af29ffa6e8",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/7182d77f-f7f3-4988-b905-78af29ffa6e8.jpg",
    "description": "Senegal uses license plates with blue background.",
    "category": "License Plate",
    "countries": [
      {
        "name": "American Samoa",
        "flag": "🇦🇸"
      },
      {
        "name": "Senegal",
        "flag": "🇸🇳"
      }
    ],
    "memberIds": [
      "7182d77f-f7f3-4988-b905-78af29ffa6e8",
      "c9314562-f309-4dc2-b392-da8858d13467"
    ]
  },
  {
    "id": "fc5f55af-3d0f-4d13-a2c3-b5ef81e5c9ad",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/fc5f55af-3d0f-4d13-a2c3-b5ef81e5c9ad.jpg",
    "description": "Nigerian license plates have a green/blue tinge.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Nigeria",
        "flag": "🇳🇬"
      }
    ],
    "memberIds": [
      "fc5f55af-3d0f-4d13-a2c3-b5ef81e5c9ad"
    ]
  },
  {
    "id": "773192ae-35f4-4233-9cb7-9f34d7a146c1",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/773192ae-35f4-4233-9cb7-9f34d7a146c1.jpg",
    "description": "License plates in the Northern Territory of Australia generally have a reddish tinge.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Australia",
        "flag": "🇦🇺"
      }
    ],
    "memberIds": [
      "773192ae-35f4-4233-9cb7-9f34d7a146c1"
    ]
  },
  {
    "id": "78b3a8c1-780e-4768-8426-c1f94b34106b",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/78b3a8c1-780e-4768-8426-c1f94b34106b.jpg",
    "description": "In Thailand, standard vehicles have white license plates, and commercial vehicles have yellow license plates.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Greece",
        "flag": "🇬🇷"
      },
      {
        "name": "Thailand",
        "flag": "🇹🇭"
      }
    ],
    "memberIds": [
      "78b3a8c1-780e-4768-8426-c1f94b34106b",
      "c718a7fa-ad6c-470e-8c8b-06b9c49e96a3"
    ]
  },
  {
    "id": "7c13e9bd-38cd-4005-9f64-b5ad935aa21b",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/7c13e9bd-38cd-4005-9f64-b5ad935aa21b.jpg",
    "description": "Before 2016, Croatia used purely white license plates. In 2016, they switched to European-style plates with a blue stripe on the left. However, not all Street View coverage in Croatia is updated, so many vehicles still display the older, white, long plates.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Croatia",
        "flag": "🇭🇷"
      }
    ],
    "memberIds": [
      "7c13e9bd-38cd-4005-9f64-b5ad935aa21b"
    ]
  },
  {
    "id": "850dc484-ca64-4250-bc12-90acc65e2401",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/850dc484-ca64-4250-bc12-90acc65e2401.jpg",
    "description": "In the state of New South Wales, Australia, some cars feature yellow license plates, which are displayed on both the front and rear of the vehicle.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Australia",
        "flag": "🇦🇺"
      }
    ],
    "memberIds": [
      "850dc484-ca64-4250-bc12-90acc65e2401"
    ]
  },
  {
    "id": "873a9eda-3a4e-4c65-8002-e605bccecc13",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/873a9eda-3a4e-4c65-8002-e605bccecc13.jpg",
    "description": "One of the best ways to identify Russia is via its license plates. Russian plates are elongated and completely white- a rarity in Europe.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Russia",
        "flag": "🇷🇺"
      }
    ],
    "memberIds": [
      "873a9eda-3a4e-4c65-8002-e605bccecc13"
    ]
  },
  {
    "id": "8e447810-6204-4a3b-977d-b8e9da1f75cc",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/8e447810-6204-4a3b-977d-b8e9da1f75cc.jpg",
    "description": "Regular vehicles in India have white license plates that are elongated. Electric vehicles have green license plates and transport and trucks have yellow license plates.",
    "category": "License Plate",
    "countries": [
      {
        "name": "India",
        "flag": "🇮🇳"
      }
    ],
    "memberIds": [
      "8e447810-6204-4a3b-977d-b8e9da1f75cc"
    ]
  },
  {
    "id": "93c7eede-3b7f-4129-bc62-268ecdfd05ae",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/93c7eede-3b7f-4129-bc62-268ecdfd05ae.jpg",
    "description": "A number of cars in Switzerland have these ‘CH’ stickers on their rear. CH stands for ‘Confoederatio Helvetica’ which are the Latin words for ‘Swiss Federation’.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Switzerland",
        "flag": "🇨🇭"
      }
    ],
    "memberIds": [
      "93c7eede-3b7f-4129-bc62-268ecdfd05ae"
    ]
  },
  {
    "id": "95502859-0c9b-42b2-baf0-f357cfd1d78c",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/95502859-0c9b-42b2-baf0-f357cfd1d78c.jpg",
    "description": "Iceland stands out as one of the few European countries where license plates lack the blue vertical strip on the left side. Icelandic license plates are elongated and white.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Iceland",
        "flag": "🇮🇸"
      }
    ],
    "memberIds": [
      "95502859-0c9b-42b2-baf0-f357cfd1d78c"
    ]
  },
  {
    "id": "9f4480b8-b5c9-4e5a-a721-0bc36369cb91",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/9f4480b8-b5c9-4e5a-a721-0bc36369cb91.jpg",
    "description": "Some license plates in the Philippines have green and blue shades. Others are mostly white.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Philippines",
        "flag": "🇵🇭"
      }
    ],
    "memberIds": [
      "9f4480b8-b5c9-4e5a-a721-0bc36369cb91"
    ]
  },
  {
    "id": "9f62c493-513f-445b-8999-e4ee0cefc29e",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/9f62c493-513f-445b-8999-e4ee0cefc29e.jpg",
    "description": "Like the UK, the Isle of Man has yellow rear plates. Unlike the UK, the plates have a red stripe on the left.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Isle of Man",
        "flag": "🇮🇲"
      }
    ],
    "memberIds": [
      "9f62c493-513f-445b-8999-e4ee0cefc29e"
    ]
  },
  {
    "id": "aae9836e-7a76-40d0-81f2-6d4a5a500180",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/aae9836e-7a76-40d0-81f2-6d4a5a500180.jpg",
    "description": "Some Malaysian license plates, less commonly seen, feature a more unified block of white and black markings.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Malaysia",
        "flag": "🇲🇾"
      }
    ],
    "memberIds": [
      "aae9836e-7a76-40d0-81f2-6d4a5a500180"
    ]
  },
  {
    "id": "b4b0b892-5a64-45fe-84bf-6b3881f62cc9",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/b4b0b892-5a64-45fe-84bf-6b3881f62cc9.jpg",
    "description": "Cars in Malta have a mixture of standard European plates and plates that are less elongated with a blue section in the upper-left corner.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Malta",
        "flag": "🇲🇹"
      }
    ],
    "memberIds": [
      "b4b0b892-5a64-45fe-84bf-6b3881f62cc9"
    ]
  },
  {
    "id": "c4240f24-5b6c-46f7-aa28-b6400f7a8e0d",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/c4240f24-5b6c-46f7-aa28-b6400f7a8e0d.jpg",
    "description": "A Ukrainian license plate features a small section of yellow and blue on the left side.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Ukraine",
        "flag": "🇺🇦"
      }
    ],
    "memberIds": [
      "c4240f24-5b6c-46f7-aa28-b6400f7a8e0d"
    ]
  },
  {
    "id": "d532a8cc-89a5-49b4-a989-71e5a60a8d0c",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/d532a8cc-89a5-49b4-a989-71e5a60a8d0c.jpg",
    "description": "The easiest way to identify Belgium is via its license plates. Belgium has the standard European plates with a unique red lettering. This appears as a faint red blur on Street View.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Belgium",
        "flag": "🇧🇪"
      }
    ],
    "memberIds": [
      "d532a8cc-89a5-49b4-a989-71e5a60a8d0c"
    ]
  },
  {
    "id": "dbca9351-b004-4573-960d-b8536254a6b1",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/dbca9351-b004-4573-960d-b8536254a6b1.jpg",
    "description": "Chilean taxis and commercial vehicles have orange license plates.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Chile",
        "flag": "🇨🇱"
      }
    ],
    "memberIds": [
      "dbca9351-b004-4573-960d-b8536254a6b1"
    ]
  },
  {
    "id": "f6634802-7f86-45c7-888c-d6893be5312d",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/f6634802-7f86-45c7-888c-d6893be5312d.jpg",
    "description": "Kyrgyzstan plates typically have a red vertical stripe on the left side of the plate.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Isle of Man",
        "flag": "🇮🇲"
      },
      {
        "name": "Kyrgyzstan",
        "flag": "🇰🇬"
      }
    ],
    "memberIds": [
      "e48635d8-9bea-4f3a-b0c2-33edbf2d7fb5",
      "f6634802-7f86-45c7-888c-d6893be5312d"
    ]
  },
  {
    "id": "e73630f3-3500-4854-b117-79997b0646ae",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/e73630f3-3500-4854-b117-79997b0646ae.jpg",
    "description": "Cars sometimes lack a front license plate in the southeastern US, extending up to Michigan and across southern states to Arizona.",
    "category": "License Plate",
    "countries": [
      {
        "name": "United States of America (USA)",
        "flag": "🇺🇸"
      }
    ],
    "memberIds": [
      "e73630f3-3500-4854-b117-79997b0646ae"
    ]
  },
  {
    "id": "e824cdc5-dd10-4d56-b59f-c7ad43b590f9",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/e824cdc5-dd10-4d56-b59f-c7ad43b590f9.jpg",
    "description": "Indonesian license plates typically feature black areas dividing the plate into three white sections. In contrast, Malaysian plates are typically divided into two white sections.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Indonesia",
        "flag": "🇮🇩"
      }
    ],
    "memberIds": [
      "e824cdc5-dd10-4d56-b59f-c7ad43b590f9"
    ]
  },
  {
    "id": "e93f913d-d51d-408e-9217-f73d44322bba",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/e93f913d-d51d-408e-9217-f73d44322bba.jpg",
    "description": "Palestine has elongated white plates that help distinguish it from Israel.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Palestine",
        "flag": "🇵🇸"
      }
    ],
    "memberIds": [
      "e93f913d-d51d-408e-9217-f73d44322bba"
    ]
  },
  {
    "id": "eb071d45-4f26-4a3d-a35f-1d99a2010a67",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/eb071d45-4f26-4a3d-a35f-1d99a2010a67.jpg",
    "description": "In Ecuador, commercial vehicles have license plates that are either solid orange or have an orange bar at the top.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Ecuador",
        "flag": "🇪🇨"
      }
    ],
    "memberIds": [
      "eb071d45-4f26-4a3d-a35f-1d99a2010a67"
    ]
  },
  {
    "id": "f78970f4-8af2-4e46-96c4-1777d734ba56",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/f78970f4-8af2-4e46-96c4-1777d734ba56.jpg",
    "description": "Andorran license plates are less elongated than typical European plates. They also lack the blue vertical stripe of standard European plates. The left side of Andorran plates feature an orange blotch.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Andorra",
        "flag": "🇦🇩"
      }
    ],
    "memberIds": [
      "f78970f4-8af2-4e46-96c4-1777d734ba56"
    ]
  },
  {
    "id": "f8814635-fd5f-4134-8fc9-83b779fc9184",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/f8814635-fd5f-4134-8fc9-83b779fc9184.jpg",
    "description": "The second most common license plate in Albania has a red section on the left. The most common Albanian plates have a blue strip on each side.",
    "category": "License Plate",
    "countries": [
      {
        "name": "Albania",
        "flag": "🇦🇱"
      }
    ],
    "memberIds": [
      "f8814635-fd5f-4134-8fc9-83b779fc9184"
    ]
  },
  {
    "id": "09be53fb-c458-43ac-95b1-224a9d07b49b",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/09be53fb-c458-43ac-95b1-224a9d07b49b.jpg",
    "description": "In Taiwan, utility poles are a common sight. They are cylindrical and often have their lower section adorned with diagonal black and yellow stripes extending all the way to the ground.",
    "category": "Poles",
    "countries": [
      {
        "name": "Taiwan",
        "flag": "🇹🇼"
      }
    ],
    "memberIds": [
      "09be53fb-c458-43ac-95b1-224a9d07b49b"
    ]
  },
  {
    "id": "0d08a3f7-cd46-46fa-a211-fc0d7d567166",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/0d08a3f7-cd46-46fa-a211-fc0d7d567166.jpg",
    "description": "Poles in Indonesia sometimes feature the Indonesian red-white flag as stripes on the lower section.",
    "category": "Poles",
    "countries": [
      {
        "name": "Indonesia",
        "flag": "🇮🇩"
      }
    ],
    "memberIds": [
      "0d08a3f7-cd46-46fa-a211-fc0d7d567166"
    ]
  },
  {
    "id": "113c991c-69fd-436a-b174-1ba9d6e9daf9",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/113c991c-69fd-436a-b174-1ba9d6e9daf9.jpg",
    "description": "Poland has concrete utility poles with holes in them. Polish poles are distinct from the utility poles of Hungary and Romania as the holes don’t go all the way to the ground- they stop about half a metre above the ground.",
    "category": "Poles",
    "countries": [
      {
        "name": "Poland",
        "flag": "🇵🇱"
      }
    ],
    "memberIds": [
      "113c991c-69fd-436a-b174-1ba9d6e9daf9"
    ]
  },
  {
    "id": "117151f4-307f-414a-b6cd-1332e1d76ab6",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/117151f4-307f-414a-b6cd-1332e1d76ab6.jpg",
    "description": "Poles in Thailand have small holes in them running up the pole vertically.",
    "category": "Poles",
    "countries": [
      {
        "name": "Thailand",
        "flag": "🇹🇭"
      }
    ],
    "memberIds": [
      "117151f4-307f-414a-b6cd-1332e1d76ab6"
    ]
  },
  {
    "id": "122336da-58f6-4434-8d6f-fe19c8a39ce6",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/122336da-58f6-4434-8d6f-fe19c8a39ce6.jpg",
    "description": "Many of Romania's holey poles have a white painted bottom and/or some sort of yellow marking on them.",
    "category": "Poles",
    "countries": [
      {
        "name": "Romania",
        "flag": "🇷🇴"
      }
    ],
    "memberIds": [
      "122336da-58f6-4434-8d6f-fe19c8a39ce6"
    ]
  },
  {
    "id": "167a18ad-3b1a-4fbf-95dc-3de209f6abc2",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/167a18ad-3b1a-4fbf-95dc-3de209f6abc2.jpg",
    "description": "Many utility poles in South Korea feature diagonal yellow and black stripes that do not extend all the way to the ground..",
    "category": "Poles",
    "countries": [
      {
        "name": "South Korea",
        "flag": "🇰🇷"
      }
    ],
    "memberIds": [
      "167a18ad-3b1a-4fbf-95dc-3de209f6abc2"
    ]
  },
  {
    "id": "188d2fb3-011e-4dda-aad8-63ff1abb9a8a",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/188d2fb3-011e-4dda-aad8-63ff1abb9a8a.jpg",
    "description": "Octagonal shaped utility poles are common in Mexico.",
    "category": "Poles",
    "countries": [
      {
        "name": "Mexico",
        "flag": "🇲🇽"
      }
    ],
    "memberIds": [
      "188d2fb3-011e-4dda-aad8-63ff1abb9a8a"
    ]
  },
  {
    "id": "18b85ba9-cfdb-40af-86a4-66d0668ad87a",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/18b85ba9-cfdb-40af-86a4-66d0668ad87a.jpg",
    "description": "This is the most common type of Belgian utility pole. It is square shaped and contains small holes running up it- much like the Thai utility poles.",
    "category": "Poles",
    "countries": [
      {
        "name": "Belgium",
        "flag": "🇧🇪"
      }
    ],
    "memberIds": [
      "18b85ba9-cfdb-40af-86a4-66d0668ad87a"
    ]
  },
  {
    "id": "1d5d45c8-8685-4b82-bd5f-b4d430b2b0bd",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/1d5d45c8-8685-4b82-bd5f-b4d430b2b0bd.jpg",
    "description": "In Chile, square concrete poles with indents on both sides are common. They are similar to Brazilian poles but have fewer horizontal supports in the indent. The upper part usually features small pinholes.",
    "category": "Poles",
    "countries": [
      {
        "name": "Chile",
        "flag": "🇨🇱"
      }
    ],
    "memberIds": [
      "1d5d45c8-8685-4b82-bd5f-b4d430b2b0bd"
    ]
  },
  {
    "id": "1dad7044-75b5-4be2-8b8b-03d41d30cba3",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/1dad7044-75b5-4be2-8b8b-03d41d30cba3.jpg",
    "description": "In the Lesser Sunda Islands, east of Java, utility poles are identifiable by one or two long support beams running diagonally from the end of the horizontal crossbar to the main pole, distinguishing them from the standard Indonesian poles with no or shorter diagonal supports.",
    "category": "Poles",
    "countries": [
      {
        "name": "Indonesia",
        "flag": "🇮🇩"
      }
    ],
    "memberIds": [
      "1dad7044-75b5-4be2-8b8b-03d41d30cba3"
    ]
  },
  {
    "id": "1e476cb4-0e9c-4744-9d46-4a91e9c35481",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/1e476cb4-0e9c-4744-9d46-4a91e9c35481.jpg",
    "description": "Israeli street lights often feature these black and white stripes on their base.",
    "category": "Poles",
    "countries": [
      {
        "name": "Israel",
        "flag": "🇮🇱"
      }
    ],
    "memberIds": [
      "1e476cb4-0e9c-4744-9d46-4a91e9c35481"
    ]
  },
  {
    "id": "2cdb295e-2c7d-48a9-8cfa-1476178caeef",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/2cdb295e-2c7d-48a9-8cfa-1476178caeef.jpg",
    "description": "Nigeria has many of these ladder-style poles.",
    "category": "Poles",
    "countries": [
      {
        "name": "Nigeria",
        "flag": "🇳🇬"
      }
    ],
    "memberIds": [
      "2cdb295e-2c7d-48a9-8cfa-1476178caeef"
    ]
  },
  {
    "id": "2fe79223-fa52-47b5-9893-9f1c12dcf42a",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/2fe79223-fa52-47b5-9893-9f1c12dcf42a.jpg",
    "description": "Tunisia most commonly uses these metallic wire-style poles as utility poles.",
    "category": "Poles",
    "countries": [
      {
        "name": "Tunisia",
        "flag": "🇹🇳"
      }
    ],
    "memberIds": [
      "2fe79223-fa52-47b5-9893-9f1c12dcf42a"
    ]
  },
  {
    "id": "340bd4b5-202f-4f07-936e-3efc13684bd3",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/340bd4b5-202f-4f07-936e-3efc13684bd3.jpg",
    "description": "In Australia, these metal utility poles with holes in them are unique to the Northern Territory.",
    "category": "Poles",
    "countries": [
      {
        "name": "Australia",
        "flag": "🇦🇺"
      }
    ],
    "memberIds": [
      "340bd4b5-202f-4f07-936e-3efc13684bd3"
    ]
  },
  {
    "id": "40a3e982-546d-4b43-a345-da20ce8ff9c9",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/40a3e982-546d-4b43-a345-da20ce8ff9c9.jpg",
    "description": "In mainland Malaysia, utility poles often have black rectangles with white lettering.",
    "category": "Poles",
    "countries": [
      {
        "name": "Malaysia",
        "flag": "🇲🇾"
      }
    ],
    "memberIds": [
      "40a3e982-546d-4b43-a345-da20ce8ff9c9"
    ]
  },
  {
    "id": "49a228b2-3f04-4e49-b3b3-c36ad9d396c5",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/49a228b2-3f04-4e49-b3b3-c36ad9d396c5.jpg",
    "description": "Peruvian poles have 3 arms sticking out like this.",
    "category": "Poles",
    "countries": [
      {
        "name": "Peru",
        "flag": "🇵🇪"
      }
    ],
    "memberIds": [
      "49a228b2-3f04-4e49-b3b3-c36ad9d396c5"
    ]
  },
  {
    "id": "4fe4a265-203f-4c86-9512-c791210f6577",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/4fe4a265-203f-4c86-9512-c791210f6577.jpg",
    "description": "As a former French colony, Senegal has the same ladder-style poles as parts of France.",
    "category": "Poles",
    "countries": [
      {
        "name": "Senegal",
        "flag": "🇸🇳"
      }
    ],
    "memberIds": [
      "4fe4a265-203f-4c86-9512-c791210f6577"
    ]
  },
  {
    "id": "507b5da8-eab5-4d5f-825a-a2f676ee7e46",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/507b5da8-eab5-4d5f-825a-a2f676ee7e46.jpg",
    "description": "In New Zealand, most utility poles have a lone piece of metal, usually silver or white, wrapping around them.",
    "category": "Poles",
    "countries": [
      {
        "name": "New Zealand",
        "flag": "🇳🇿"
      }
    ],
    "memberIds": [
      "507b5da8-eab5-4d5f-825a-a2f676ee7e46"
    ]
  },
  {
    "id": "5b559f47-8a26-43e0-b6b6-a33b3a10b1a3",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/5b559f47-8a26-43e0-b6b6-a33b3a10b1a3.jpg",
    "description": "Many Ukrainian utility poles have their base section painted white.",
    "category": "Poles",
    "countries": [
      {
        "name": "Ukraine",
        "flag": "🇺🇦"
      }
    ],
    "memberIds": [
      "5b559f47-8a26-43e0-b6b6-a33b3a10b1a3"
    ]
  },
  {
    "id": "665b99c7-a7cb-4f51-b4d5-b7b5f66bc020",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/665b99c7-a7cb-4f51-b4d5-b7b5f66bc020.jpg",
    "description": "In Japan, many poles are characterized by unique vertical yellow and black stripes.",
    "category": "Poles",
    "countries": [
      {
        "name": "Japan",
        "flag": "🇯🇵"
      }
    ],
    "memberIds": [
      "665b99c7-a7cb-4f51-b4d5-b7b5f66bc020"
    ]
  },
  {
    "id": "6f46db63-61ee-4b66-9008-b37af3b351f6",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/6f46db63-61ee-4b66-9008-b37af3b351f6.jpg",
    "description": "In Argentina, it's common to see round concrete poles supporting three electricity lines arranged in an alternating pattern.",
    "category": "Poles",
    "countries": [
      {
        "name": "Argentina",
        "flag": "🇦🇷"
      }
    ],
    "memberIds": [
      "6f46db63-61ee-4b66-9008-b37af3b351f6"
    ]
  },
  {
    "id": "725f88cc-06ec-4818-9c3a-3f7927a08814",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/725f88cc-06ec-4818-9c3a-3f7927a08814.jpg",
    "description": "In Brazil, the most common utility poles resemble a ladder at the bottom portion. They are rectangular with long segments running along the bottom and have small holes near the top.",
    "category": "Poles",
    "countries": [
      {
        "name": "Brazil",
        "flag": "🇧🇷"
      }
    ],
    "memberIds": [
      "725f88cc-06ec-4818-9c3a-3f7927a08814"
    ]
  },
  {
    "id": "7c8caf7d-c9ef-43e1-a5b3-c18467a960df",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/7c8caf7d-c9ef-43e1-a5b3-c18467a960df.jpg",
    "description": "The best way to region guess in Japan is to look at the small plates that are affixed to the utility poles. These plates have different design based on the region in Japan.",
    "category": "Poles",
    "countries": [
      {
        "name": "Japan",
        "flag": "🇯🇵"
      }
    ],
    "memberIds": [
      "7c8caf7d-c9ef-43e1-a5b3-c18467a960df"
    ]
  },
  {
    "id": "7f51620c-48ee-483a-b898-2bcf21487f27",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/7f51620c-48ee-483a-b898-2bcf21487f27.jpg",
    "description": "Guam has these large octagonal, concrete utility poles, in contrast to the Northern Mariana Islands which generally has wooden utility poles.",
    "category": "Poles",
    "countries": [
      {
        "name": "Guam",
        "flag": "🇬🇺"
      }
    ],
    "memberIds": [
      "7f51620c-48ee-483a-b898-2bcf21487f27"
    ]
  },
  {
    "id": "8a8e7e25-9f30-4af9-babb-efacba37e787",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/8a8e7e25-9f30-4af9-babb-efacba37e787.jpg",
    "description": "Concrete utility poles with large holes extending down to the ground are often found in Hungary. The Geoguessr community calls them \"holey poles\".",
    "category": "Poles",
    "countries": [
      {
        "name": "Hungary",
        "flag": "🇭🇺"
      },
      {
        "name": "Romania",
        "flag": "🇷🇴"
      }
    ],
    "memberIds": [
      "8a8e7e25-9f30-4af9-babb-efacba37e787",
      "c8e18940-5660-42da-8e23-8b171b999491"
    ]
  },
  {
    "id": "8e1a0a7b-60ac-45f9-9088-07245c935552",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/8e1a0a7b-60ac-45f9-9088-07245c935552.jpg",
    "description": "Spain has a variety of different poles. Ladder-style poles are one of the more common ones.",
    "category": "Poles",
    "countries": [
      {
        "name": "Spain",
        "flag": "🇪🇸"
      }
    ],
    "memberIds": [
      "8e1a0a7b-60ac-45f9-9088-07245c935552"
    ]
  },
  {
    "id": "9f3724d2-2fd2-413f-bf49-a0f468e48553",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/9f3724d2-2fd2-413f-bf49-a0f468e48553.jpg",
    "description": "Street light poles in Thailand have black-and-red or black-and-white paintings on the bottom.",
    "category": "Poles",
    "countries": [
      {
        "name": "Thailand",
        "flag": "🇹🇭"
      }
    ],
    "memberIds": [
      "9f3724d2-2fd2-413f-bf49-a0f468e48553"
    ]
  },
  {
    "id": "a156f171-dc95-4891-9303-930a1520b3b0",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/a156f171-dc95-4891-9303-930a1520b3b0.jpg",
    "description": "Colombia often has yellow and black stripes on its poles.",
    "category": "Poles",
    "countries": [
      {
        "name": "Colombia",
        "flag": "🇨🇴"
      }
    ],
    "memberIds": [
      "a156f171-dc95-4891-9303-930a1520b3b0"
    ]
  },
  {
    "id": "a85373f4-3931-4e47-8179-129f0997b53d",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/a85373f4-3931-4e47-8179-129f0997b53d.jpg",
    "description": "Cambodia has two common types of poles. This one is a square ladder-style pole, with the indents not extending to the bottom or top. The other type of pole is a round pole with small holes.",
    "category": "Poles",
    "countries": [
      {
        "name": "Cambodia",
        "flag": "🇰🇭"
      }
    ],
    "memberIds": [
      "a85373f4-3931-4e47-8179-129f0997b53d"
    ]
  },
  {
    "id": "b202771b-0956-44d4-a463-025ff9ea6957",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/b202771b-0956-44d4-a463-025ff9ea6957.jpg",
    "description": "Sri Lanka has two common types of poles. This one has see-through holes in the lower part of the pole (\"holey pole\"). The other type has small holes in the top part of the pole.",
    "category": "Poles",
    "countries": [
      {
        "name": "Sri Lanka",
        "flag": "🇱🇰"
      }
    ],
    "memberIds": [
      "b202771b-0956-44d4-a463-025ff9ea6957"
    ]
  },
  {
    "id": "be8a94f4-bb55-46a0-a63e-51f3e477cad8",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/be8a94f4-bb55-46a0-a63e-51f3e477cad8.jpg",
    "description": "Cambodia has two common types of poles. This one is a round pole with small holes on the side. The other is a ladder-type pole.",
    "category": "Poles",
    "countries": [
      {
        "name": "Cambodia",
        "flag": "🇰🇭"
      }
    ],
    "memberIds": [
      "be8a94f4-bb55-46a0-a63e-51f3e477cad8"
    ]
  },
  {
    "id": "c3e1552d-7462-4086-b741-faa47627ee25",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/c3e1552d-7462-4086-b741-faa47627ee25.jpg",
    "description": "Sri Lanka has two common types of poles. This one has small holes in the top part of the pole. The other type is a holey pole in the lower part of the pole.",
    "category": "Poles",
    "countries": [
      {
        "name": "Sri Lanka",
        "flag": "🇱🇰"
      }
    ],
    "memberIds": [
      "c3e1552d-7462-4086-b741-faa47627ee25"
    ]
  },
  {
    "id": "ad2bc911-3e52-4037-ad3f-25caab7f8737",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/ad2bc911-3e52-4037-ad3f-25caab7f8737.jpg",
    "description": "These double up poles can be a good clue for Argentina.",
    "category": "Poles",
    "countries": [
      {
        "name": "Argentina",
        "flag": "🇦🇷"
      }
    ],
    "memberIds": [
      "ad2bc911-3e52-4037-ad3f-25caab7f8737"
    ]
  },
  {
    "id": "ae848d92-dddb-4521-b928-398b9762c2ec",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/ae848d92-dddb-4521-b928-398b9762c2ec.jpg",
    "description": "In North Macedonia, utility poles are often equipped with distinctive lamps.",
    "category": "Poles",
    "countries": [
      {
        "name": "North Macedonia",
        "flag": "🇲🇰"
      }
    ],
    "memberIds": [
      "ae848d92-dddb-4521-b928-398b9762c2ec"
    ]
  },
  {
    "id": "b3d28374-a3c3-4044-ab16-729d601fdf9f",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/b3d28374-a3c3-4044-ab16-729d601fdf9f.jpg",
    "description": "The most common Eswatini pole is wooden with three insulators on the side and has an overall simple design.",
    "category": "Poles",
    "countries": [
      {
        "name": "Eswatini",
        "flag": "🇸🇿"
      }
    ],
    "memberIds": [
      "b3d28374-a3c3-4044-ab16-729d601fdf9f"
    ]
  },
  {
    "id": "b5845f4d-7819-4f9d-b39e-17e15fac5a3a",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/b5845f4d-7819-4f9d-b39e-17e15fac5a3a.jpg",
    "description": "South Korean utility poles stand out as they mainly have what resembles a long, sharp, pointed spike extending upwards from the top of the main pole.",
    "category": "Poles",
    "countries": [
      {
        "name": "South Korea",
        "flag": "🇰🇷"
      }
    ],
    "memberIds": [
      "b5845f4d-7819-4f9d-b39e-17e15fac5a3a"
    ]
  },
  {
    "id": "b6a98d66-d659-4cf4-8149-a700a67c5e37",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/b6a98d66-d659-4cf4-8149-a700a67c5e37.jpg",
    "description": "In Ecuador, most utility poles have a generic round and concrete design. However, there's another type of pole (the 'ladder pole') with numerous small indents resembling ladder steps. This type of pole is more or less unique to Ecuador within Latin America.",
    "category": "Poles",
    "countries": [
      {
        "name": "Ecuador",
        "flag": "🇪🇨"
      }
    ],
    "memberIds": [
      "b6a98d66-d659-4cf4-8149-a700a67c5e37"
    ]
  },
  {
    "id": "b74c872c-d3a6-45dc-86d4-f943e0411498",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/b74c872c-d3a6-45dc-86d4-f943e0411498.jpg",
    "description": "Colombia is the only country in Latin America, apart from Mexico and rarely Ecuador, where octagonal poles can be found.",
    "category": "Poles",
    "countries": [
      {
        "name": "Colombia",
        "flag": "🇨🇴"
      }
    ],
    "memberIds": [
      "b74c872c-d3a6-45dc-86d4-f943e0411498"
    ]
  },
  {
    "id": "ba04e30c-cd11-4b7b-b9a7-2b7b1584dc12",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/ba04e30c-cd11-4b7b-b9a7-2b7b1584dc12.jpg",
    "description": "In Mexico, a common type of utility pole resembles the shape of a crucifix.",
    "category": "Poles",
    "countries": [
      {
        "name": "Mexico",
        "flag": "🇲🇽"
      }
    ],
    "memberIds": [
      "ba04e30c-cd11-4b7b-b9a7-2b7b1584dc12"
    ]
  },
  {
    "id": "cb06dd54-598e-40e6-bf07-3ce5cfb9087d",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/cb06dd54-598e-40e6-bf07-3ce5cfb9087d.jpg",
    "description": "Some utility poles in Tasmania have olive-colored metal wrappings around the pole, approximately 2 meters above the ground.",
    "category": "Poles",
    "countries": [
      {
        "name": "Australia",
        "flag": "🇦🇺"
      }
    ],
    "memberIds": [
      "cb06dd54-598e-40e6-bf07-3ce5cfb9087d"
    ]
  },
  {
    "id": "d114a294-9e73-45ab-9900-35db5a24b792",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/d114a294-9e73-45ab-9900-35db5a24b792.jpg",
    "description": "The most common type of utility pole in Uruguay features three upward-facing bulbs that makes the pole resemble a trident.",
    "category": "Poles",
    "countries": [
      {
        "name": "Uruguay",
        "flag": "🇺🇾"
      }
    ],
    "memberIds": [
      "d114a294-9e73-45ab-9900-35db5a24b792"
    ]
  },
  {
    "id": "d5729ca5-7912-40e5-9967-bdc2ccf0b2ca",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/d5729ca5-7912-40e5-9967-bdc2ccf0b2ca.jpg",
    "description": "The most common type of utility pole in the Philippines is the wooden crucifix-style pole.",
    "category": "Poles",
    "countries": [
      {
        "name": "Philippines",
        "flag": "🇵🇭"
      }
    ],
    "memberIds": [
      "d5729ca5-7912-40e5-9967-bdc2ccf0b2ca"
    ]
  },
  {
    "id": "d7f73931-0e1b-47eb-9c89-b195f9c58075",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/d7f73931-0e1b-47eb-9c89-b195f9c58075.jpg",
    "description": "Botswana also uses these red and white chevrons, but they are much more common in South Africa.",
    "category": "Poles",
    "countries": [
      {
        "name": "Botswana",
        "flag": "🇧🇼"
      }
    ],
    "memberIds": [
      "d7f73931-0e1b-47eb-9c89-b195f9c58075"
    ]
  },
  {
    "id": "dbe23db0-33c4-47e6-9140-4d560337add3",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/dbe23db0-33c4-47e6-9140-4d560337add3.jpg",
    "description": "Turkey uses a wide range of utility poles. Some of the more recognisable poles have large holes in them. These poles are different to the poles in Romania, Hungary and Poland as they are made out of metal and have larger holes.",
    "category": "Poles",
    "countries": [
      {
        "name": "Turkey",
        "flag": "🇹🇷"
      }
    ],
    "memberIds": [
      "dbe23db0-33c4-47e6-9140-4d560337add3"
    ]
  },
  {
    "id": "ed54dfa3-712d-4f54-a364-52b3cc821d5e",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/ed54dfa3-712d-4f54-a364-52b3cc821d5e.jpg",
    "description": "A common style of utility pole in Laos is this asymmetric type. Two ‘pine cones’ are on one side and one on the other. Many Laos utility poles also have small holes in them, much like the Thai utility poles.",
    "category": "Poles",
    "countries": [
      {
        "name": "Laos",
        "flag": "🇱🇦"
      }
    ],
    "memberIds": [
      "ed54dfa3-712d-4f54-a364-52b3cc821d5e"
    ]
  },
  {
    "id": "f36efac9-83f0-4b84-98c3-c6a745344ded",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/f36efac9-83f0-4b84-98c3-c6a745344ded.jpg",
    "description": "In Australia, Stobie poles are unique to the state of South Australia. They are utility poles made with steel on both sides and concrete in the center.",
    "category": "Poles",
    "countries": [
      {
        "name": "Australia",
        "flag": "🇦🇺"
      }
    ],
    "memberIds": [
      "f36efac9-83f0-4b84-98c3-c6a745344ded"
    ]
  },
  {
    "id": "f3cc085c-8cc4-4780-9dc5-5ef669ec0c72",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/f3cc085c-8cc4-4780-9dc5-5ef669ec0c72.jpg",
    "description": "In Indonesia, most utility poles have three upward-facing bulbs. The tops of these poles are either even or uneven, varying by region. Many steel poles are painted black and feature the red and white colors of the Indonesian flag.",
    "category": "Poles",
    "countries": [
      {
        "name": "Indonesia",
        "flag": "🇮🇩"
      }
    ],
    "memberIds": [
      "f3cc085c-8cc4-4780-9dc5-5ef669ec0c72"
    ]
  },
  {
    "id": "f9b5bac9-34ba-4c4f-9426-94a462890910",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/f9b5bac9-34ba-4c4f-9426-94a462890910.jpg",
    "description": "France has these utility poles with no holes but rather indents.",
    "category": "Poles",
    "countries": [
      {
        "name": "France",
        "flag": "🇫🇷"
      }
    ],
    "memberIds": [
      "f9b5bac9-34ba-4c4f-9426-94a462890910"
    ]
  },
  {
    "id": "fe460aa9-4555-4d72-9b58-8e10d533aeb2",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/fe460aa9-4555-4d72-9b58-8e10d533aeb2.jpg",
    "description": "Eiffel Tower-like poles are a common sight throughout Bulgaria.",
    "category": "Poles",
    "countries": [
      {
        "name": "Bulgaria",
        "flag": "🇧🇬"
      }
    ],
    "memberIds": [
      "fe460aa9-4555-4d72-9b58-8e10d533aeb2"
    ]
  },
  {
    "id": "019b5104-29b0-47bd-8ff9-ad69adb727d6",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/019b5104-29b0-47bd-8ff9-ad69adb727d6.jpg",
    "description": "In Canada, road signs are typically held up by wooden poles that are sometimes painted white. This contrasts poles from the US which are metal.",
    "category": "Signposts",
    "countries": [
      {
        "name": "Canada",
        "flag": "🇨🇦"
      }
    ],
    "memberIds": [
      "019b5104-29b0-47bd-8ff9-ad69adb727d6"
    ]
  },
  {
    "id": "034e42ce-0e79-4941-b5c3-ea1668afd7f4",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/034e42ce-0e79-4941-b5c3-ea1668afd7f4.jpg",
    "description": "Botswana’s sign poles have black and yellow stripes.",
    "category": "Signposts",
    "countries": [
      {
        "name": "Botswana",
        "flag": "🇧🇼"
      }
    ],
    "memberIds": [
      "034e42ce-0e79-4941-b5c3-ea1668afd7f4"
    ]
  },
  {
    "id": "0c19e181-991b-4718-b5fc-71c08c6dfcc5",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/0c19e181-991b-4718-b5fc-71c08c6dfcc5.jpg",
    "description": "Sri Lanka often has black-and-white striped signposts.",
    "category": "Signposts",
    "countries": [
      {
        "name": "Sri Lanka",
        "flag": "🇱🇰"
      }
    ],
    "memberIds": [
      "0c19e181-991b-4718-b5fc-71c08c6dfcc5"
    ]
  },
  {
    "id": "17a4818c-8849-47e1-a625-cdb1b161f7c3",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/17a4818c-8849-47e1-a625-cdb1b161f7c3.jpg",
    "description": "Street signs are often mounted on black and white striped poles in Malaysia.",
    "category": "Signposts",
    "countries": [
      {
        "name": "Malaysia",
        "flag": "🇲🇾"
      }
    ],
    "memberIds": [
      "17a4818c-8849-47e1-a625-cdb1b161f7c3"
    ]
  },
  {
    "id": "1b4dbd89-dd42-4bb3-97dd-9cc4d890b211",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/1b4dbd89-dd42-4bb3-97dd-9cc4d890b211.jpg",
    "description": "In Australia, a reliable way to identify the state of Western Australia is through its yellow sign posts. The rest of the country uses mainly silver poles.",
    "category": "Signposts",
    "countries": [
      {
        "name": "Australia",
        "flag": "🇦🇺"
      }
    ],
    "memberIds": [
      "1b4dbd89-dd42-4bb3-97dd-9cc4d890b211"
    ]
  },
  {
    "id": "4b692ca0-4cd9-4bc2-9e1d-9af9c1da7f09",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/4b692ca0-4cd9-4bc2-9e1d-9af9c1da7f09.jpg",
    "description": "In Peru, sign poles are distinctively striped in black and white, making them one of the best visual indicators to recognize the country.",
    "category": "Signposts",
    "countries": [
      {
        "name": "Peru",
        "flag": "🇵🇪"
      }
    ],
    "memberIds": [
      "4b692ca0-4cd9-4bc2-9e1d-9af9c1da7f09"
    ]
  },
  {
    "id": "5dede41b-8975-49fe-a95c-057d4a2e6c5c",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/5dede41b-8975-49fe-a95c-057d4a2e6c5c.jpg",
    "description": "Russian poles are often white with a distinctive black base, a feature rarely seen in other countries.",
    "category": "Signposts",
    "countries": [
      {
        "name": "Russia",
        "flag": "🇷🇺"
      }
    ],
    "memberIds": [
      "5dede41b-8975-49fe-a95c-057d4a2e6c5c"
    ]
  },
  {
    "id": "64de6bbd-37cd-4385-8208-149d5c398a3b",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/64de6bbd-37cd-4385-8208-149d5c398a3b.jpg",
    "description": "In Colombia, it's common to see crosses on the backs of road signs.",
    "category": "Signposts",
    "countries": [
      {
        "name": "Colombia",
        "flag": "🇨🇴"
      }
    ],
    "memberIds": [
      "64de6bbd-37cd-4385-8208-149d5c398a3b"
    ]
  },
  {
    "id": "79b20d05-564b-48c1-b7bf-2229a4727634",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/79b20d05-564b-48c1-b7bf-2229a4727634.jpg",
    "description": "Signposts in Thailand are typically wooden and are painted white with a black section on their base.",
    "category": "Signposts",
    "countries": [
      {
        "name": "Thailand",
        "flag": "🇹🇭"
      }
    ],
    "memberIds": [
      "79b20d05-564b-48c1-b7bf-2229a4727634"
    ]
  },
  {
    "id": "85451a68-6c7b-43b3-b260-1bfa9c0cdd0a",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/85451a68-6c7b-43b3-b260-1bfa9c0cdd0a.jpg",
    "description": "In many parts of Bolivia, road signs are mounted on thick, unpainted posts.",
    "category": "Signposts",
    "countries": [
      {
        "name": "Bolivia",
        "flag": "🇧🇴"
      }
    ],
    "memberIds": [
      "85451a68-6c7b-43b3-b260-1bfa9c0cdd0a"
    ]
  },
  {
    "id": "9a7533cc-50cb-496d-94eb-a71b30541ad9",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/9a7533cc-50cb-496d-94eb-a71b30541ad9.jpg",
    "description": "In Peru, sign poles are notable for often being set in solid concrete blocks that are elevated above ground level.",
    "category": "Signposts",
    "countries": [
      {
        "name": "Peru",
        "flag": "🇵🇪"
      }
    ],
    "memberIds": [
      "9a7533cc-50cb-496d-94eb-a71b30541ad9"
    ]
  },
  {
    "id": "a96aecc0-41f6-488d-a387-6ff01477fa54",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/a96aecc0-41f6-488d-a387-6ff01477fa54.jpg",
    "description": "Traffic lights in Uruguay are often mounted on poles with black/white or black/yellow stripes.",
    "category": "Signposts",
    "countries": [
      {
        "name": "Uruguay",
        "flag": "🇺🇾"
      }
    ],
    "memberIds": [
      "a96aecc0-41f6-488d-a387-6ff01477fa54"
    ]
  },
  {
    "id": "b1dc607e-4cb3-434e-817d-6e21d90740fe",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/b1dc607e-4cb3-434e-817d-6e21d90740fe.jpg",
    "description": "The UAE is one of only a few countries in the world to have some black and white striped poles. Although Jordan sometimes has these too however they are much rarer in Jordan.",
    "category": "Signposts",
    "countries": [
      {
        "name": "United Arab Emirates (UAE)",
        "flag": "🇦🇪"
      }
    ],
    "memberIds": [
      "b1dc607e-4cb3-434e-817d-6e21d90740fe"
    ]
  },
  {
    "id": "b68e8a8d-e3a2-4fe4-a227-59dcbefefff6",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/b68e8a8d-e3a2-4fe4-a227-59dcbefefff6.jpg",
    "description": "In Colombia, signs are typically mounted on very narrow poles that are painted white.",
    "category": "Signposts",
    "countries": [
      {
        "name": "Colombia",
        "flag": "🇨🇴"
      }
    ],
    "memberIds": [
      "b68e8a8d-e3a2-4fe4-a227-59dcbefefff6"
    ]
  },
  {
    "id": "cd5d8fda-0ccc-40f7-bd02-1d97fae931d1",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/cd5d8fda-0ccc-40f7-bd02-1d97fae931d1.jpg",
    "description": "Chilean road signs are mounted on poles that are quite thin and often have a slot at the top of the signpost.",
    "category": "Signposts",
    "countries": [
      {
        "name": "Chile",
        "flag": "🇨🇱"
      }
    ],
    "memberIds": [
      "cd5d8fda-0ccc-40f7-bd02-1d97fae931d1"
    ]
  },
  {
    "id": "d118e637-624d-4581-a436-3627e52097fa",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/d118e637-624d-4581-a436-3627e52097fa.jpg",
    "description": "Malaysia is notable for its many black and white striped street sign poles, a feature that is rare globally.",
    "category": "Signposts",
    "countries": [
      {
        "name": "Malaysia",
        "flag": "🇲🇾"
      }
    ],
    "memberIds": [
      "d118e637-624d-4581-a436-3627e52097fa"
    ]
  },
  {
    "id": "da52ddaa-3db1-48ed-a91d-92888db54fcc",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/da52ddaa-3db1-48ed-a91d-92888db54fcc.jpg",
    "description": "Sign posts in Uruguay are typically thick, white, and wooden.",
    "category": "Signposts",
    "countries": [
      {
        "name": "Uruguay",
        "flag": "🇺🇾"
      }
    ],
    "memberIds": [
      "da52ddaa-3db1-48ed-a91d-92888db54fcc"
    ]
  },
  {
    "id": "deaf58ff-d7c0-460c-aae7-05519984595f",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/deaf58ff-d7c0-460c-aae7-05519984595f.jpg",
    "description": "Estonian signposts are sometimes wrapped in blue/white wrappers on the base.",
    "category": "Signposts",
    "countries": [
      {
        "name": "Estonia",
        "flag": "🇪🇪"
      }
    ],
    "memberIds": [
      "deaf58ff-d7c0-460c-aae7-05519984595f"
    ]
  },
  {
    "id": "235b83c0-08b5-4538-b6d5-76df6f6fbbaa",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/235b83c0-08b5-4538-b6d5-76df6f6fbbaa.jpg",
    "description": "Norway often has dashed white lines on the side of the road.",
    "category": "Street Markings",
    "countries": [
      {
        "name": "Norway",
        "flag": "🇳🇴"
      }
    ],
    "memberIds": [
      "235b83c0-08b5-4538-b6d5-76df6f6fbbaa"
    ]
  },
  {
    "id": "2742f558-36a9-4114-8b05-5342d4d80276",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/2742f558-36a9-4114-8b05-5342d4d80276.jpg",
    "description": "In Czechia, roads often have solid outer lines with no center line, a feature useful for distinguishing Czechia from Slovakia.",
    "category": "Street Markings",
    "countries": [
      {
        "name": "Czech Republic",
        "flag": "🇨🇿"
      }
    ],
    "memberIds": [
      "2742f558-36a9-4114-8b05-5342d4d80276"
    ]
  },
  {
    "id": "2f8a7b08-f226-4c2f-92d8-036c4f8bc3b0",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/2f8a7b08-f226-4c2f-92d8-036c4f8bc3b0.jpg",
    "description": "Malaysia often has black-and-white street markings and guardrails.",
    "category": "Street Markings",
    "countries": [
      {
        "name": "Malaysia",
        "flag": "🇲🇾"
      }
    ],
    "memberIds": [
      "2f8a7b08-f226-4c2f-92d8-036c4f8bc3b0"
    ]
  },
  {
    "id": "3e2816d4-3367-4a8c-a822-d04f65df679b",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/3e2816d4-3367-4a8c-a822-d04f65df679b.jpg",
    "description": "Qatari roads are mainly surrounded by these black and white curbs that look like they have been freshly painted.",
    "category": "Street Markings",
    "countries": [
      {
        "name": "Qatar",
        "flag": "🇶🇦"
      }
    ],
    "memberIds": [
      "3e2816d4-3367-4a8c-a822-d04f65df679b"
    ]
  },
  {
    "id": "40f6f198-fba5-4863-9974-692dba3e115a",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/40f6f198-fba5-4863-9974-692dba3e115a.jpg",
    "description": "The paved road quality in Rwanda is high. Roads typically feature a yellow center line and white sidelines. Black-and-white curbs are common.",
    "category": "Street Markings",
    "countries": [
      {
        "name": "Rwanda",
        "flag": "🇷🇼"
      }
    ],
    "memberIds": [
      "40f6f198-fba5-4863-9974-692dba3e115a"
    ]
  },
  {
    "id": "4562a3c7-fdd0-4c2a-a56a-d3da74921a4d",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/4562a3c7-fdd0-4c2a-a56a-d3da74921a4d.jpg",
    "description": "Thailand sometimes has yellow middle lines, striped or solid. However, white middle lines are common too.",
    "category": "Street Markings",
    "countries": [
      {
        "name": "Thailand",
        "flag": "🇹🇭"
      }
    ],
    "memberIds": [
      "4562a3c7-fdd0-4c2a-a56a-d3da74921a4d"
    ]
  },
  {
    "id": "4ab03d3d-8836-4483-ab7e-100097c45b63",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/4ab03d3d-8836-4483-ab7e-100097c45b63.jpg",
    "description": "In Norway, roads often feature yellow center lines and white side lines.",
    "category": "Street Markings",
    "countries": [
      {
        "name": "Norway",
        "flag": "🇳🇴"
      }
    ],
    "memberIds": [
      "4ab03d3d-8836-4483-ab7e-100097c45b63"
    ]
  },
  {
    "id": "6b2328fd-a264-4531-b12d-92ff8fb6aa8a",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/6b2328fd-a264-4531-b12d-92ff8fb6aa8a.jpg",
    "description": "In Uruguay, roads often feature triple lines, consisting of double yellow lines with white dashes in between. This design is not found elsewhere in the Americas.",
    "category": "Street Markings",
    "countries": [
      {
        "name": "Uruguay",
        "flag": "🇺🇾"
      }
    ],
    "memberIds": [
      "6b2328fd-a264-4531-b12d-92ff8fb6aa8a"
    ]
  },
  {
    "id": "6d6dfc54-d11a-438e-ab42-f69c29414d0c",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/6d6dfc54-d11a-438e-ab42-f69c29414d0c.jpg",
    "description": "Chile sometimes has all-yellow road lines. In South America, this is unique to Chile.",
    "category": "Street Markings",
    "countries": [
      {
        "name": "Chile",
        "flag": "🇨🇱"
      }
    ],
    "memberIds": [
      "6d6dfc54-d11a-438e-ab42-f69c29414d0c"
    ]
  },
  {
    "id": "72751c77-8a87-4b59-8dc6-b1d2a8a43234",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/72751c77-8a87-4b59-8dc6-b1d2a8a43234.jpg",
    "description": "In Finland, road lines usually consist of solid white side lines (when present) and a center line that can be white or yellow, sometimes accompanied by a secondary line or stripes.",
    "category": "Street Markings",
    "countries": [
      {
        "name": "Finland",
        "flag": "🇫🇮"
      }
    ],
    "memberIds": [
      "72751c77-8a87-4b59-8dc6-b1d2a8a43234"
    ]
  },
  {
    "id": "7421d1fd-5ddb-45ba-8584-b8f2dce7967c",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/7421d1fd-5ddb-45ba-8584-b8f2dce7967c.jpg",
    "description": "In Iceland, some roads feature white, dashed edge markings, with grass often extending right up to the edge of the road. Additionally, roads in Iceland often have a distinctive dark color.",
    "category": "Street Markings",
    "countries": [
      {
        "name": "Iceland",
        "flag": "🇮🇸"
      }
    ],
    "memberIds": [
      "7421d1fd-5ddb-45ba-8584-b8f2dce7967c"
    ]
  },
  {
    "id": "7a060db4-816b-4766-8d33-24d31ddf8a2c",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/7a060db4-816b-4766-8d33-24d31ddf8a2c.jpg",
    "description": "In Brazil, roads typically have double yellow lines in the middle and white outer lines.",
    "category": "Street Markings",
    "countries": [
      {
        "name": "Brazil",
        "flag": "🇧🇷"
      }
    ],
    "memberIds": [
      "7a060db4-816b-4766-8d33-24d31ddf8a2c"
    ]
  },
  {
    "id": "7eef6ba4-4d5a-4843-ae4d-f01f5a1fd986",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/7eef6ba4-4d5a-4843-ae4d-f01f5a1fd986.jpg",
    "description": "Poland’s double middle lines are very common and usually a good clue for Poland.",
    "category": "Street Markings",
    "countries": [
      {
        "name": "Poland",
        "flag": "🇵🇱"
      }
    ],
    "memberIds": [
      "7eef6ba4-4d5a-4843-ae4d-f01f5a1fd986"
    ]
  },
  {
    "id": "89835587-af10-44e0-a6bd-756a7f314c62",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/89835587-af10-44e0-a6bd-756a7f314c62.jpg",
    "description": "Malaysia occasionally features a unique road characteristic: thick, yellow lines that run perpendicular to the road.",
    "category": "Street Markings",
    "countries": [
      {
        "name": "Malaysia",
        "flag": "🇲🇾"
      }
    ],
    "memberIds": [
      "89835587-af10-44e0-a6bd-756a7f314c62"
    ]
  },
  {
    "id": "89c58ba7-7deb-453a-b040-1984645aab4c",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/89c58ba7-7deb-453a-b040-1984645aab4c.jpg",
    "description": "In Sweden, roads typically have white dashed side lines and a white center line, with the gaps between the side dashes being longer than the dashes themselves.",
    "category": "Street Markings",
    "countries": [
      {
        "name": "Sweden",
        "flag": "🇸🇪"
      }
    ],
    "memberIds": [
      "89c58ba7-7deb-453a-b040-1984645aab4c"
    ]
  },
  {
    "id": "97644570-b3da-42c5-b3ef-d7168ee9f11d",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/97644570-b3da-42c5-b3ef-d7168ee9f11d.jpg",
    "description": "In Chile, all-white road lines are common. This is a good clue for Chile when in South America, but it's not unique. Argentina also sometimes has all-white roads.",
    "category": "Street Markings",
    "countries": [
      {
        "name": "Chile",
        "flag": "🇨🇱"
      }
    ],
    "memberIds": [
      "97644570-b3da-42c5-b3ef-d7168ee9f11d"
    ]
  },
  {
    "id": "a06eadde-9eaa-421e-840f-9095625031de",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/a06eadde-9eaa-421e-840f-9095625031de.jpg",
    "description": "Street markings in the Philippines are typically white but can sometimes be single or double yellow lines.",
    "category": "Street Markings",
    "countries": [
      {
        "name": "Philippines",
        "flag": "🇵🇭"
      }
    ],
    "memberIds": [
      "a06eadde-9eaa-421e-840f-9095625031de"
    ]
  },
  {
    "id": "ac2ebe81-2356-42da-9403-b7ffa6a81047",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/ac2ebe81-2356-42da-9403-b7ffa6a81047.jpg",
    "description": "Many Greek roads feature a double white or yellow center line.",
    "category": "Street Markings",
    "countries": [
      {
        "name": "Greece",
        "flag": "🇬🇷"
      }
    ],
    "memberIds": [
      "ac2ebe81-2356-42da-9403-b7ffa6a81047"
    ]
  },
  {
    "id": "b855ae17-7bc5-45f3-9f44-6f3923397925",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/b855ae17-7bc5-45f3-9f44-6f3923397925.jpg",
    "description": "Malaysia sometimes has these double, white, continuous road lines. These are fairly rare around the rest of the world.",
    "category": "Street Markings",
    "countries": [
      {
        "name": "Malaysia",
        "flag": "🇲🇾"
      }
    ],
    "memberIds": [
      "b855ae17-7bc5-45f3-9f44-6f3923397925"
    ]
  },
  {
    "id": "bf37748d-9a60-488d-9ef8-db14e19ab6bd",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/bf37748d-9a60-488d-9ef8-db14e19ab6bd.jpg",
    "description": "Many French roads have these very long, white dashes along both sides of the road. Nowhere else in Europe has such long side dashes as French dashes.",
    "category": "Street Markings",
    "countries": [
      {
        "name": "France",
        "flag": "🇫🇷"
      }
    ],
    "memberIds": [
      "bf37748d-9a60-488d-9ef8-db14e19ab6bd"
    ]
  },
  {
    "id": "cbae3057-1e82-4a9e-ba7a-5dcc18b9a84e",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/cbae3057-1e82-4a9e-ba7a-5dcc18b9a84e.jpg",
    "description": "In Denmark, main roads often feature distinct short-dashed edge markings.",
    "category": "Street Markings",
    "countries": [
      {
        "name": "Denmark",
        "flag": "🇩🇰"
      }
    ],
    "memberIds": [
      "cbae3057-1e82-4a9e-ba7a-5dcc18b9a84e"
    ]
  },
  {
    "id": "e0fbe3c0-5dcc-4769-a00c-8348e8533002",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/e0fbe3c0-5dcc-4769-a00c-8348e8533002.jpg",
    "description": "The French island of Corsica often has shorter, white dashes on the sides of the road. It also has mountains in the centre of the island and a Mediterranean feel elsewhere.",
    "category": "Street Markings",
    "countries": [
      {
        "name": "France",
        "flag": "🇫🇷"
      }
    ],
    "memberIds": [
      "e0fbe3c0-5dcc-4769-a00c-8348e8533002"
    ]
  },
  {
    "id": "ecaeee67-bf27-4f9b-a68c-47fd89faffe1",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/ecaeee67-bf27-4f9b-a68c-47fd89faffe1.jpg",
    "description": "Yellow, dashed edge lines on the road are quite common in Ireland but very rare in the U. K.. This is a good method to tell Ireland apart from the U.K.",
    "category": "Street Markings",
    "countries": [
      {
        "name": "Ireland",
        "flag": "🇮🇪"
      }
    ],
    "memberIds": [
      "ecaeee67-bf27-4f9b-a68c-47fd89faffe1"
    ]
  },
  {
    "id": "f786bb3c-945a-42b2-8b54-c584443c6320",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/f786bb3c-945a-42b2-8b54-c584443c6320.jpg",
    "description": "In Indonesia, the outer road lines are always white. The center line is white or yellow.",
    "category": "Street Markings",
    "countries": [
      {
        "name": "Indonesia",
        "flag": "🇮🇩"
      }
    ],
    "memberIds": [
      "f786bb3c-945a-42b2-8b54-c584443c6320"
    ]
  },
  {
    "id": "fb2ce6cf-7d2a-4c69-b5bb-3676fd9a744d",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/fb2ce6cf-7d2a-4c69-b5bb-3676fd9a744d.jpg",
    "description": "In Uruguay, road lines frequently consist of white dashes in the center alongside a continuous yellow line. copy",
    "category": "Street Markings",
    "countries": [
      {
        "name": "Argentina",
        "flag": "🇦🇷"
      },
      {
        "name": "Uruguay",
        "flag": "🇺🇾"
      }
    ],
    "memberIds": [
      "f870f8d9-3a34-4705-b0e0-34a11b684b90",
      "fb2ce6cf-7d2a-4c69-b5bb-3676fd9a744d"
    ]
  },
  {
    "id": "198245c8-6b2a-423a-9277-be37f0148f80",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/198245c8-6b2a-423a-9277-be37f0148f80.jpg",
    "description": "In Sweden, street names often end with the suffixes '...gatan' or '...vägen'.",
    "category": "Street Name",
    "countries": [
      {
        "name": "Sweden",
        "flag": "🇸🇪"
      }
    ],
    "memberIds": [
      "198245c8-6b2a-423a-9277-be37f0148f80"
    ]
  },
  {
    "id": "1da57002-f22c-496f-9d5d-e580e341f9c1",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/1da57002-f22c-496f-9d5d-e580e341f9c1.jpg",
    "description": "Vienna in Austria can be distinguished by its blue coloured street name signs.",
    "category": "Street Name",
    "countries": [
      {
        "name": "Austria",
        "flag": "🇦🇹"
      }
    ],
    "memberIds": [
      "1da57002-f22c-496f-9d5d-e580e341f9c1"
    ]
  },
  {
    "id": "216570eb-1d27-4f7f-b8fe-845d7dfb5b96",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/216570eb-1d27-4f7f-b8fe-845d7dfb5b96.jpg",
    "description": "The Hungarian word for street is \"utca\".",
    "category": "Street Name",
    "countries": [
      {
        "name": "Hungary",
        "flag": "🇭🇺"
      }
    ],
    "memberIds": [
      "216570eb-1d27-4f7f-b8fe-845d7dfb5b96"
    ]
  },
  {
    "id": "27822b0c-4bec-4343-a5f1-14d61f18f07a",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/27822b0c-4bec-4343-a5f1-14d61f18f07a.jpg",
    "description": "The word ‘rue’ translates from French to English as ‘street’. On metropolitan street corners, it’s standard to see the word ‘rue’ on signs.",
    "category": "Street Name",
    "countries": [
      {
        "name": "France",
        "flag": "🇫🇷"
      }
    ],
    "memberIds": [
      "27822b0c-4bec-4343-a5f1-14d61f18f07a"
    ]
  },
  {
    "id": "301a9c94-b2d8-4808-9c5f-9583911ed846",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/301a9c94-b2d8-4808-9c5f-9583911ed846.jpg",
    "description": "In Italian towns and cities, the street signs often have the word ‘VIA’ on them. This translates to English as ‘street’.",
    "category": "Street Name",
    "countries": [
      {
        "name": "Italy",
        "flag": "🇮🇹"
      }
    ],
    "memberIds": [
      "301a9c94-b2d8-4808-9c5f-9583911ed846"
    ]
  },
  {
    "id": "46a28fcb-c416-4b91-842a-03e31ca37be4",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/46a28fcb-c416-4b91-842a-03e31ca37be4.jpg",
    "description": "Australia typically has white street signs.",
    "category": "Street Name",
    "countries": [
      {
        "name": "Australia",
        "flag": "🇦🇺"
      }
    ],
    "memberIds": [
      "46a28fcb-c416-4b91-842a-03e31ca37be4"
    ]
  },
  {
    "id": "48c0d901-f33a-4c9e-a00d-06d07e097e9f",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/48c0d901-f33a-4c9e-a00d-06d07e097e9f.jpg",
    "description": "The Croatian word for street is Ulica. Croatian street signs are blue with white lettering.",
    "category": "Street Name",
    "countries": [
      {
        "name": "Croatia",
        "flag": "🇭🇷"
      }
    ],
    "memberIds": [
      "48c0d901-f33a-4c9e-a00d-06d07e097e9f"
    ]
  },
  {
    "id": "59de7f54-6246-47b6-a577-503febc0b880",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/59de7f54-6246-47b6-a577-503febc0b880.jpg",
    "description": "The Ukrainian word for street is вулиця (vulytsya), abbreviated as вул. (vul.).",
    "category": "Street Name",
    "countries": [
      {
        "name": "Ukraine",
        "flag": "🇺🇦"
      }
    ],
    "memberIds": [
      "59de7f54-6246-47b6-a577-503febc0b880"
    ]
  },
  {
    "id": "5f43dd84-1059-40c7-a230-2e9931e8ff28",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/5f43dd84-1059-40c7-a230-2e9931e8ff28.jpg",
    "description": "In Dutch, the ‘weg’ suffix means ‘road’ and the ‘straat’ suffix means ‘street’.",
    "category": "Street Name",
    "countries": [
      {
        "name": "Netherlands",
        "flag": "🇳🇱"
      }
    ],
    "memberIds": [
      "5f43dd84-1059-40c7-a230-2e9931e8ff28"
    ]
  },
  {
    "id": "6123febd-5751-439b-8754-aa06f9d132d6",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/6123febd-5751-439b-8754-aa06f9d132d6.jpg",
    "description": "Ankara is the only city in Turkey to have these unique-looking street signs that feature a curved top-middle section of the sign.",
    "category": "Street Name",
    "countries": [
      {
        "name": "Turkey",
        "flag": "🇹🇷"
      }
    ],
    "memberIds": [
      "6123febd-5751-439b-8754-aa06f9d132d6"
    ]
  },
  {
    "id": "6c27ffdc-beae-4b77-9fbd-9cb814c99dd3",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/6c27ffdc-beae-4b77-9fbd-9cb814c99dd3.jpg",
    "description": "In Belgium cities, it is common to have the city’s name on street signs. In the above example, the city name ‘Liege’ is written on the street sign.",
    "category": "Street Name",
    "countries": [
      {
        "name": "Belgium",
        "flag": "🇧🇪"
      }
    ],
    "memberIds": [
      "6c27ffdc-beae-4b77-9fbd-9cb814c99dd3"
    ]
  },
  {
    "id": "6d79e40c-af69-489f-ad28-ac3bcc5c881f",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/6d79e40c-af69-489f-ad28-ac3bcc5c881f.jpg",
    "description": "These distinctive, green street signs with a white border and white lettering are common throughout the Dominican Republic.",
    "category": "Street Name",
    "countries": [
      {
        "name": "Dominican Republic",
        "flag": "🇩🇴"
      }
    ],
    "memberIds": [
      "6d79e40c-af69-489f-ad28-ac3bcc5c881f"
    ]
  },
  {
    "id": "767aab5d-0bb4-47d4-b842-7d7d402f44f9",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/767aab5d-0bb4-47d4-b842-7d7d402f44f9.jpg",
    "description": "Lesotho steeet signs have green background with white text and yellow highway numbers. National road numbers start with A, but are often not printed on the sign.",
    "category": "Street Name",
    "countries": [
      {
        "name": "Lesotho",
        "flag": "🇱🇸"
      }
    ],
    "memberIds": [
      "767aab5d-0bb4-47d4-b842-7d7d402f44f9"
    ]
  },
  {
    "id": "92abced5-11f1-4b72-99b2-99deb86cc905",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/92abced5-11f1-4b72-99b2-99deb86cc905.jpg",
    "description": "The word ‘CALLE’ means ‘STREET’ in Spanish and often appears throughout Spain and Latin America.",
    "category": "Street Name",
    "countries": [
      {
        "name": "Spain",
        "flag": "🇪🇸"
      }
    ],
    "memberIds": [
      "92abced5-11f1-4b72-99b2-99deb86cc905"
    ]
  },
  {
    "id": "92f1d6da-95bf-4b3a-a985-074706cf777c",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/92f1d6da-95bf-4b3a-a985-074706cf777c.jpg",
    "description": "New Zealand street signs are blue or green.",
    "category": "Street Name",
    "countries": [
      {
        "name": "New Zealand",
        "flag": "🇳🇿"
      }
    ],
    "memberIds": [
      "92f1d6da-95bf-4b3a-a985-074706cf777c"
    ]
  },
  {
    "id": "a5c8fd2e-93be-400a-bb37-a215b2bf0555",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/a5c8fd2e-93be-400a-bb37-a215b2bf0555.jpg",
    "description": "‘Triq’ means ‘street’ in Maltese and this word appears all over Malta on signs.",
    "category": "Street Name",
    "countries": [
      {
        "name": "Malta",
        "flag": "🇲🇹"
      }
    ],
    "memberIds": [
      "a5c8fd2e-93be-400a-bb37-a215b2bf0555"
    ]
  },
  {
    "id": "b973510e-06a8-4387-bdf3-4052975c467d",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/b973510e-06a8-4387-bdf3-4052975c467d.jpg",
    "description": "Danish street names tend to have the suffixes ‘…vej’ and ‘…gade’.",
    "category": "Street Name",
    "countries": [
      {
        "name": "Denmark",
        "flag": "🇩🇰"
      }
    ],
    "memberIds": [
      "b973510e-06a8-4387-bdf3-4052975c467d"
    ]
  },
  {
    "id": "d3484210-3e3f-4079-bde3-cfe857dd24da",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/d3484210-3e3f-4079-bde3-cfe857dd24da.jpg",
    "description": "Eswatini street signs, same as the other South African countries, has white text and yellow road numbers on green background. Road numbers in Eswatini start with MR.",
    "category": "Street Name",
    "countries": [
      {
        "name": "Eswatini",
        "flag": "🇸🇿"
      }
    ],
    "memberIds": [
      "d3484210-3e3f-4079-bde3-cfe857dd24da"
    ]
  },
  {
    "id": "d3b2442c-9bf5-4128-a90a-2922a7b05585",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/d3b2442c-9bf5-4128-a90a-2922a7b05585.jpg",
    "description": "In Norway, street signs often end with \"...vei\" / \"...veien\" or \"...gate\" / \"...gata\".",
    "category": "Street Name",
    "countries": [
      {
        "name": "Norway",
        "flag": "🇳🇴"
      }
    ],
    "memberIds": [
      "d3b2442c-9bf5-4128-a90a-2922a7b05585"
    ]
  },
  {
    "id": "eacf9ca6-5844-464e-9ee6-32aab4df28af",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/eacf9ca6-5844-464e-9ee6-32aab4df28af.jpg",
    "description": "The Bulgarian term for street is \"улица\".",
    "category": "Street Name",
    "countries": [
      {
        "name": "Bulgaria",
        "flag": "🇧🇬"
      }
    ],
    "memberIds": [
      "eacf9ca6-5844-464e-9ee6-32aab4df28af"
    ]
  },
  {
    "id": "eba234df-e56d-427d-8182-86dcd5184295",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/eba234df-e56d-427d-8182-86dcd5184295.jpg",
    "description": "Finnish street names typically end in \"...katu\" or \"…ntie\".",
    "category": "Street Name",
    "countries": [
      {
        "name": "Finland",
        "flag": "🇫🇮"
      }
    ],
    "memberIds": [
      "eba234df-e56d-427d-8182-86dcd5184295"
    ]
  },
  {
    "id": "ec4d8729-7fe3-44a9-b01b-1642b425d770",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/ec4d8729-7fe3-44a9-b01b-1642b425d770.jpg",
    "description": "The Albanian word for street is rruga.",
    "category": "Street Name",
    "countries": [
      {
        "name": "Albania",
        "flag": "🇦🇱"
      }
    ],
    "memberIds": [
      "ec4d8729-7fe3-44a9-b01b-1642b425d770"
    ]
  },
  {
    "id": "03ec8439-3a23-484e-9500-ec3111bb02ca",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/03ec8439-3a23-484e-9500-ec3111bb02ca.jpg",
    "description": "Swedish directional signs are white on blue background with a thin arrow on the sides.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Sweden",
        "flag": "🇸🇪"
      }
    ],
    "memberIds": [
      "03ec8439-3a23-484e-9500-ec3111bb02ca"
    ]
  },
  {
    "id": "04b6bec8-29cb-47c3-a701-076eeb12d39b",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/04b6bec8-29cb-47c3-a701-076eeb12d39b.jpg",
    "description": "In Finland, minor directional signs have white text on blue background with a bold arrow on the sides.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Finland",
        "flag": "🇫🇮"
      }
    ],
    "memberIds": [
      "04b6bec8-29cb-47c3-a701-076eeb12d39b"
    ]
  },
  {
    "id": "03f48e0c-eb1a-4a4c-8161-4eb42cf0e337",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/03f48e0c-eb1a-4a4c-8161-4eb42cf0e337.jpg",
    "description": "Poland has green coloured directional signs with white lettering.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Poland",
        "flag": "🇵🇱"
      }
    ],
    "memberIds": [
      "03f48e0c-eb1a-4a4c-8161-4eb42cf0e337"
    ]
  },
  {
    "id": "05ecb4e4-68c0-4f87-a47d-0ccc5f536596",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/05ecb4e4-68c0-4f87-a47d-0ccc5f536596.jpg",
    "description": "Iceland's warning signs, such as give-way signs, have yellow background with a red border with no outline around the red border.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Iceland",
        "flag": "🇮🇸"
      }
    ],
    "memberIds": [
      "05ecb4e4-68c0-4f87-a47d-0ccc5f536596"
    ]
  },
  {
    "id": "06c49ba3-1ff7-4af6-afa5-4218406685fa",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/06c49ba3-1ff7-4af6-afa5-4218406685fa.jpg",
    "description": "Warning signs in Norway feature a triangular shape with a red border and white background. Give-way signs specifically have an additional outline outside the red border.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Norway",
        "flag": "🇳🇴"
      }
    ],
    "memberIds": [
      "06c49ba3-1ff7-4af6-afa5-4218406685fa"
    ]
  },
  {
    "id": "39cc5dfd-e8d0-4e26-82e4-3dd785deebb7",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/39cc5dfd-e8d0-4e26-82e4-3dd785deebb7.jpg",
    "description": "Warning signs in Finland feature a triangular shape with a red border and yellow background. Give-way signs specifically have an additional outline outside the red border.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Finland",
        "flag": "🇫🇮"
      }
    ],
    "memberIds": [
      "39cc5dfd-e8d0-4e26-82e4-3dd785deebb7"
    ]
  },
  {
    "id": "a0dbd31a-0432-4ae3-bbf8-e528f5351103",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/a0dbd31a-0432-4ae3-bbf8-e528f5351103.jpg",
    "description": "Warning signs in Sweden feature a triangular shape with a red border and yellow background. Give-way signs specifically have NO outline outside the red border.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Sweden",
        "flag": "🇸🇪"
      }
    ],
    "memberIds": [
      "a0dbd31a-0432-4ae3-bbf8-e528f5351103"
    ]
  },
  {
    "id": "c577d141-5353-4d38-9b0d-fe8d6429a35c",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/c577d141-5353-4d38-9b0d-fe8d6429a35c.jpg",
    "description": "Warning signs in Denmark feature a triangular shape with a red border and white background. Give-way signs specifically have NO outline outside the red border.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Denmark",
        "flag": "🇩🇰"
      }
    ],
    "memberIds": [
      "c577d141-5353-4d38-9b0d-fe8d6429a35c"
    ]
  },
  {
    "id": "08189c7e-8f25-49d5-a114-50270169afc7",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/08189c7e-8f25-49d5-a114-50270169afc7.jpg",
    "description": "Direction signs in Latvia are blue with white text. The arrow has a diagonal side edge and looks slightly more stylized than in Lithuana and Estonia.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Latvia",
        "flag": "🇱🇻"
      }
    ],
    "memberIds": [
      "08189c7e-8f25-49d5-a114-50270169afc7"
    ]
  },
  {
    "id": "0a314a28-53ad-4aa9-a64c-3a53a3ff508c",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/0a314a28-53ad-4aa9-a64c-3a53a3ff508c.jpg",
    "description": "Danish directional signs are often blue and white and in the same style as the red and white directional signs.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Denmark",
        "flag": "🇩🇰"
      }
    ],
    "memberIds": [
      "0a314a28-53ad-4aa9-a64c-3a53a3ff508c"
    ]
  },
  {
    "id": "0c8233cb-4006-4dad-895d-bcebd0cf4260",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/0c8233cb-4006-4dad-895d-bcebd0cf4260.jpg",
    "description": "The French region of Brittany in north-western France has bilingual road signs featuring both French and Breton.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "France",
        "flag": "🇫🇷"
      }
    ],
    "memberIds": [
      "0c8233cb-4006-4dad-895d-bcebd0cf4260"
    ]
  },
  {
    "id": "0d307b7f-a71d-47ff-a3c2-333e2bb88dfa",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/0d307b7f-a71d-47ff-a3c2-333e2bb88dfa.jpg",
    "description": "In major Austrian cities, the word ‘EINBAHN’ is written on these blue signs everywhere.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Austria",
        "flag": "🇦🇹"
      }
    ],
    "memberIds": [
      "0d307b7f-a71d-47ff-a3c2-333e2bb88dfa"
    ]
  },
  {
    "id": "0edab071-56ce-4fbe-bf37-5bf435e744f7",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/0edab071-56ce-4fbe-bf37-5bf435e744f7.jpg",
    "description": "Slovenian directional signs have black text on yellow background.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Slovenia",
        "flag": "🇸🇮"
      }
    ],
    "memberIds": [
      "0edab071-56ce-4fbe-bf37-5bf435e744f7"
    ]
  },
  {
    "id": "9957ff1c-a719-4753-96b2-7e02708baecd",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/9957ff1c-a719-4753-96b2-7e02708baecd.jpg",
    "description": "Slovenian settlement signs have black text on yellow background.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Slovenia",
        "flag": "🇸🇮"
      }
    ],
    "memberIds": [
      "9957ff1c-a719-4753-96b2-7e02708baecd"
    ]
  },
  {
    "id": "10c05183-92af-4bf3-b868-9dbda119d983",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/10c05183-92af-4bf3-b868-9dbda119d983.jpg",
    "description": "The official language of Tunisia is Arabic however French is also widely spoken and appears on signs alongside Arabic.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Tunisia",
        "flag": "🇹🇳"
      }
    ],
    "memberIds": [
      "10c05183-92af-4bf3-b868-9dbda119d983"
    ]
  },
  {
    "id": "11e1f324-2ab9-4c2e-ab96-4d9d003096de",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/11e1f324-2ab9-4c2e-ab96-4d9d003096de.jpg",
    "description": "Slovakian road signs typically feature borders directly on the edge of the sign. In contrast, Czech signs more commonly have borders set apart from the edge by a strip matching the sign's background color.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Slovakia",
        "flag": "🇸🇰"
      }
    ],
    "memberIds": [
      "11e1f324-2ab9-4c2e-ab96-4d9d003096de"
    ]
  },
  {
    "id": "fc9bd9a7-c6fe-4f69-a2c8-e9de1360c412",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/fc9bd9a7-c6fe-4f69-a2c8-e9de1360c412.jpg",
    "description": "Czech road signs typically have borders set apart from the edge by a strip matching the sign's background color. In contrast, Slovakian signs more commonly feature borders directly on the edge of the sign.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Czech Republic",
        "flag": "🇨🇿"
      }
    ],
    "memberIds": [
      "fc9bd9a7-c6fe-4f69-a2c8-e9de1360c412"
    ]
  },
  {
    "id": "13a133cc-9c3a-40c4-b8a7-6f67c040de64",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/13a133cc-9c3a-40c4-b8a7-6f67c040de64.jpg",
    "description": "In Uruguayan cities, it's common to see black and white arrows affixed to walls and poles.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Uruguay",
        "flag": "🇺🇾"
      }
    ],
    "memberIds": [
      "13a133cc-9c3a-40c4-b8a7-6f67c040de64"
    ]
  },
  {
    "id": "13eb16b0-8151-49ba-9857-43ecf3a38b8e",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/13eb16b0-8151-49ba-9857-43ecf3a38b8e.jpg",
    "description": "Japanese directional signs are blue with white lettering.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Japan",
        "flag": "🇯🇵"
      }
    ],
    "memberIds": [
      "13eb16b0-8151-49ba-9857-43ecf3a38b8e"
    ]
  },
  {
    "id": "1a1ebeac-7c3b-49bd-9c29-4ecc6d1378f0",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/1a1ebeac-7c3b-49bd-9c29-4ecc6d1378f0.jpg",
    "description": "This image shows three signs that are visible in the Northern Mariana Islands. Depicted are: the leftmost stop sign (they have English as their language), the highway shield sign (we are on route 308) and the US Speed Limit sign (the US own this territory). Also note the US style metal poles with sm",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Northern Mariana Islands",
        "flag": "🇲🇵"
      }
    ],
    "memberIds": [
      "1a1ebeac-7c3b-49bd-9c29-4ecc6d1378f0"
    ]
  },
  {
    "id": "1a2c06e9-c427-47ba-9ae4-dbca9c7f0d7a",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/1a2c06e9-c427-47ba-9ae4-dbca9c7f0d7a.jpg",
    "description": "Most Brazilian road signs have the backs painted black.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Brazil",
        "flag": "🇧🇷"
      }
    ],
    "memberIds": [
      "1a2c06e9-c427-47ba-9ae4-dbca9c7f0d7a"
    ]
  },
  {
    "id": "1a557d09-7f5f-488a-94ca-21117799acd0",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/1a557d09-7f5f-488a-94ca-21117799acd0.jpg",
    "description": "Turkey uses either blue or green coloured directional signs.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Turkey",
        "flag": "🇹🇷"
      }
    ],
    "memberIds": [
      "1a557d09-7f5f-488a-94ca-21117799acd0"
    ]
  },
  {
    "id": "1beacdf8-d724-4073-b4f2-0a9306721fb2",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/1beacdf8-d724-4073-b4f2-0a9306721fb2.jpg",
    "description": "Pedestrian crossing signs in Lithuania have 3 stripes. The person has a detached head.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Lithuania",
        "flag": "🇱🇹"
      }
    ],
    "memberIds": [
      "1beacdf8-d724-4073-b4f2-0a9306721fb2"
    ]
  },
  {
    "id": "1c129b03-adf0-43c4-8502-83cd35cfd6f3",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/1c129b03-adf0-43c4-8502-83cd35cfd6f3.jpg",
    "description": "Botswana’s highway signage are green with white text and yellow highway numbers. Botswana uses the letter A for all of their national roads.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Botswana",
        "flag": "🇧🇼"
      }
    ],
    "memberIds": [
      "1c129b03-adf0-43c4-8502-83cd35cfd6f3"
    ]
  },
  {
    "id": "1c41aaa8-6b26-4b68-a28a-a6e21df17196",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/1c41aaa8-6b26-4b68-a28a-a6e21df17196.jpg",
    "description": "Montenegro’s directional road signs are often yellow with black lettering.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Montenegro",
        "flag": "🇲🇪"
      }
    ],
    "memberIds": [
      "1c41aaa8-6b26-4b68-a28a-a6e21df17196"
    ]
  },
  {
    "id": "1e748e19-61d0-445d-b436-9d560082a03d",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/1e748e19-61d0-445d-b436-9d560082a03d.jpg",
    "description": "Ecuador frequently uses road signs that are square with white background.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Ecuador",
        "flag": "🇪🇨"
      }
    ],
    "memberIds": [
      "1e748e19-61d0-445d-b436-9d560082a03d"
    ]
  },
  {
    "id": "1ee396cd-bc76-49eb-a64c-5b4dc732490f",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/1ee396cd-bc76-49eb-a64c-5b4dc732490f.jpg",
    "description": "South African highway signs are green with white lettering and yellow highway numbers. Highways start with the letters R, M, or N.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "South Africa",
        "flag": "🇿🇦"
      }
    ],
    "memberIds": [
      "1ee396cd-bc76-49eb-a64c-5b4dc732490f"
    ]
  },
  {
    "id": "21a4c9a8-292e-425d-964a-95bc5c550ed1",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/21a4c9a8-292e-425d-964a-95bc5c550ed1.jpg",
    "description": "Polish pedestrian signs are the only ones in Europe to have just one horizontal line behind the person.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Poland",
        "flag": "🇵🇱"
      }
    ],
    "memberIds": [
      "21a4c9a8-292e-425d-964a-95bc5c550ed1"
    ]
  },
  {
    "id": "25b19d57-ceaf-4ad9-b600-6cc7b3ad98d0",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/25b19d57-ceaf-4ad9-b600-6cc7b3ad98d0.jpg",
    "description": "The font of Albanian street signs is uniquely bold with short, rounded corners.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Albania",
        "flag": "🇦🇱"
      }
    ],
    "memberIds": [
      "25b19d57-ceaf-4ad9-b600-6cc7b3ad98d0"
    ]
  },
  {
    "id": "25ffb721-250b-4aa9-8671-74a44b56abf2",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/25ffb721-250b-4aa9-8671-74a44b56abf2.jpg",
    "description": "There are two useful tips to help you pinpoint in Singapore. Firstly, three letter highway names (such as TPE, SLE and CTE above) are generally easy to find on the map. Secondly, other highways in Singapore are commonly named after the district they are located in. In the above example, Upper Changi",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Singapore",
        "flag": "🇸🇬"
      }
    ],
    "memberIds": [
      "25ffb721-250b-4aa9-8671-74a44b56abf2"
    ]
  },
  {
    "id": "2689a16e-c402-4d05-a13b-12674ff222fd",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/2689a16e-c402-4d05-a13b-12674ff222fd.jpg",
    "description": "The Canadian province of New Brunswick has words on signs in both English and French. On this sign we can see the English word ‘West’ and the French equivalent ‘Ouest’.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Canada",
        "flag": "🇨🇦"
      }
    ],
    "memberIds": [
      "2689a16e-c402-4d05-a13b-12674ff222fd"
    ]
  },
  {
    "id": "275c2432-a2d4-4aae-a1e4-d817cb22dc5b",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/275c2432-a2d4-4aae-a1e4-d817cb22dc5b.jpg",
    "description": "Australian give-way signs are written in black writing.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Australia",
        "flag": "🇦🇺"
      }
    ],
    "memberIds": [
      "275c2432-a2d4-4aae-a1e4-d817cb22dc5b"
    ]
  },
  {
    "id": "2778d54f-3341-41db-b56b-9090080d301b",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/2778d54f-3341-41db-b56b-9090080d301b.jpg",
    "description": "In Spain, borders on red road signs extend to the edge of the sign - there is no outline. This is a great way to identify Spain as there are many of these signs.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Spain",
        "flag": "🇪🇸"
      }
    ],
    "memberIds": [
      "2778d54f-3341-41db-b56b-9090080d301b"
    ]
  },
  {
    "id": "2a714ef7-b4f5-4c22-b55f-89fdbb90522b",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/2a714ef7-b4f5-4c22-b55f-89fdbb90522b.jpg",
    "description": "Iceland is the only European country to have a yellow background behind its pedestrian signs.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Iceland",
        "flag": "🇮🇸"
      }
    ],
    "memberIds": [
      "2a714ef7-b4f5-4c22-b55f-89fdbb90522b"
    ]
  },
  {
    "id": "2e588401-d555-4ce8-acf9-40ecaca91f3c",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/2e588401-d555-4ce8-acf9-40ecaca91f3c.jpg",
    "description": "Singapore street signs are distinctive, featuring pale green color, spaced-out and bold font.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Singapore",
        "flag": "🇸🇬"
      }
    ],
    "memberIds": [
      "2e588401-d555-4ce8-acf9-40ecaca91f3c"
    ]
  },
  {
    "id": "2f5106db-195c-4148-b0b5-76aad776d1a4",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/2f5106db-195c-4148-b0b5-76aad776d1a4.jpg",
    "description": "Estonian warning signs have a thin red border without any additional outline.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Estonia",
        "flag": "🇪🇪"
      }
    ],
    "memberIds": [
      "2f5106db-195c-4148-b0b5-76aad776d1a4"
    ]
  },
  {
    "id": "baeb1bf4-85b5-4ebf-bd29-00e24a7454fe",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/baeb1bf4-85b5-4ebf-bd29-00e24a7454fe.jpg",
    "description": "Lithuanian warning signs have a thin red border with a thin white outline.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Lithuania",
        "flag": "🇱🇹"
      }
    ],
    "memberIds": [
      "baeb1bf4-85b5-4ebf-bd29-00e24a7454fe"
    ]
  },
  {
    "id": "3182feb3-30be-4db9-a41e-528a462a8431",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/3182feb3-30be-4db9-a41e-528a462a8431.jpg",
    "description": "Directional signs in Denmark are unique with their white background and red writing. This color scheme is a clear indicator of being in Denmark.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Denmark",
        "flag": "🇩🇰"
      }
    ],
    "memberIds": [
      "3182feb3-30be-4db9-a41e-528a462a8431"
    ]
  },
  {
    "id": "33eae02b-d6db-4547-8857-9be2f948d6ba",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/33eae02b-d6db-4547-8857-9be2f948d6ba.jpg",
    "description": "The Russian term for street is улица.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Russia",
        "flag": "🇷🇺"
      }
    ],
    "memberIds": [
      "33eae02b-d6db-4547-8857-9be2f948d6ba"
    ]
  },
  {
    "id": "34fa232c-f7fa-432a-a6e9-0dde0e05f22f",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/34fa232c-f7fa-432a-a6e9-0dde0e05f22f.jpg",
    "description": "Greek directional signs are blue and have Greek written in yellow and English in white. They are a very distinct Greece feature.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Greece",
        "flag": "🇬🇷"
      }
    ],
    "memberIds": [
      "34fa232c-f7fa-432a-a6e9-0dde0e05f22f"
    ]
  },
  {
    "id": "37efa4e9-ff59-49f4-880e-7fb57783d945",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/37efa4e9-ff59-49f4-880e-7fb57783d945.jpg",
    "description": "Russian directional signs are blue with white lettering, most commonly displaying only Cyrillic words, though sometimes they include both Latin and Cyrillic.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Russia",
        "flag": "🇷🇺"
      }
    ],
    "memberIds": [
      "37efa4e9-ff59-49f4-880e-7fb57783d945"
    ]
  },
  {
    "id": "3f96f101-a8d9-4329-95c4-1cc4f64f6955",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/3f96f101-a8d9-4329-95c4-1cc4f64f6955.jpg",
    "description": "In the USA, they write the words ‘SPEED LIMIT’ on their signs indicating the maximum speed in the area. This contrasts Canada which writes ‘MAXIMUM’ on their equivalent signs.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "United States of America (USA)",
        "flag": "🇺🇸"
      }
    ],
    "memberIds": [
      "3f96f101-a8d9-4329-95c4-1cc4f64f6955"
    ]
  },
  {
    "id": "4118d8f6-3e03-4c59-83c4-dac5b05953a4",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/4118d8f6-3e03-4c59-83c4-dac5b05953a4.jpg",
    "description": "Green signs with white lettering provide highway information in South Korea. The expressway shields used by South Korea look similar to US Interstate shields. Expressway numbers are shown on the map in South Korea however you need to zoom in significantly to see them.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "South Korea",
        "flag": "🇰🇷"
      }
    ],
    "memberIds": [
      "4118d8f6-3e03-4c59-83c4-dac5b05953a4"
    ]
  },
  {
    "id": "41c75a0a-5f75-44c7-9c5a-16c0dd1a6e06",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/41c75a0a-5f75-44c7-9c5a-16c0dd1a6e06.jpg",
    "description": "In New Zealand, give-way signs have red text.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "New Zealand",
        "flag": "🇳🇿"
      }
    ],
    "memberIds": [
      "41c75a0a-5f75-44c7-9c5a-16c0dd1a6e06"
    ]
  },
  {
    "id": "42ed2e7e-d398-4de9-993d-6d7b3eecc0a1",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/42ed2e7e-d398-4de9-993d-6d7b3eecc0a1.jpg",
    "description": "Minor roads in France are known as ‘D’ roads (departmental roads). They are denoted by the letter ‘D’ and a number inside a yellow rectangle.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "France",
        "flag": "🇫🇷"
      }
    ],
    "memberIds": [
      "42ed2e7e-d398-4de9-993d-6d7b3eecc0a1"
    ]
  },
  {
    "id": "47a20bfd-71ca-49df-b53e-7a0baf2aacac",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/47a20bfd-71ca-49df-b53e-7a0baf2aacac.jpg",
    "description": "Town name signs in Slovakia have a thinner black outline around them compared to Czechia’s signs.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Slovakia",
        "flag": "🇸🇰"
      }
    ],
    "memberIds": [
      "47a20bfd-71ca-49df-b53e-7a0baf2aacac"
    ]
  },
  {
    "id": "493009bc-951e-4a04-9575-2284e9a1aa05",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/493009bc-951e-4a04-9575-2284e9a1aa05.jpg",
    "description": "Ireland stands out as it is the only place in Europe with yellow, diamond shaped warning signs.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Ireland",
        "flag": "🇮🇪"
      }
    ],
    "memberIds": [
      "493009bc-951e-4a04-9575-2284e9a1aa05"
    ]
  },
  {
    "id": "49c34793-0e27-44e5-aee6-ff85be990ac9",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/49c34793-0e27-44e5-aee6-ff85be990ac9.jpg",
    "description": "Spanish pedestrian crossing signs have 8 stripes - the highest number in Europe!",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Spain",
        "flag": "🇪🇸"
      }
    ],
    "memberIds": [
      "49c34793-0e27-44e5-aee6-ff85be990ac9"
    ]
  },
  {
    "id": "4ccbb7d8-4bd7-4f1f-a00a-80d203293722",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/4ccbb7d8-4bd7-4f1f-a00a-80d203293722.jpg",
    "description": "Finnish directional signs on highways can be blue or green colored.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Finland",
        "flag": "🇫🇮"
      }
    ],
    "memberIds": [
      "4ccbb7d8-4bd7-4f1f-a00a-80d203293722"
    ]
  },
  {
    "id": "4d74c34f-e9eb-4e36-984e-5bec0236de4a",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/4d74c34f-e9eb-4e36-984e-5bec0236de4a.jpg",
    "description": "Stop signs in Laos feature the Laos script plus the English word ‘STOP’.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Laos",
        "flag": "🇱🇦"
      }
    ],
    "memberIds": [
      "4d74c34f-e9eb-4e36-984e-5bec0236de4a"
    ]
  },
  {
    "id": "5032682b-1690-4eae-a72b-1af9b95d73b2",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/5032682b-1690-4eae-a72b-1af9b95d73b2.jpg",
    "description": "In Hungary, signs are typically attached to posts using four bolts, arranged in a tall rectangular shape, passing through the sign.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Hungary",
        "flag": "🇭🇺"
      }
    ],
    "memberIds": [
      "5032682b-1690-4eae-a72b-1af9b95d73b2"
    ]
  },
  {
    "id": "5089494f-c218-4d36-a64c-56f83150cc56",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/5089494f-c218-4d36-a64c-56f83150cc56.jpg",
    "description": "In Malaysia, the acronym 'AWAS' is commonly seen on road warning signs, signifying their road safety system.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Malaysia",
        "flag": "🇲🇾"
      }
    ],
    "memberIds": [
      "5089494f-c218-4d36-a64c-56f83150cc56"
    ]
  },
  {
    "id": "572c9fbe-62d2-4aed-ba8a-5d8a4308ab0c",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/572c9fbe-62d2-4aed-ba8a-5d8a4308ab0c.jpg",
    "description": "Iceland has these yellow and black directional signs. Some signs, especially in cities, can have a white background instead.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Iceland",
        "flag": "🇮🇸"
      }
    ],
    "memberIds": [
      "572c9fbe-62d2-4aed-ba8a-5d8a4308ab0c"
    ]
  },
  {
    "id": "608e9e8d-30ef-4d93-bc57-573ad2047767",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/608e9e8d-30ef-4d93-bc57-573ad2047767.jpg",
    "description": "In Poland, a unique type of warning sign can be found, characterized by a thin red outline and a yellow background.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Poland",
        "flag": "🇵🇱"
      }
    ],
    "memberIds": [
      "608e9e8d-30ef-4d93-bc57-573ad2047767"
    ]
  },
  {
    "id": "64b0f284-aa55-4616-808e-2361d131efa9",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/64b0f284-aa55-4616-808e-2361d131efa9.jpg",
    "description": "Montenegro also has many brown signs with white lettering.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Montenegro",
        "flag": "🇲🇪"
      }
    ],
    "memberIds": [
      "64b0f284-aa55-4616-808e-2361d131efa9"
    ]
  },
  {
    "id": "660023be-ad18-454b-8838-a336a3603bb8",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/660023be-ad18-454b-8838-a336a3603bb8.jpg",
    "description": "Danish settlement signs are black on white with a little village illustration on it.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Denmark",
        "flag": "🇩🇰"
      }
    ],
    "memberIds": [
      "660023be-ad18-454b-8838-a336a3603bb8"
    ]
  },
  {
    "id": "673a39c3-462c-4381-bc3d-adea0e9bbc75",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/673a39c3-462c-4381-bc3d-adea0e9bbc75.jpg",
    "description": "Norway uses yellow directional signs.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Norway",
        "flag": "🇳🇴"
      }
    ],
    "memberIds": [
      "673a39c3-462c-4381-bc3d-adea0e9bbc75"
    ]
  },
  {
    "id": "6884802a-94bf-4560-a411-00cb417bdebc",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/6884802a-94bf-4560-a411-00cb417bdebc.jpg",
    "description": "Bulgarian signs are written in both Cyrillic and Latin scripts, and they are typically colored blue or green.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Bulgaria",
        "flag": "🇧🇬"
      }
    ],
    "memberIds": [
      "6884802a-94bf-4560-a411-00cb417bdebc"
    ]
  },
  {
    "id": "69403a40-8dde-47fd-9f30-69fd618ef6e9",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/69403a40-8dde-47fd-9f30-69fd618ef6e9.jpg",
    "description": "Directional signs in Slovakia are rectangular with small white arrows. This contrasts directional signs in Czechia which have a large arrow that forms the shape of the sign.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Slovakia",
        "flag": "🇸🇰"
      }
    ],
    "memberIds": [
      "69403a40-8dde-47fd-9f30-69fd618ef6e9"
    ]
  },
  {
    "id": "6e65f530-340c-4ce0-b5cc-321b55e14689",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/6e65f530-340c-4ce0-b5cc-321b55e14689.jpg",
    "description": "The pedestrian crossing sign in Latvia has 5 stripes.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Latvia",
        "flag": "🇱🇻"
      }
    ],
    "memberIds": [
      "6e65f530-340c-4ce0-b5cc-321b55e14689"
    ]
  },
  {
    "id": "6ecc217a-8e82-4563-a5c6-5bd0282a699c",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/6ecc217a-8e82-4563-a5c6-5bd0282a699c.jpg",
    "description": "North Macedonia have some warning signs with yellow coloring.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "North Macedonia",
        "flag": "🇲🇰"
      }
    ],
    "memberIds": [
      "6ecc217a-8e82-4563-a5c6-5bd0282a699c"
    ]
  },
  {
    "id": "6f6937c7-47ee-43b0-97a0-78e7dd00cd1f",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/6f6937c7-47ee-43b0-97a0-78e7dd00cd1f.jpg",
    "description": "Romanian directional signs have white text on blue background. Major roads are indicated by these distinctive red shields.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Romania",
        "flag": "🇷🇴"
      }
    ],
    "memberIds": [
      "6f6937c7-47ee-43b0-97a0-78e7dd00cd1f"
    ]
  },
  {
    "id": "72ec9502-0b28-45c5-ad0c-6b4032b55eb0",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/72ec9502-0b28-45c5-ad0c-6b4032b55eb0.jpg",
    "description": "Bus stop signs in Latvia have 5 windows.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Latvia",
        "flag": "🇱🇻"
      }
    ],
    "memberIds": [
      "72ec9502-0b28-45c5-ad0c-6b4032b55eb0"
    ]
  },
  {
    "id": "748d9915-a06f-4c0d-8ee6-0ab6a7beb2d7",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/748d9915-a06f-4c0d-8ee6-0ab6a7beb2d7.jpg",
    "description": "Cambodia has lots of advertisements for beer brands. Angkor and Ganzberg are two common ones, both featuring red signs.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Cambodia",
        "flag": "🇰🇭"
      }
    ],
    "memberIds": [
      "748d9915-a06f-4c0d-8ee6-0ab6a7beb2d7"
    ]
  },
  {
    "id": "759270c3-197b-4332-a71b-190b106193c5",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/759270c3-197b-4332-a71b-190b106193c5.jpg",
    "description": "In Estonia, pedestrian crossing signs have 3 stripes. The person's head is attached and rather detailed, for instance with visible shoes.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Estonia",
        "flag": "🇪🇪"
      }
    ],
    "memberIds": [
      "759270c3-197b-4332-a71b-190b106193c5"
    ]
  },
  {
    "id": "76f29f61-de46-4a11-90cf-2ebbe045066c",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/76f29f61-de46-4a11-90cf-2ebbe045066c.jpg",
    "description": "Irish road signs will typically contain both English and Gaelic.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Ireland",
        "flag": "🇮🇪"
      }
    ],
    "memberIds": [
      "76f29f61-de46-4a11-90cf-2ebbe045066c"
    ]
  },
  {
    "id": "7b031ff0-0189-44ab-ba50-9c3e1a2a2274",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/7b031ff0-0189-44ab-ba50-9c3e1a2a2274.jpg",
    "description": "Cambodia's yellow warning signs often have a white outline.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Cambodia",
        "flag": "🇰🇭"
      }
    ],
    "memberIds": [
      "7b031ff0-0189-44ab-ba50-9c3e1a2a2274"
    ]
  },
  {
    "id": "7c0418f8-41f0-432c-ab6a-285aa066e8bf",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/7c0418f8-41f0-432c-ab6a-285aa066e8bf.jpg",
    "description": "Greek warning signs are yellow with a red border.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Greece",
        "flag": "🇬🇷"
      }
    ],
    "memberIds": [
      "7c0418f8-41f0-432c-ab6a-285aa066e8bf"
    ]
  },
  {
    "id": "7dd498f7-77d3-43a3-a385-6c985c7bef74",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/7dd498f7-77d3-43a3-a385-6c985c7bef74.jpg",
    "description": "Australian speed limit signs are displayed on a white rectangular sign.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Australia",
        "flag": "🇦🇺"
      }
    ],
    "memberIds": [
      "7dd498f7-77d3-43a3-a385-6c985c7bef74"
    ]
  },
  {
    "id": "81f7b63d-10a1-45fe-8ab4-4194281fd720",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/81f7b63d-10a1-45fe-8ab4-4194281fd720.jpg",
    "description": "Bulgarian settlement signs often feature names in both Latin and Cyrillic scripts, but sometimes they display only the Cyrillic name.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Bulgaria",
        "flag": "🇧🇬"
      }
    ],
    "memberIds": [
      "81f7b63d-10a1-45fe-8ab4-4194281fd720"
    ]
  },
  {
    "id": "822d1fdf-b884-4786-8130-e2e0c25734ac",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/822d1fdf-b884-4786-8130-e2e0c25734ac.jpg",
    "description": "In Croatia, direction signs are characterized by a yellow background and black outline, often featuring a pencil-shaped tip.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Croatia",
        "flag": "🇭🇷"
      }
    ],
    "memberIds": [
      "822d1fdf-b884-4786-8130-e2e0c25734ac"
    ]
  },
  {
    "id": "84347cd0-8839-4116-9025-22980136b314",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/84347cd0-8839-4116-9025-22980136b314.jpg",
    "description": "Directional signs in Taiwan are green with white lettering. The major National Freeways are numbered in a white shape that resembles a flower. Taiwanese signs either feature Mandarin and English or just Mandarin.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Taiwan",
        "flag": "🇹🇼"
      }
    ],
    "memberIds": [
      "84347cd0-8839-4116-9025-22980136b314"
    ]
  },
  {
    "id": "87fc34b9-18b9-4bc8-a879-ebc28c96d2fa",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/87fc34b9-18b9-4bc8-a879-ebc28c96d2fa.jpg",
    "description": "Directional signs in Ukraine are blue with white lettering They typically feature Cyrillic on top and its Latin equivalent below, or just Cyrillic.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Ukraine",
        "flag": "🇺🇦"
      }
    ],
    "memberIds": [
      "87fc34b9-18b9-4bc8-a879-ebc28c96d2fa"
    ]
  },
  {
    "id": "91bff987-5a4e-4e0d-839a-bdcdb5b521c8",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/91bff987-5a4e-4e0d-839a-bdcdb5b521c8.jpg",
    "description": "Many Slovenian signs have a white or yellow sticker on the back of them.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Slovenia",
        "flag": "🇸🇮"
      }
    ],
    "memberIds": [
      "91bff987-5a4e-4e0d-839a-bdcdb5b521c8"
    ]
  },
  {
    "id": "91fb108c-411f-465d-917d-b329f5137ce5",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/91fb108c-411f-465d-917d-b329f5137ce5.jpg",
    "description": "In Czechia, unique blue signs with white arrows indicate directions to the nearest towns.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Czech Republic",
        "flag": "🇨🇿"
      }
    ],
    "memberIds": [
      "91fb108c-411f-465d-917d-b329f5137ce5"
    ]
  },
  {
    "id": "930a1ccc-ef99-49ab-9a6a-85ff92f69ae1",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/930a1ccc-ef99-49ab-9a6a-85ff92f69ae1.jpg",
    "description": "In New Zealand, speed signs are typically circular.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "New Zealand",
        "flag": "🇳🇿"
      }
    ],
    "memberIds": [
      "930a1ccc-ef99-49ab-9a6a-85ff92f69ae1"
    ]
  },
  {
    "id": "961362c2-1d6e-4cfc-a9fb-5e64204ead4d",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/961362c2-1d6e-4cfc-a9fb-5e64204ead4d.jpg",
    "description": "In the Netherlands, it is common to see these blue arrow signs with white lettering. They point to the nearest town or city and make pinpointing much easier.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Netherlands",
        "flag": "🇳🇱"
      }
    ],
    "memberIds": [
      "961362c2-1d6e-4cfc-a9fb-5e64204ead4d"
    ]
  },
  {
    "id": "96a25eb7-698b-4319-bc4a-98c0a8bcd0a3",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/96a25eb7-698b-4319-bc4a-98c0a8bcd0a3.jpg",
    "description": "A scene from bustling Hong Kong. The major Hong Kong roads are denoted by a yellow shield enclosing a number.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Hong Kong",
        "flag": "🇭🇰"
      }
    ],
    "memberIds": [
      "96a25eb7-698b-4319-bc4a-98c0a8bcd0a3"
    ]
  },
  {
    "id": "9b68a119-a6cc-4128-aa1d-7cc1ed62dec1",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/9b68a119-a6cc-4128-aa1d-7cc1ed62dec1.jpg",
    "description": "Swedish directional signs are blue with white writing",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Sweden",
        "flag": "🇸🇪"
      }
    ],
    "memberIds": [
      "9b68a119-a6cc-4128-aa1d-7cc1ed62dec1"
    ]
  },
  {
    "id": "9cc0da84-0640-4f73-b5ab-2dc3cfeae376",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/9cc0da84-0640-4f73-b5ab-2dc3cfeae376.jpg",
    "description": "The Philippines uses these European-style warning signs with thin red borders.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Philippines",
        "flag": "🇵🇭"
      }
    ],
    "memberIds": [
      "9cc0da84-0640-4f73-b5ab-2dc3cfeae376"
    ]
  },
  {
    "id": "9d0f780d-57f5-49e4-8aab-28a0efd13c28",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/9d0f780d-57f5-49e4-8aab-28a0efd13c28.jpg",
    "description": "Warning signs in Latvia have a much thicker red border than those found in Estonia and Lithuania.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Latvia",
        "flag": "🇱🇻"
      }
    ],
    "memberIds": [
      "9d0f780d-57f5-49e4-8aab-28a0efd13c28"
    ]
  },
  {
    "id": "9eb02b1d-9c72-4e6e-a484-39a0d9a6a57c",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/9eb02b1d-9c72-4e6e-a484-39a0d9a6a57c.jpg",
    "description": "Some warning signs in Serbia have a yellow background color.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Serbia",
        "flag": "🇷🇸"
      }
    ],
    "memberIds": [
      "9eb02b1d-9c72-4e6e-a484-39a0d9a6a57c"
    ]
  },
  {
    "id": "a374544b-450c-4eed-a5fe-52c9088b4278",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/a374544b-450c-4eed-a5fe-52c9088b4278.jpg",
    "description": "Japan uses the yellow coloured, diamond-shaped warning signs that are common in North and South America as well as Australia and New Zealand.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Japan",
        "flag": "🇯🇵"
      }
    ],
    "memberIds": [
      "a374544b-450c-4eed-a5fe-52c9088b4278"
    ]
  },
  {
    "id": "ac728a91-a514-4388-867e-ea2b7094f74c",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/ac728a91-a514-4388-867e-ea2b7094f74c.jpg",
    "description": "Town name signs in Czechia have a thick black outline around them. This contrasts town name signs in Slovakia that have a thinner black outline around them.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Czech Republic",
        "flag": "🇨🇿"
      }
    ],
    "memberIds": [
      "ac728a91-a514-4388-867e-ea2b7094f74c"
    ]
  },
  {
    "id": "acccd1dd-70e1-4506-ae9f-b4d1d0518ceb",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/acccd1dd-70e1-4506-ae9f-b4d1d0518ceb.jpg",
    "description": "New Zealand has green direction signs with unique red highway number shields.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "New Zealand",
        "flag": "🇳🇿"
      }
    ],
    "memberIds": [
      "acccd1dd-70e1-4506-ae9f-b4d1d0518ceb"
    ]
  },
  {
    "id": "c658f70b-0559-4221-9abf-203039ab4f57",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/c658f70b-0559-4221-9abf-203039ab4f57.jpg",
    "description": "The red and white striped arrow pointing downwards indicates that you are in Japan, most likely on the northern island of Hokkaido or possibly on the main island of Honshu, near mountains.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Japan",
        "flag": "🇯🇵"
      }
    ],
    "memberIds": [
      "c658f70b-0559-4221-9abf-203039ab4f57"
    ]
  },
  {
    "id": "c7e66bc6-7ad5-4b85-9ed3-0465a7fa9819",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/c7e66bc6-7ad5-4b85-9ed3-0465a7fa9819.jpg",
    "description": "Serbian signs are often yellow with black lettering. They can feature Latin lettering, Cyrillic, or both.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Serbia",
        "flag": "🇷🇸"
      }
    ],
    "memberIds": [
      "c7e66bc6-7ad5-4b85-9ed3-0465a7fa9819"
    ]
  },
  {
    "id": "c86bcb3b-7aee-46b7-a6cd-6d0fc9c84a2e",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/c86bcb3b-7aee-46b7-a6cd-6d0fc9c84a2e.jpg",
    "description": "Guam uses these blue highway shields that helpfully say ‘Guam’.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Guam",
        "flag": "🇬🇺"
      }
    ],
    "memberIds": [
      "c86bcb3b-7aee-46b7-a6cd-6d0fc9c84a2e"
    ]
  },
  {
    "id": "cdfaec12-5d5c-4f01-aa47-3c81592ecd93",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/cdfaec12-5d5c-4f01-aa47-3c81592ecd93.jpg",
    "description": "Signs in Qatar are typically written in both Arabic and English. This includes street signs, stop signs and directional signs.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Qatar",
        "flag": "🇶🇦"
      }
    ],
    "memberIds": [
      "cdfaec12-5d5c-4f01-aa47-3c81592ecd93"
    ]
  },
  {
    "id": "d0c0f267-fd06-4344-a22c-30181b0bddbb",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/d0c0f267-fd06-4344-a22c-30181b0bddbb.jpg",
    "description": "Singaporean warning signs look like standard European signs however the shape of the actual white sign is square, not triangular. This is unique in the world.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Singapore",
        "flag": "🇸🇬"
      }
    ],
    "memberIds": [
      "d0c0f267-fd06-4344-a22c-30181b0bddbb"
    ]
  },
  {
    "id": "d573e84f-34f1-4a63-8175-175e7fb573dd",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/d573e84f-34f1-4a63-8175-175e7fb573dd.jpg",
    "description": "In Malaysia, road numbers are indicated by distinctive yellow, irregular hexagon shapes. The sign background can be green or blue.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Malaysia",
        "flag": "🇲🇾"
      }
    ],
    "memberIds": [
      "d573e84f-34f1-4a63-8175-175e7fb573dd"
    ]
  },
  {
    "id": "dbb13b9c-f6c3-4616-a3f5-729ed46082f4",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/dbb13b9c-f6c3-4616-a3f5-729ed46082f4.jpg",
    "description": "Danish direction signs are typically white with a metal border around them.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Denmark",
        "flag": "🇩🇰"
      }
    ],
    "memberIds": [
      "dbb13b9c-f6c3-4616-a3f5-729ed46082f4"
    ]
  },
  {
    "id": "dc01fc57-f402-4b00-91a1-743eb81d02cd",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/dc01fc57-f402-4b00-91a1-743eb81d02cd.jpg",
    "description": "Hong Kong’s signs often feature both English and Traditional Chinese.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Hong Kong",
        "flag": "🇭🇰"
      }
    ],
    "memberIds": [
      "dc01fc57-f402-4b00-91a1-743eb81d02cd"
    ]
  },
  {
    "id": "dd0576fe-7b85-49bf-9771-f86ab34973d6",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/dd0576fe-7b85-49bf-9771-f86ab34973d6.jpg",
    "description": "Some Romanian signs have a yellow edge such as this pedestrian sign.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Romania",
        "flag": "🇷🇴"
      }
    ],
    "memberIds": [
      "dd0576fe-7b85-49bf-9771-f86ab34973d6"
    ]
  },
  {
    "id": "dd380161-9777-40b2-a33e-63fac4b7fe58",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/dd380161-9777-40b2-a33e-63fac4b7fe58.jpg",
    "description": "Stop signs in Malaysia display the word 'BERHENTI'.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Malaysia",
        "flag": "🇲🇾"
      }
    ],
    "memberIds": [
      "dd380161-9777-40b2-a33e-63fac4b7fe58"
    ]
  },
  {
    "id": "dd6fce01-aa5a-4eb3-8c76-49f6b7f34ef2",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/dd6fce01-aa5a-4eb3-8c76-49f6b7f34ef2.jpg",
    "description": "Directional signs in Luxembourg are yellow with black, all-caps text. The sign is completely surrounded by a frame.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Luxembourg",
        "flag": "🇱🇺"
      }
    ],
    "memberIds": [
      "dd6fce01-aa5a-4eb3-8c76-49f6b7f34ef2"
    ]
  },
  {
    "id": "e16c5d9f-93b1-40d8-993e-3d2d078371a1",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/e16c5d9f-93b1-40d8-993e-3d2d078371a1.jpg",
    "description": "Albania's directional signs have white text on blue background with an arrow forming the side of the sign.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Albania",
        "flag": "🇦🇱"
      }
    ],
    "memberIds": [
      "e16c5d9f-93b1-40d8-993e-3d2d078371a1"
    ]
  },
  {
    "id": "e729946f-1fb6-4287-92ff-00edb7d598d6",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/e729946f-1fb6-4287-92ff-00edb7d598d6.jpg",
    "description": "In New Zealand many give-way intersections also have a white give-way triangle painted on the street.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "New Zealand",
        "flag": "🇳🇿"
      }
    ],
    "memberIds": [
      "e729946f-1fb6-4287-92ff-00edb7d598d6"
    ]
  },
  {
    "id": "e743b18e-bb81-4e87-aa51-b295f7240482",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/e743b18e-bb81-4e87-aa51-b295f7240482.jpg",
    "description": "Directional arrows that point to Italian towns are blue with a white end. These arrows look relatively similar to the Czechia town directional arrows however they are distinct.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Italy",
        "flag": "🇮🇹"
      }
    ],
    "memberIds": [
      "e743b18e-bb81-4e87-aa51-b295f7240482"
    ]
  },
  {
    "id": "e7478886-95da-44f7-a844-2beaf77da0c9",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/e7478886-95da-44f7-a844-2beaf77da0c9.jpg",
    "description": "'C' roads are designated in the Australian states of Tasmania and Victoria.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Australia",
        "flag": "🇦🇺"
      }
    ],
    "memberIds": [
      "e7478886-95da-44f7-a844-2beaf77da0c9"
    ]
  },
  {
    "id": "e7f3eb66-ba9b-420e-9e3e-92a5cc7b61e3",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/e7f3eb66-ba9b-420e-9e3e-92a5cc7b61e3.jpg",
    "description": "This checkerboard black and yellow sign is unique to Canada.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Canada",
        "flag": "🇨🇦"
      }
    ],
    "memberIds": [
      "e7f3eb66-ba9b-420e-9e3e-92a5cc7b61e3"
    ]
  },
  {
    "id": "e8613233-10ee-49ff-9b2f-5bdbb8b16be4",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/e8613233-10ee-49ff-9b2f-5bdbb8b16be4.jpg",
    "description": "South Korea and Vietnam are the only Asian countries to use warning signs featuring a triangle with a red border and yellow fill.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "South Korea",
        "flag": "🇰🇷"
      }
    ],
    "memberIds": [
      "e8613233-10ee-49ff-9b2f-5bdbb8b16be4"
    ]
  },
  {
    "id": "e8e05534-4881-434a-b656-be8a7b911d83",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/e8e05534-4881-434a-b656-be8a7b911d83.jpg",
    "description": "Jordan’s directional signs are blue with white lettering. They sometimes contain just Arabic but on other occasions feature both Arabic and English. Standard highways in Jordan are denoted by a green rectangle and a number in yellow lettering.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Jordan",
        "flag": "🇯🇴"
      }
    ],
    "memberIds": [
      "e8e05534-4881-434a-b656-be8a7b911d83"
    ]
  },
  {
    "id": "eab53f85-5291-48f6-825b-45a1d7193d6f",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/eab53f85-5291-48f6-825b-45a1d7193d6f.jpg",
    "description": "Directional signs in North Macedonia are yellow with black lettering, featuring the Cyrillic town name on top and its Latin translation beneath.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "North Macedonia",
        "flag": "🇲🇰"
      }
    ],
    "memberIds": [
      "eab53f85-5291-48f6-825b-45a1d7193d6f"
    ]
  },
  {
    "id": "eb324513-0cb1-4da9-9dd2-e6e4465e3a7f",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/eb324513-0cb1-4da9-9dd2-e6e4465e3a7f.jpg",
    "description": "Mexican stop signs use the word \"ALTO\".",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Mexico",
        "flag": "🇲🇽"
      }
    ],
    "memberIds": [
      "eb324513-0cb1-4da9-9dd2-e6e4465e3a7f"
    ]
  },
  {
    "id": "f177b232-91d7-4b60-910d-ae9755bc5c61",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/f177b232-91d7-4b60-910d-ae9755bc5c61.jpg",
    "description": "In Hungary, directional signs are mostly green with a white inner border and a green outer border. On M-numbered highways, these signs are blue with a white inner border and a blue outer border.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Hungary",
        "flag": "🇭🇺"
      }
    ],
    "memberIds": [
      "f177b232-91d7-4b60-910d-ae9755bc5c61"
    ]
  },
  {
    "id": "f3e161be-8a6a-473b-9f98-90d9b312aeb1",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/f3e161be-8a6a-473b-9f98-90d9b312aeb1.jpg",
    "description": "Ukraine uses white town entry signs.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Ukraine",
        "flag": "🇺🇦"
      }
    ],
    "memberIds": [
      "f3e161be-8a6a-473b-9f98-90d9b312aeb1"
    ]
  },
  {
    "id": "f9dec541-fa38-4298-93e3-c931729a42cc",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/f9dec541-fa38-4298-93e3-c931729a42cc.jpg",
    "description": "In Romania, the most common type of town entry sign features a yellow section displaying a speed limit and a city skyline, with a white sign below showing the town name. The upper part of the sign can also be white or completely absent.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Romania",
        "flag": "🇷🇴"
      }
    ],
    "memberIds": [
      "f9dec541-fa38-4298-93e3-c931729a42cc"
    ]
  },
  {
    "id": "fbef4fd7-e10e-4347-aa45-e9e020dfc361",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/fbef4fd7-e10e-4347-aa45-e9e020dfc361.jpg",
    "description": "Russian Federal Highways have either an M, A or P/R prefixing the road number. M surrounds Moscow. Look for signs like this in Russia. This one says road M-7 in smallish writing.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Russia",
        "flag": "🇷🇺"
      }
    ],
    "memberIds": [
      "fbef4fd7-e10e-4347-aa45-e9e020dfc361"
    ]
  },
  {
    "id": "fd7d3af2-93bc-437c-b573-c5f0e7868287",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/fd7d3af2-93bc-437c-b573-c5f0e7868287.jpg",
    "description": "This Israeli directional signs features Hebrew, Arabic and Latin lettering. Israeli roads are broken into four main categories- each logo denoted by a colour. Blue = national roads, red = inner city roads, green = regional roads, and black = local roads. In this image, the green denotes regional roa",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Israel",
        "flag": "🇮🇱"
      }
    ],
    "memberIds": [
      "fd7d3af2-93bc-437c-b573-c5f0e7868287"
    ]
  },
  {
    "id": "fef66f09-e9cc-4701-8566-0ad73e87d7a0",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/fef66f09-e9cc-4701-8566-0ad73e87d7a0.jpg",
    "description": "Roundabouts are common at Tunisian intersections. They often have directional signs around them, providing useful information.",
    "category": "Street Sign",
    "countries": [
      {
        "name": "Tunisia",
        "flag": "🇹🇳"
      }
    ],
    "memberIds": [
      "fef66f09-e9cc-4701-8566-0ad73e87d7a0"
    ]
  },
  {
    "id": "0ea7eb3f-50d2-4bb2-bcc5-afd07c201ecd",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/0ea7eb3f-50d2-4bb2-bcc5-afd07c201ecd.jpg",
    "description": "Houses in Bermuda are rather unique looking. They are typically painted a semi-faded shade of a bright colour. In addition, the roofs are almost always completely white. The roofs look like they are newly painted and they are so white, they blend in with the sky. The houses’ window frames are also p",
    "category": "Buildings",
    "countries": [
      {
        "name": "Bermuda",
        "flag": "🇧🇲"
      }
    ],
    "memberIds": [
      "0ea7eb3f-50d2-4bb2-bcc5-afd07c201ecd"
    ]
  },
  {
    "id": "1c1e6fd3-f125-46c6-89c8-9dafe04fc612",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/1c1e6fd3-f125-46c6-89c8-9dafe04fc612.jpg",
    "description": "Greenland tends to have a range of colourfully painted houses.",
    "category": "Buildings",
    "countries": [
      {
        "name": "Greenland",
        "flag": "🇬🇱"
      }
    ],
    "memberIds": [
      "1c1e6fd3-f125-46c6-89c8-9dafe04fc612"
    ]
  },
  {
    "id": "380beb73-e4a3-4686-9591-403c2d029c0f",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/380beb73-e4a3-4686-9591-403c2d029c0f.jpg",
    "description": "Switzerland are known for their high number of window shutters. This house is so Swiss they have six pairs of them! Wooden houses are one of the more common types of Swiss houses.",
    "category": "Buildings",
    "countries": [
      {
        "name": "Switzerland",
        "flag": "🇨🇭"
      }
    ],
    "memberIds": [
      "380beb73-e4a3-4686-9591-403c2d029c0f"
    ]
  },
  {
    "id": "3d42c7c9-c7bf-48fb-9f33-3208ce5a7e2d",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/3d42c7c9-c7bf-48fb-9f33-3208ce5a7e2d.jpg",
    "description": "Most Pakistani coverage is in and around religious monuments/temples. Pakistan is a majority Muslim country.",
    "category": "Buildings",
    "countries": [
      {
        "name": "Pakistan",
        "flag": "🇵🇰"
      }
    ],
    "memberIds": [
      "3d42c7c9-c7bf-48fb-9f33-3208ce5a7e2d"
    ]
  },
  {
    "id": "4013cb8e-95ed-41de-8bd9-6589410bfd68",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/4013cb8e-95ed-41de-8bd9-6589410bfd68.jpg",
    "description": "Buildings in Andorra are typically multi-storey, constructed with compressed gray stones, giving them a distinctive, affluent look. This stone construction style is a key identifier for the region.",
    "category": "Buildings",
    "countries": [
      {
        "name": "Andorra",
        "flag": "🇦🇩"
      }
    ],
    "memberIds": [
      "4013cb8e-95ed-41de-8bd9-6589410bfd68"
    ]
  },
  {
    "id": "40eeba0a-83b2-4bac-b1ef-b122545452ea",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/40eeba0a-83b2-4bac-b1ef-b122545452ea.jpg",
    "description": "Bus stop shelters like this are found throughout Chile.",
    "category": "Buildings",
    "countries": [
      {
        "name": "Chile",
        "flag": "🇨🇱"
      }
    ],
    "memberIds": [
      "40eeba0a-83b2-4bac-b1ef-b122545452ea"
    ]
  },
  {
    "id": "58973944-1c53-4cb5-abef-3e03e78e6c48",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/58973944-1c53-4cb5-abef-3e03e78e6c48.jpg",
    "description": "In Cambodia, wooden houses on stilts are common, often with multiple roof sections and featuring red-brown, light-blue, or orange wall colors.",
    "category": "Buildings",
    "countries": [
      {
        "name": "Cambodia",
        "flag": "🇰🇭"
      }
    ],
    "memberIds": [
      "58973944-1c53-4cb5-abef-3e03e78e6c48"
    ]
  },
  {
    "id": "7c31b185-7b87-4d47-b4d1-5cc1938ffeb3",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/7c31b185-7b87-4d47-b4d1-5cc1938ffeb3.jpg",
    "description": "Due to the majority of the UAE coverage being centred around greater Dubai, there is often the possibility of seeing the world’s tallest skyscrapers in the background.",
    "category": "Buildings",
    "countries": [
      {
        "name": "United Arab Emirates (UAE)",
        "flag": "🇦🇪"
      }
    ],
    "memberIds": [
      "7c31b185-7b87-4d47-b4d1-5cc1938ffeb3"
    ]
  },
  {
    "id": "87554090-be82-49fb-9210-9dd6174ef1fc",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/87554090-be82-49fb-9210-9dd6174ef1fc.jpg",
    "description": "In Malaysia, many houses feature vertical columns as part of their structure, a fairly unique characteristic not commonly found in other countries.",
    "category": "Buildings",
    "countries": [
      {
        "name": "Malaysia",
        "flag": "🇲🇾"
      }
    ],
    "memberIds": [
      "87554090-be82-49fb-9210-9dd6174ef1fc"
    ]
  },
  {
    "id": "a269fcbf-0b3e-4b92-a035-94e8aa0548d4",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/a269fcbf-0b3e-4b92-a035-94e8aa0548d4.jpg",
    "description": "Many properties in Rwanda have high walls around them.",
    "category": "Buildings",
    "countries": [
      {
        "name": "Rwanda",
        "flag": "🇷🇼"
      }
    ],
    "memberIds": [
      "a269fcbf-0b3e-4b92-a035-94e8aa0548d4"
    ]
  },
  {
    "id": "a9c38f55-fcc2-40ec-a44c-02e71b8b107f",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/a9c38f55-fcc2-40ec-a44c-02e71b8b107f.jpg",
    "description": "In Lesotho, you will often see these traditional round huts with thatched roofs.",
    "category": "Buildings",
    "countries": [
      {
        "name": "Lesotho",
        "flag": "🇱🇸"
      }
    ],
    "memberIds": [
      "a9c38f55-fcc2-40ec-a44c-02e71b8b107f"
    ]
  },
  {
    "id": "c6544b9b-92f1-489b-9111-d043cb3f357d",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/c6544b9b-92f1-489b-9111-d043cb3f357d.jpg",
    "description": "Large, black water tanks are frequently seen atop houses in Mexico.",
    "category": "Buildings",
    "countries": [
      {
        "name": "Mexico",
        "flag": "🇲🇽"
      }
    ],
    "memberIds": [
      "c6544b9b-92f1-489b-9111-d043cb3f357d"
    ]
  },
  {
    "id": "cf9fcdc7-862f-4da0-b1cf-ffc5425166b4",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/cf9fcdc7-862f-4da0-b1cf-ffc5425166b4.jpg",
    "description": "In Mexico, circular-shaped electricity meters are commonly visible on the outer walls of most houses.",
    "category": "Buildings",
    "countries": [
      {
        "name": "Mexico",
        "flag": "🇲🇽"
      }
    ],
    "memberIds": [
      "cf9fcdc7-862f-4da0-b1cf-ffc5425166b4"
    ]
  },
  {
    "id": "df8e7022-e475-44a8-b319-ce6154cea116",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/df8e7022-e475-44a8-b319-ce6154cea116.jpg",
    "description": "Bhutanese houses and apartments can be quite elaborate looking. They often feature flat roofs that extend beyond the walls, white walls, arch windows and detailed wooden elements.",
    "category": "Buildings",
    "countries": [
      {
        "name": "Bhutan",
        "flag": "🇧🇹"
      }
    ],
    "memberIds": [
      "df8e7022-e475-44a8-b319-ce6154cea116"
    ]
  },
  {
    "id": "16ff096c-fd2f-45f4-844f-501edb0ca66f",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/16ff096c-fd2f-45f4-844f-501edb0ca66f.jpg",
    "description": "Turkey has these fairly unique red and white road arrows indicating corners.",
    "category": "Chevrons",
    "countries": [
      {
        "name": "Turkey",
        "flag": "🇹🇷"
      }
    ],
    "memberIds": [
      "16ff096c-fd2f-45f4-844f-501edb0ca66f"
    ]
  },
  {
    "id": "20794f2b-43c3-4474-be35-40f6a5ec0f79",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/20794f2b-43c3-4474-be35-40f6a5ec0f79.jpg",
    "description": "Brazil uses yellow-on-black chevrons.",
    "category": "Chevrons",
    "countries": [
      {
        "name": "Brazil",
        "flag": "🇧🇷"
      }
    ],
    "memberIds": [
      "20794f2b-43c3-4474-be35-40f6a5ec0f79"
    ]
  },
  {
    "id": "28d54830-2a4c-4b36-82c7-69eb08083afb",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/28d54830-2a4c-4b36-82c7-69eb08083afb.jpg",
    "description": "Chevrons in New Zealand are black-on-white colored with a black outline.",
    "category": "Chevrons",
    "countries": [
      {
        "name": "New Zealand",
        "flag": "🇳🇿"
      }
    ],
    "memberIds": [
      "28d54830-2a4c-4b36-82c7-69eb08083afb"
    ]
  },
  {
    "id": "5a7d0c95-9db4-4619-9015-456201d70a39",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/5a7d0c95-9db4-4619-9015-456201d70a39.jpg",
    "description": "Swedish chevrons use yellow and blue colors, making them distinctive in the Nordics.",
    "category": "Chevrons",
    "countries": [
      {
        "name": "Sweden",
        "flag": "🇸🇪"
      }
    ],
    "memberIds": [
      "5a7d0c95-9db4-4619-9015-456201d70a39"
    ]
  },
  {
    "id": "6146c88b-5cfd-49a7-adf1-1921ac5aa4e3",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/6146c88b-5cfd-49a7-adf1-1921ac5aa4e3.jpg",
    "description": "Argentina mostly uses red-on-white chevrons. This is unique in South America.",
    "category": "Chevrons",
    "countries": [
      {
        "name": "Argentina",
        "flag": "🇦🇷"
      }
    ],
    "memberIds": [
      "6146c88b-5cfd-49a7-adf1-1921ac5aa4e3"
    ]
  },
  {
    "id": "8f37600e-d16d-4706-bdb7-7702c45c1a4b",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/8f37600e-d16d-4706-bdb7-7702c45c1a4b.jpg",
    "description": "In Estonia, chevrons have red background with white arrows.",
    "category": "Chevrons",
    "countries": [
      {
        "name": "Estonia",
        "flag": "🇪🇪"
      }
    ],
    "memberIds": [
      "8f37600e-d16d-4706-bdb7-7702c45c1a4b"
    ]
  },
  {
    "id": "f6e387fa-9e94-4d0b-a3be-8b0e2526045d",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/f6e387fa-9e94-4d0b-a3be-8b0e2526045d.jpg",
    "description": "Australia uses black-on-yellow chevrons without a border around them. White-on-black chevrons also exist.",
    "category": "Chevrons",
    "countries": [
      {
        "name": "Australia",
        "flag": "🇦🇺"
      }
    ],
    "memberIds": [
      "f6e387fa-9e94-4d0b-a3be-8b0e2526045d"
    ]
  },
  {
    "id": "070bfa47-e20f-483b-88f6-1a1ef7f14d8f",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/070bfa47-e20f-483b-88f6-1a1ef7f14d8f.jpg",
    "description": "This is a kilometer milestone marker in Chile.",
    "category": "Milestones",
    "countries": [
      {
        "name": "Chile",
        "flag": "🇨🇱"
      }
    ],
    "memberIds": [
      "070bfa47-e20f-483b-88f6-1a1ef7f14d8f"
    ]
  },
  {
    "id": "37f67998-b23f-4ad7-9f25-94cd1e98a246",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/37f67998-b23f-4ad7-9f25-94cd1e98a246.jpg",
    "description": "Argentinian roads have these small black and white milestone signs on small posts. They always show the kilometre of the road, and sometimes show \"RN\" (Argentinian National Roads) or \"RP: (Provincial Road).",
    "category": "Milestones",
    "countries": [
      {
        "name": "Argentina",
        "flag": "🇦🇷"
      }
    ],
    "memberIds": [
      "37f67998-b23f-4ad7-9f25-94cd1e98a246"
    ]
  },
  {
    "id": "4772baef-0771-41e7-92b8-9227e56f7324",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/4772baef-0771-41e7-92b8-9227e56f7324.jpg",
    "description": "Slovenian kilometre markers have a distinct design, featuring the road number in a yellow rectangle at the top left.",
    "category": "Milestones",
    "countries": [
      {
        "name": "Slovenia",
        "flag": "🇸🇮"
      }
    ],
    "memberIds": [
      "4772baef-0771-41e7-92b8-9227e56f7324"
    ]
  },
  {
    "id": "538376aa-07de-414e-9a8e-c8b5ddcf2681",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/538376aa-07de-414e-9a8e-c8b5ddcf2681.jpg",
    "description": "In Colombia, two types of kilometer markers are used: a tall green version with \"Pr\" at the top and a traditional stone marker with black lettering, both unique to the country.",
    "category": "Milestones",
    "countries": [
      {
        "name": "Colombia",
        "flag": "🇨🇴"
      }
    ],
    "memberIds": [
      "538376aa-07de-414e-9a8e-c8b5ddcf2681"
    ]
  },
  {
    "id": "53c8b14c-aa9b-433f-af7b-52dbf7b5a920",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/53c8b14c-aa9b-433f-af7b-52dbf7b5a920.jpg",
    "description": "Thai milestones are white with script on 3 sides. The side facing the street shows a bird with the road number on it (1303 in this example).",
    "category": "Milestones",
    "countries": [
      {
        "name": "Thailand",
        "flag": "🇹🇭"
      }
    ],
    "memberIds": [
      "53c8b14c-aa9b-433f-af7b-52dbf7b5a920"
    ]
  },
  {
    "id": "629bb0a6-d030-4b6a-89dd-e209176b194f",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/629bb0a6-d030-4b6a-89dd-e209176b194f.jpg",
    "description": "Latvian kilometer markers are parallel to the road.",
    "category": "Milestones",
    "countries": [
      {
        "name": "Latvia",
        "flag": "🇱🇻"
      }
    ],
    "memberIds": [
      "629bb0a6-d030-4b6a-89dd-e209176b194f"
    ]
  },
  {
    "id": "b9d7cb2d-8c89-4e4f-a8ec-c15a655f7181",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/b9d7cb2d-8c89-4e4f-a8ec-c15a655f7181.jpg",
    "description": "Kilometer markers in Estonia are perpendicular to the road.",
    "category": "Milestones",
    "countries": [
      {
        "name": "Estonia",
        "flag": "🇪🇪"
      }
    ],
    "memberIds": [
      "b9d7cb2d-8c89-4e4f-a8ec-c15a655f7181"
    ]
  },
  {
    "id": "8520d237-abc5-4484-98c9-cff2d7ec4cd0",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/8520d237-abc5-4484-98c9-cff2d7ec4cd0.jpg",
    "description": "In Russia, small blue road markers indicate the distance a road has extended in kilometers.",
    "category": "Milestones",
    "countries": [
      {
        "name": "Russia",
        "flag": "🇷🇺"
      }
    ],
    "memberIds": [
      "8520d237-abc5-4484-98c9-cff2d7ec4cd0"
    ]
  },
  {
    "id": "873dcc9f-32a3-46ce-9244-e1e52dee1054",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/873dcc9f-32a3-46ce-9244-e1e52dee1054.jpg",
    "description": "Spanish road markers are bright green, red, or yellow and show the road number on top of the sign.",
    "category": "Milestones",
    "countries": [
      {
        "name": "Spain",
        "flag": "🇪🇸"
      }
    ],
    "memberIds": [
      "873dcc9f-32a3-46ce-9244-e1e52dee1054"
    ]
  },
  {
    "id": "884338ff-5c3a-498e-8364-bf6aa76931e6",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/884338ff-5c3a-498e-8364-bf6aa76931e6.jpg",
    "description": "The green-painted stone kilometre marker is a unique feature found in Uruguay.",
    "category": "Milestones",
    "countries": [
      {
        "name": "Uruguay",
        "flag": "🇺🇾"
      }
    ],
    "memberIds": [
      "884338ff-5c3a-498e-8364-bf6aa76931e6"
    ]
  },
  {
    "id": "9e6f361a-59f3-47d9-a084-b70178fed604",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/9e6f361a-59f3-47d9-a084-b70178fed604.jpg",
    "description": "These green kilometre markers are commonly found along most roads in Hungary.",
    "category": "Milestones",
    "countries": [
      {
        "name": "Hungary",
        "flag": "🇭🇺"
      }
    ],
    "memberIds": [
      "9e6f361a-59f3-47d9-a084-b70178fed604"
    ]
  },
  {
    "id": "b3efbde0-0425-4cff-9702-3d32b411012f",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/b3efbde0-0425-4cff-9702-3d32b411012f.jpg",
    "description": "Cambodian roadside markers are white with a red top section and show the distance to the nearest town.",
    "category": "Milestones",
    "countries": [
      {
        "name": "Cambodia",
        "flag": "🇰🇭"
      }
    ],
    "memberIds": [
      "b3efbde0-0425-4cff-9702-3d32b411012f"
    ]
  },
  {
    "id": "c2f484c3-69c2-4f8d-aa02-66f3d00d3a0a",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/c2f484c3-69c2-4f8d-aa02-66f3d00d3a0a.jpg",
    "description": "Turkish kilometre markers are pictured above. The number (sometimes a letter) in the top left corner indicates what road you are on. If you see the letter ‘o’ followed by a number you are on that road, e.g. the o-5 road in this example. If you see just a number in the top left corner, you are on a D",
    "category": "Milestones",
    "countries": [
      {
        "name": "Turkey",
        "flag": "🇹🇷"
      }
    ],
    "memberIds": [
      "c2f484c3-69c2-4f8d-aa02-66f3d00d3a0a"
    ]
  },
  {
    "id": "e0db2348-a19c-4f8d-8d07-345c81c6c4d0",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/e0db2348-a19c-4f8d-8d07-345c81c6c4d0.jpg",
    "description": "Brazilian highways are labeled \"BR-XXX\". Regional highways are labeled \"YY-XXX\" with YY being the state abbreviation.",
    "category": "Milestones",
    "countries": [
      {
        "name": "Brazil",
        "flag": "🇧🇷"
      }
    ],
    "memberIds": [
      "e0db2348-a19c-4f8d-8d07-345c81c6c4d0"
    ]
  },
  {
    "id": "e1c63d2c-76b2-40c6-b90d-69ef53b20592",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/e1c63d2c-76b2-40c6-b90d-69ef53b20592.jpg",
    "description": "Roadside markers in Romania display road numbers and distances to the nearest towns, serving as useful identifiers for the country. These markers can also appear in blue, red, or white.",
    "category": "Milestones",
    "countries": [
      {
        "name": "Romania",
        "flag": "🇷🇴"
      }
    ],
    "memberIds": [
      "e1c63d2c-76b2-40c6-b90d-69ef53b20592"
    ]
  },
  {
    "id": "f37456cb-8c89-41cc-af50-c2e64180ed35",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/f37456cb-8c89-41cc-af50-c2e64180ed35.jpg",
    "description": "These signs, which are found right across Guatemala, indicate how far away Guatemala City is. If you see a high number (typically over 300km), you will be in the north of the country as this extends further from Guatemala City. If you see a lower number (less than 200km) and note a flatter landscape",
    "category": "Milestones",
    "countries": [
      {
        "name": "Guatemala",
        "flag": "🇬🇹"
      }
    ],
    "memberIds": [
      "f37456cb-8c89-41cc-af50-c2e64180ed35"
    ]
  },
  {
    "id": "ff9ad056-de92-42da-99ac-c708756f49b5",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/ff9ad056-de92-42da-99ac-c708756f49b5.jpg",
    "description": "Kilometer markers in Lithuania have two sides, arranged at a 45° angle towards the road, forming a V-shape.",
    "category": "Milestones",
    "countries": [
      {
        "name": "Lithuania",
        "flag": "🇱🇹"
      }
    ],
    "memberIds": [
      "ff9ad056-de92-42da-99ac-c708756f49b5"
    ]
  },
  {
    "id": "0cffd29e-8e9b-4461-a74c-ec4e9487f65d",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/0cffd29e-8e9b-4461-a74c-ec4e9487f65d.jpg",
    "description": "Sidewalks in Colombia often use reddish tiles.",
    "category": "Other",
    "countries": [
      {
        "name": "Colombia",
        "flag": "🇨🇴"
      }
    ],
    "memberIds": [
      "0cffd29e-8e9b-4461-a74c-ec4e9487f65d"
    ]
  },
  {
    "id": "129f355c-b296-446d-bbb2-2dc701d742e1",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/129f355c-b296-446d-bbb2-2dc701d742e1.jpg",
    "description": "One of the most distinctive features of the island of Jeju, which belongs to South Korea and lies off its south coast, is the rock walls.",
    "category": "Other",
    "countries": [
      {
        "name": "South Korea",
        "flag": "🇰🇷"
      }
    ],
    "memberIds": [
      "129f355c-b296-446d-bbb2-2dc701d742e1"
    ]
  },
  {
    "id": "13cba0f5-a1e6-4ba0-a57f-83d1ad5de84d",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/13cba0f5-a1e6-4ba0-a57f-83d1ad5de84d.jpg",
    "description": "Serbia uses the internet suffix '.rs', representing 'Republic of Serbia', one of the more unique and non-intuitive internet suffixes globally.",
    "category": "Other",
    "countries": [
      {
        "name": "Serbia",
        "flag": "🇷🇸"
      }
    ],
    "memberIds": [
      "13cba0f5-a1e6-4ba0-a57f-83d1ad5de84d"
    ]
  },
  {
    "id": "1dd3d24e-bd8c-40d5-a1fa-24dbadd7b590",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/1dd3d24e-bd8c-40d5-a1fa-24dbadd7b590.jpg",
    "description": "Botswana’s main roads are typically of high quality and the landscape across the country is dry and flat.",
    "category": "Other",
    "countries": [
      {
        "name": "Botswana",
        "flag": "🇧🇼"
      }
    ],
    "memberIds": [
      "1dd3d24e-bd8c-40d5-a1fa-24dbadd7b590"
    ]
  },
  {
    "id": "1fb022da-c5b4-4df0-bd57-cba0180820e0",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/1fb022da-c5b4-4df0-bd57-cba0180820e0.jpg",
    "description": "The major gas station in Argentina is YPF.",
    "category": "Other",
    "countries": [
      {
        "name": "Argentina",
        "flag": "🇦🇷"
      }
    ],
    "memberIds": [
      "1fb022da-c5b4-4df0-bd57-cba0180820e0"
    ]
  },
  {
    "id": "26b00283-cefc-4d39-b175-f6d4cbded465",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/26b00283-cefc-4d39-b175-f6d4cbded465.jpg",
    "description": "The major gas station in Brazil is BR Petrobras.",
    "category": "Other",
    "countries": [
      {
        "name": "Brazil",
        "flag": "🇧🇷"
      }
    ],
    "memberIds": [
      "26b00283-cefc-4d39-b175-f6d4cbded465"
    ]
  },
  {
    "id": "2a70f63f-7821-4882-a75c-c614dac4f4ca",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/2a70f63f-7821-4882-a75c-c614dac4f4ca.jpg",
    "description": "Midway Atoll is instantly recognizable thanks to the thousands of albatrosses that swarm the entire area.",
    "category": "Other",
    "countries": [
      {
        "name": "U.S. Minor Outlying Islands",
        "flag": "🇺🇲"
      }
    ],
    "memberIds": [
      "2a70f63f-7821-4882-a75c-c614dac4f4ca"
    ]
  },
  {
    "id": "32aa1504-0698-4ada-ae1a-6d01cac1ecfd",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/32aa1504-0698-4ada-ae1a-6d01cac1ecfd.jpg",
    "description": "In Colombia, especially in rural areas, these rudimentary wooden fences are common. They are made of irregularly shaped wooden branches spaced out and connected by wire.",
    "category": "Other",
    "countries": [
      {
        "name": "Colombia",
        "flag": "🇨🇴"
      }
    ],
    "memberIds": [
      "32aa1504-0698-4ada-ae1a-6d01cac1ecfd"
    ]
  },
  {
    "id": "36881a31-162b-433b-85bf-c4ee2e679fa3",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/36881a31-162b-433b-85bf-c4ee2e679fa3.jpg",
    "description": "These red and white ‘Clasificados Online’ signs are everywhere in Puerto Rico.",
    "category": "Other",
    "countries": [
      {
        "name": "Puerto Rico",
        "flag": "🇵🇷"
      }
    ],
    "memberIds": [
      "36881a31-162b-433b-85bf-c4ee2e679fa3"
    ]
  },
  {
    "id": "38127f6d-a5ec-4dbe-ab36-9f9d21a0c5f7",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/38127f6d-a5ec-4dbe-ab36-9f9d21a0c5f7.jpg",
    "description": "Many streetlights in Thailand are very thin and long.",
    "category": "Other",
    "countries": [
      {
        "name": "Thailand",
        "flag": "🇹🇭"
      }
    ],
    "memberIds": [
      "38127f6d-a5ec-4dbe-ab36-9f9d21a0c5f7"
    ]
  },
  {
    "id": "9403785e-341b-4f5f-9539-843245396d12",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/9403785e-341b-4f5f-9539-843245396d12.jpg",
    "description": "Cities in Uruguay tend to have trees between the footpath and the road. copy",
    "category": "Other",
    "countries": [
      {
        "name": "Argentina",
        "flag": "🇦🇷"
      },
      {
        "name": "Uruguay",
        "flag": "🇺🇾"
      }
    ],
    "memberIds": [
      "3bdeba56-a80b-42d3-9048-3c510f757c39",
      "9403785e-341b-4f5f-9539-843245396d12"
    ]
  },
  {
    "id": "4e9c0d9b-0a3c-4541-b7ce-743c7c69c0b7",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/4e9c0d9b-0a3c-4541-b7ce-743c7c69c0b7.jpg",
    "description": "TV satellite dishes are commonly seen in Indonesia.",
    "category": "Other",
    "countries": [
      {
        "name": "Indonesia",
        "flag": "🇮🇩"
      }
    ],
    "memberIds": [
      "4e9c0d9b-0a3c-4541-b7ce-743c7c69c0b7"
    ]
  },
  {
    "id": "4fae8919-60d2-474f-950b-02f32ccb9a6e",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/4fae8919-60d2-474f-950b-02f32ccb9a6e.jpg",
    "description": "Christmas Island is known for its red crabs. You can find a trekker walking among hundreds of these crabs near Ethel Beach in the north-east of the island.",
    "category": "Other",
    "countries": [
      {
        "name": "Christmas Island",
        "flag": "🇨🇽"
      }
    ],
    "memberIds": [
      "4fae8919-60d2-474f-950b-02f32ccb9a6e"
    ]
  },
  {
    "id": "50939ac9-bccb-46aa-9086-6e71d0b3d603",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/50939ac9-bccb-46aa-9086-6e71d0b3d603.jpg",
    "description": "In Uganda you may see this man holding a gun whilst following the Street View car.",
    "category": "Other",
    "countries": [
      {
        "name": "Uganda",
        "flag": "🇺🇬"
      }
    ],
    "memberIds": [
      "50939ac9-bccb-46aa-9086-6e71d0b3d603"
    ]
  },
  {
    "id": "605e5e95-49ac-4150-8c72-215188f79154",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/605e5e95-49ac-4150-8c72-215188f79154.jpg",
    "description": "In Indonesia, many company signs begin with 'PT', an abbreviation unique to the country.",
    "category": "Other",
    "countries": [
      {
        "name": "Indonesia",
        "flag": "🇮🇩"
      }
    ],
    "memberIds": [
      "605e5e95-49ac-4150-8c72-215188f79154"
    ]
  },
  {
    "id": "6360f4ed-4199-4989-941e-cc2147b99b93",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/6360f4ed-4199-4989-941e-cc2147b99b93.jpg",
    "description": "In Croatia, narrow and distinctive blue fire hydrants are a common sight. Newer fire hydrants seen in Generation 4 have a smaller top but are still recognizable due to the blue paint.",
    "category": "Other",
    "countries": [
      {
        "name": "Croatia",
        "flag": "🇭🇷"
      }
    ],
    "memberIds": [
      "6360f4ed-4199-4989-941e-cc2147b99b93"
    ]
  },
  {
    "id": "6d073c3c-1908-469c-8bb1-c34ab1960079",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/6d073c3c-1908-469c-8bb1-c34ab1960079.jpg",
    "description": "In Lesotho, you can find many people wearing blankets - the traditional \"Basotho blanket\".",
    "category": "Other",
    "countries": [
      {
        "name": "Lesotho",
        "flag": "🇱🇸"
      }
    ],
    "memberIds": [
      "6d073c3c-1908-469c-8bb1-c34ab1960079"
    ]
  },
  {
    "id": "73cf9924-aa95-4920-b745-4205d9119939",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/73cf9924-aa95-4920-b745-4205d9119939.jpg",
    "description": "In Ukraine, many streetside objects, including fences, are often painted in the colors of the Ukrainian flag: blue and yellow.",
    "category": "Other",
    "countries": [
      {
        "name": "Ukraine",
        "flag": "🇺🇦"
      }
    ],
    "memberIds": [
      "73cf9924-aa95-4920-b745-4205d9119939"
    ]
  },
  {
    "id": "827ca546-799c-45fb-ad30-3280f57abf82",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/827ca546-799c-45fb-ad30-3280f57abf82.jpg",
    "description": "A large number of Taiwanese utility poles feature a blue rectangle above the stripes. The bottom half of the blue rectangle should contain two rows of letter and number combinations. We are only concerned with the first letter in the first row- in the above image, this is a ‘K’. This letter alone ca",
    "category": "Other",
    "countries": [
      {
        "name": "Taiwan",
        "flag": "🇹🇼"
      }
    ],
    "memberIds": [
      "827ca546-799c-45fb-ad30-3280f57abf82"
    ]
  },
  {
    "id": "8a6ff5a4-9abf-4b2c-b489-bd79a2627475",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/8a6ff5a4-9abf-4b2c-b489-bd79a2627475.jpg",
    "description": "Transparent satellite dishes are fairly common in Brazil and are generally a unique feature within Latin America.",
    "category": "Other",
    "countries": [
      {
        "name": "Brazil",
        "flag": "🇧🇷"
      }
    ],
    "memberIds": [
      "8a6ff5a4-9abf-4b2c-b489-bd79a2627475"
    ]
  },
  {
    "id": "96bc2144-3b77-4f8f-b1b2-b5975770a93a",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/96bc2144-3b77-4f8f-b1b2-b5975770a93a.jpg",
    "description": "Turkey typically has wide roads with undulating land throughout most of the country, including urban areas.",
    "category": "Other",
    "countries": [
      {
        "name": "Turkey",
        "flag": "🇹🇷"
      }
    ],
    "memberIds": [
      "96bc2144-3b77-4f8f-b1b2-b5975770a93a"
    ]
  },
  {
    "id": "a5971407-d6a5-47b2-b2be-73eb3b920c3e",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/a5971407-d6a5-47b2-b2be-73eb3b920c3e.jpg",
    "description": "In the Galapagos Islands, there is limited trekker coverage, where occasionally, Galapagos tortoises can be seen.",
    "category": "Other",
    "countries": [
      {
        "name": "Ecuador",
        "flag": "🇪🇨"
      }
    ],
    "memberIds": [
      "a5971407-d6a5-47b2-b2be-73eb3b920c3e"
    ]
  },
  {
    "id": "a8f08d5d-22db-458d-a618-adf9cc60f1ef",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/a8f08d5d-22db-458d-a618-adf9cc60f1ef.jpg",
    "description": "You can often find miniature churches along Greek roads.",
    "category": "Other",
    "countries": [
      {
        "name": "Greece",
        "flag": "🇬🇷"
      }
    ],
    "memberIds": [
      "a8f08d5d-22db-458d-a618-adf9cc60f1ef"
    ]
  },
  {
    "id": "b4c3e9f8-bdf0-43f9-8263-e891887211f7",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/b4c3e9f8-bdf0-43f9-8263-e891887211f7.jpg",
    "description": "Hungary has unique red fire hydrants, which are prevalent throughout the country.",
    "category": "Other",
    "countries": [
      {
        "name": "Hungary",
        "flag": "🇭🇺"
      }
    ],
    "memberIds": [
      "b4c3e9f8-bdf0-43f9-8263-e891887211f7"
    ]
  },
  {
    "id": "b670afaf-a4dc-4779-811a-7ca83bf5b972",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/b670afaf-a4dc-4779-811a-7ca83bf5b972.jpg",
    "description": "Many roads in the Philippines are built with rectangular concrete blocks.",
    "category": "Other",
    "countries": [
      {
        "name": "Philippines",
        "flag": "🇵🇭"
      }
    ],
    "memberIds": [
      "b670afaf-a4dc-4779-811a-7ca83bf5b972"
    ]
  },
  {
    "id": "c8367e26-d8bf-4316-b55d-9e701d1e2666",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/c8367e26-d8bf-4316-b55d-9e701d1e2666.jpg",
    "description": "Peruvian houses have these rectangular electricity counters with a rectangular section within them.",
    "category": "Other",
    "countries": [
      {
        "name": "Peru",
        "flag": "🇵🇪"
      }
    ],
    "memberIds": [
      "c8367e26-d8bf-4316-b55d-9e701d1e2666"
    ]
  },
  {
    "id": "dbbf28aa-4375-48eb-9259-a52291b261e1",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/dbbf28aa-4375-48eb-9259-a52291b261e1.jpg",
    "description": "As well as red and white bollards, Bangladeshi fences near water also feature these colours.",
    "category": "Other",
    "countries": [
      {
        "name": "Bangladesh",
        "flag": "🇧🇩"
      }
    ],
    "memberIds": [
      "dbbf28aa-4375-48eb-9259-a52291b261e1"
    ]
  },
  {
    "id": "e9390842-e11e-4700-aacf-501eafb1897c",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/e9390842-e11e-4700-aacf-501eafb1897c.jpg",
    "description": "India can also be recognised thanks to some of its residents wearing traditional Indian attire.",
    "category": "Other",
    "countries": [
      {
        "name": "India",
        "flag": "🇮🇳"
      }
    ],
    "memberIds": [
      "e9390842-e11e-4700-aacf-501eafb1897c"
    ]
  },
  {
    "id": "f6913fca-6403-45fe-8c00-c99b3c1d3cc1",
    "src": "https://paulplay-storage-1.fra1.digitaloceanspaces.com/geometas/f6913fca-6403-45fe-8c00-c99b3c1d3cc1.jpg",
    "description": "Many signs in Malaysia include the letters 'Sdn Bhd'.",
    "category": "Other",
    "countries": [
      {
        "name": "Malaysia",
        "flag": "🇲🇾"
      }
    ],
    "memberIds": [
      "f6913fca-6403-45fe-8c00-c99b3c1d3cc1"
    ]
  }
];
