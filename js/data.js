// Nội dung + bố cục lấy từ Figma (7 artboard, rộng 1800px).
// Toạ độ [x, y, w, h] tính bằng px Figma, gốc là góc trái-trên của artboard; pages.js đổi sang đơn vị --px.
// `crop: [rộng, cao, trái, trên]` (%): đặt ảnh trong khung đúng như Figma (khi Figma phóng/dịch ảnh khác object-fit: cover).
// Ảnh đánh dấu `todo` là ảnh tạm: cần xuất node Figma tương ứng vào assets/img rồi thay `src`.

// Tên ảnh: <di tích>-<số thứ tự trên trang, từ trên xuống>; <di tích>-cover = ảnh chỉ dùng ở trang chủ / khối NEXT.
// Ảnh màu gốc: chỉ ở trang di tích, hover vào ảnh halftone sẽ hiện ảnh này. File đặt ở assets/img/orig/ cùng tên với ảnh halftone.
// Thêm ảnh gốc mới: chép file vào assets/img/orig/ rồi thêm tên (không đuôi) vào danh sách.
window.ORIGINALS = [
  'temple-1', 'temple-2', 'temple-3', 'temple-4', 'temple-5',
  'pagoda-1', 'pagoda-2',
  'turtle-tower-1', 'turtle-tower-2', 'turtle-tower-3',
  'flag-tower-1', 'flag-tower-2', 'flag-tower-3', 'flag-tower-cover',
  'mausoleum-1', 'mausoleum-2', 'mausoleum-3', 'mausoleum-cover',
  'west-lake-1', 'west-lake-2', 'west-lake-3', 'west-lake-cover'
];

window.LANDMARKS = [
  {
    id: 'temple-of-literature',
    num: '01',
    name: 'Temple of Literature',
    type: 'Confucian temple',
    tags: ['Ly Dynasty', 'Scholarship'],
    alt: 'Temple of Literature, Hanoi',
    thumb: { src: 'assets/img/temple-1.jpg', ratio: '852 / 569' },
    intro: "Văn Miếu, literally translated as Temple of Literature, is a temple dedicated to Confucius in Hanoi, northern Vietnam. The temple was founded and first built in 1070 at the time of Emperor Lý Thánh Tông, and it hosted the Imperial Academy, Vietnam's first national university, from 1076 to 1779.",
    layout: {
      title: [53, 93, 1222],
      intro: [48, 387, 1232],
      images: [
        { src: 'assets/img/temple-1.jpg', box: [48, 676, 852, 569] },          // 71:25
        { src: 'assets/img/temple-2.jpg', box: [915, 676, 380, 571] },      // 12:88
        { src: 'assets/img/temple-3.jpg', box: [471, 1303, 823, 556] },        // 76:26
        { src: 'assets/img/temple-4.jpg', box: [48, 1916, 846, 564] },         // 76:27
        { src: 'assets/img/temple-5.jpg', box: [918, 1916, 377, 564] }         // 76:29
      ],
      next: { top: 2566, img: { src: 'assets/img/pagoda-2.jpg', box: [900, 34, 415, 480] } }   // 81:34
    }
  },
  {
    id: 'one-pillar-pagoda',
    num: '02',
    name: 'One Pillar Pagoda',
    type: 'Buddhist temple',
    tags: ['Ly Dynasty', 'Legend'],
    alt: 'One Pillar Pagoda, a wooden shrine on a single stone pillar above a lotus pond',
    thumb: { src: 'assets/img/pagoda-2.jpg', ratio: '596 / 695' },
    intro: "The One Pillar Pagoda, formally belongs to an architecture complex called Diên Hựu tự which means 'pagoda of extended blessings'. The pagoda is a historic Buddhist temple in the central Ba Đình district, Hanoi, the capital of Vietnam.",
    body: [
      'Built in 1049 during the Ly Dynasty under the reign of Emperor Ly Thai Tong. According to legend, the childless emperor dreamed of the Bodhisattva Avalokiteshvara (Quan Âm) seated on a lotus flower, handing him a baby boy. Shortly afterward, the emperor married a young peasant girl who bore him a son. To express his gratitude, he commissioned a temple built to resemble the lotus blossom from his dream.',
      'The original wooden structure was destroyed in 1954 before the French withdrawal from Hanoi and was subsequently rebuilt in 1955 based on the historical design.'
    ],
    layout: {
      title: [77, 84, 1266],
      intro: [67, 387, 1090],
      images: [
        { src: 'assets/img/pagoda-1.jpg', box: [67, 600, 1232, 623] },
        { src: 'assets/img/pagoda-2.jpg', box: [67, 1239, 596, 695] }          // 85:60
      ],
      body: [67, 1980, 1246],
      next: { top: 2560, img: { src: 'assets/img/turtle-tower-2.jpg', box: [608, 30, 705, 478] } }   // 86:64
    }
  },
  {
    id: 'turtle-tower',
    num: '03',
    name: 'Turtle Tower',
    type: 'Lakeside tower',
    tags: ['Colonial era', 'Legend'],
    alt: 'Turtle Tower on its islet in Hoan Kiem Lake',
    thumb: { src: 'assets/img/turtle-tower-2.jpg', ratio: '775 / 525' },
    intro: 'The Turtle Tower also called the Tortoise Tower, is a small tower in the middle of Hoàn Kiếm lake (Sword Lake) in central Hanoi, Vietnam. It is one of the most iconic, symbolic and most recognizable pieces of architecture representing Hanoi and the entirety of Vietnam.',
    body: [
      "Represents the sacred spiritual heart of Hanoi, symbolizing peace, historical continuity, and the legendary defense of Vietnamese sovereignty. Widely recognized as one of the most iconic visual symbols of Hanoi's thousand-year heritage."
    ],
    layout: {
      title: [69, 68, 1030],
      intro: [69, 351, 1090],
      images: [
        { src: 'assets/img/turtle-tower-1.jpg', box: [69, 587, 792, 527] },
        { src: 'assets/img/turtle-tower-2.jpg', box: [487, 1131, 775, 525] }, // 87:119
        { src: 'assets/img/turtle-tower-3.jpg', box: [61, 1680, 1201, 507] }
      ],
      body: [61, 2241, 1201],
      next: { top: 2560, img: { src: 'assets/img/flag-tower-cover.jpg', box: [560, 32, 729, 466] } }   // 41:37
    }
  },
  {
    id: 'hanoi-flag-tower',
    num: '04',
    name: 'Hanoi Flag Tower',
    type: 'Citadel tower',
    tags: ['Nguyen Dynasty', 'Independence'],
    alt: 'Hanoi Flag Tower with the red flag on top',
    thumb: { src: 'assets/img/flag-tower-cover.jpg', ratio: '1227 / 723' },
    intro: 'The Flag Tower of Hanoi is a tower in Hanoi, Vietnam, which is one of the symbols of the city and once a part of the Hanoi Citadel, a World Heritage Site. Its height is 33.4 m.',
    body: [
      'One of the very few structures within the Thang Long citadel complex to survive major wars completely intact. The fluttering red flag with a gold star stands as an enduring symbol of national independence, resilience, and Vietnamese sovereignty.'
    ],
    layout: {
      title: [69, 71, 1172],
      intro: [69, 373, 1090],
      images: [
        { src: 'assets/img/flag-tower-1.jpg', box: [618, 623, 630, 896] },
        { src: 'assets/img/flag-tower-2.jpg', box: [68, 1123, 528, 396] },
        { src: 'assets/img/flag-tower-3.jpg', box: [68, 1878, 1180, 655] }
      ],
      body: [53, 1593, 1173],
      next: { top: 2563, img: { src: 'assets/img/mausoleum-cover.jpg', box: [953, 37, 362, 453] } }
    }
  },
  {
    id: 'ho-chi-minh-mausoleum',
    num: '05',
    name: 'Ho Chi Minh Mausoleum',
    type: 'National monument',
    tags: ['Modern era', 'Independence'],
    alt: 'Ho Chi Minh Mausoleum on Ba Dinh Square',
    thumb: { src: 'assets/img/mausoleum-cover.jpg', ratio: '362 / 453' },
    intro: 'The President Ho Chi Minh Mausoleum is a mausoleum which serves as the resting place of Vietnamese revolutionary leader and President Ho Chi Minh in Hanoi. It is a large building located in the center of Ba Đình square, where him read the Declaration of Independence on September 2, 1945, establishing the Democratic Republic of Vietnam. It is open to the public every morning except Monday and Friday.',
    layout: {
      title: [31, 71, 1056],
      intro: [31, 365, 1214],
      images: [
        { src: 'assets/img/mausoleum-1.jpg', box: [31, 677, 834, 556] },
        { src: 'assets/img/mausoleum-2.jpg', box: [581, 1256, 734, 489] },
        { src: 'assets/img/mausoleum-3.jpg', box: [31, 1769, 1283, 713] }
      ],
      next: { top: 2563, img: { src: 'assets/img/west-lake-cover.jpg', crop: [137.3, 110.27, -36.12, -10.27], box: [629, 28, 686, 480] } }    // 89:183
    }
  },
  {
    id: 'west-lake',
    num: '06',
    name: 'West Lake',
    type: 'Lakeside district',
    tags: ['Modern era', 'Legend'],
    alt: 'Dragon boats on West Lake, Hanoi',
    thumb: { src: 'assets/img/west-lake-1.jpg', ratio: '1266 / 713' },
    intro: 'Tây Hồ (West Lake) is an urban district located on the north side of central Hanoi, the capital city of Vietnam. The district wraps around the West Lake, one of the largest natural lakes of Vietnam. The district currently has 8 wards, covering a total area of 24.39 square kilometres (9.42 sq mi). As of 2019, there were 160,495 people residing in the district, the population density is 6,600 inhabitants per square kilometer.',
    body: [
      "Tây Hồ is built around West Lake, Hanoi's largest freshwater lake. The neighbourhood mixes traditional Vietnamese streets with international restaurants, independent cafés, local markets, modern apartments and quiet residential lanes. It's popular with international residents, digital nomads, families and travellers who prefer a little breathing room after exploring central Hanoi. The biggest difference? The pace — it's a lived-in neighbourhood where you can experience the city without spending every day in its busiest streets."
    ],
    layout: {
      title: [61, 71, 850],
      intro: [55, 255, 1214],
      images: [
        { src: 'assets/img/west-lake-1.jpg', box: [55, 570, 1266, 713] },     // 90:64
        { src: 'assets/img/west-lake-2.jpg', box: [690, 1303, 622, 416] },
        { src: 'assets/img/west-lake-3.jpg', box: [61, 1675, 612, 371] }
      ],
      body: [61, 2125, 1188],
      next: { top: 2563, img: { src: 'assets/img/temple-2.jpg', box: [1004, 34, 311, 467] } }   // 94:187
    }
  }
];

// Trang chủ (artboard HÀNỘI). Mỗi ảnh link tới trang di tích `id`.
window.HOME = {
  logo: [82, 71, 913, 405],
  images: [
    { id: 'hanoi-flag-tower', src: 'assets/img/flag-tower-cover.jpg', crop: [100, 108.56, 0, -8.56], box: [72, 412, 1227, 723] },     // 46:5
    { id: 'turtle-tower', src: 'assets/img/turtle-tower-2.jpg', box: [72, 1143, 614, 416] },                     // 45:2
    { id: 'temple-of-literature', src: 'assets/img/temple-2.jpg', crop: [99.94, 107.78, 0, 0], box: [692, 1143, 604, 853] }, // 6:79
    { id: 'west-lake', src: 'assets/img/west-lake-cover.jpg', crop: [137.3, 110.27, -36.12, -10.27], box: [72, 1566, 614, 430] },          // 46:8
    { id: 'one-pillar-pagoda', src: 'assets/img/pagoda-1.jpg', box: [72, 2003, 1224, 619] }
  ],
  intro: [72, 2641, 1234],
  more: [69, 2847, 1214],
  height: 3083,
  introText: 'Hanoi is situated in northern Vietnam on the western bank of the Red River, about 85 miles (140 km) inland from the South China Sea. In addition to being the national capital, It is also a province-level municipality (thành phố), administered by the central government.',
  moreText: [
    'Covers an area of 3,358.6 square kilometers (1,296.8 sq mi) with a population of approximately 8.8 million people, making it the second-most populous city in Vietnam after Ho Chi Minh City.',
    "From 1010 until 1802, it was the most important political centre of Vietnam. It was eclipsed by Hue, the imperial capital of Vietnam during the Nguyen dynasty (1802-1945), but Hanoi served as the capital of French Indochina from 1902 to 1954. From 1954 to 1976, it was the capital of North Viet Nam, and it became the capital of a reunified Vietnam in 1976, after the North's victory in the Vietnam war."
  ]
};

// Archives trên trang Project, sắp theo năm
window.ARCHIVES = [
  { year: '1049', title: 'One Pillar Pagoda, Ly Dynasty', id: 'one-pillar-pagoda' },
  { year: '1070', title: 'Temple of Literature, Dong Da', id: 'temple-of-literature' },
  { year: '1812', title: 'Hanoi Flag Tower, Imperial Citadel of Thang Long', id: 'hanoi-flag-tower' },
  { year: '1886', title: 'Turtle Tower, Hoan Kiem Lake', id: 'turtle-tower' },
  { year: '1975', title: 'Ho Chi Minh Mausoleum, Ba Dinh Square', id: 'ho-chi-minh-mausoleum' },
  { year: '1995', title: 'West Lake, Tay Ho District', id: 'west-lake' }
];

// Footer theo Figma: tag Tel / Email / Web
window.SITE = {
  phone: '+84 243 406 789',
  phoneHref: 'tel:+84243406789',
  email: 'hanoi.capital@gmail.com',
  web: 'hanoicapital.com',
  webHref: 'https://hanoicapital.com'
};

// Trang Contact (artboard CONTACT, node 113:28). Khối LEAVE A MESSAGE nằm đúng chỗ khối NEXT của trang di tích.
window.CONTACT = {
  title: [61, 71, 850],                 // 113:29
  text: [61, 318, 1246],                // 125:2
  lead: 'Hanoi',                        // chữ đầu đoạn, font tiêu đề 128px
  paragraphs: [
    'City Branding brings the city’s heritage, architecture, and everyday street life into a visual identity that reflects Hanoi today. We welcome ideas from local creatives, cultural organisations, and community groups who want to put the identity to use in public spaces, cultural events, and communications.',
    'Have a project in mind or feedback on the identity? Get in touch with the Hanoi City Branding team.'
  ],
  // Figma đặt khối ở y=2561, để trống ~1.780px dưới đoạn văn; kéo lên còn cách đoạn văn ~86px như trang di tích
  block: { top: 860, label: [17, 210, 1312] }   // 128:3 (1345 × 536), chữ 128:5
};
