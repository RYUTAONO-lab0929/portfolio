export const fallbackProfile = {
  name: 'Ryuta Ono',
  nameJa: '小野竜太',
  role: 'Artist / Media Creator',
  founderBio: {
    year: 2026,
    title: 'Founder — 間 (Awai)',
    practice: 'Independent Practice / Sound & Media Art',
  },
  // statement:
  //   '音、空間、記憶のあいだに生まれる、まだ名前のない輪郭を探っています。フィールドレコーディングと光、彫刻的な配置を用いて、聴くことを身体的な経験へひらきます。',
  // shortBio:
  //   '場所に残る微細な振動や、人の移動によって変化する音の層を採集し、インスタレーション、パフォーマンス、音源として発表しています。',
  email: 'lx551836@gmail.com',
  location: 'Japan',
  instagram: 'https://www.instagram.com/ryu.taono',
  soundcloud: 'https://soundcloud.com/ryuta-ono-875380280',
  cv: [
    {
      category: 'Education',
      title: 'Karl-Franzens-Universität Graz — Exchange Student',
      location: 'Graz, Austria',
    },
    {
      category: 'Education',
      title: '筑波大学大学院 情報学学位プログラム 修了',
      location: 'Ibaraki, Japan',
    },
  ],
};

export const fallbackActivities = [
  {
    _id: 'fallback-a1',
    title: 'The Embassy of the Federal Republic of Germany 主催イベント 招待',
    year: 2026,
    // type: 'solo',
    venue: 'Embassy of the Federal Republic of Germany Tokyo',
    location: 'Tokyo, Japan',
    excerpt: '在日ドイツ大使館主催、ベルリンと東京を結ぶ文化交流プロジェクト「NACHTS TOKYO」',
    url: 'https://hven.jp/nachts-tokyo',
    featured: true
  },
  // {
  //   _id: 'fallback-a2',
  //   title: 'Signals in the Rain',
  //   year: 2024,
  //   type: 'group',
  //   venue: 'City Arts Center',
  //   location: 'Osaka, Japan',
  //   excerpt: '雨上がりの都市音をテーマにしたグループ展。',
  //   featured: true
  // }
];

export const fallbackWorks = [
  {
    _id: 'ryuta-ono-music-ggb96w1xk2c',
    title: 'Music for Moving Image',
    slug: 'music-for-moving-image-ggb96w1xk2c',
    medium: 'Music Production / 映像音楽',
    excerpt: 'Music by Ryuta Ono — 映像作品の音楽制作を担当。',
    videoUrl: 'https://www.youtube.com/watch?v=GgB96w1xk2c&t=171s',
    featured: true
  },
  {
    _id: 'shinshu-universal-design-art-appreciation-2023',
    title: 'Universal Design in Art Appreciation through ICT',
    slug: 'universal-design-in-art-appreciation-through-ict',
    year: 2023,
    medium: 'Spatial Audio / Sound Design / Research Collaboration',
    excerpt: 'A collaborative research project with Shinshu University, focusing on the prototyping of hands-free audio guides and the design of sound effects to support art appreciation for people with visual impairments.',
    description: [
      'The project explored audio guides that automatically play commentary via Bluetooth as visitors approach an artwork. Spatial audio was used to create an art appreciation experience featuring landscape paintings, including Hokusai’s The Great Wave off Kanagawa.',
      'Role: Hands-free audio guide prototype development and sound effect design.',
    ],
    sourceUrl: 'https://www.shinshu-u.ac.jp/english/topics/2023/06/universal-design-in-.html',
    sourceLabel: 'Shinshu University — Research & Outreach',
    featured: true,
  },
  // {
  //   _id: 'fallback-1',
  //   title: 'Tidal Memory',
  //   slug: 'tidal-memory',
  //   year: 2025,
  //   medium: '8ch sound installation, light, salt',
  //   dimensions: 'Variable dimensions',
  //   excerpt: '潮の満ち引きを、低周波と光の呼吸として空間へ移す。',
  //   description: [
  //     '海辺で採取した環境音と、潮位データから生成した低周波によるサウンド・インスタレーション。',
  //     '床に置かれた塩の結晶は光を受け、音の振動と鑑賞者の歩みによって、ゆっくりと形を変えていきます。'
  //   ],
  //   cover: '/images/tidal-memory.svg',
  //   gallery: ['/images/tidal-memory.svg', '/images/after-rain.svg'],
  //   featured: true
  // },
  // {
  //   _id: 'fallback-2',
  //   title: 'After Rain, Signals',
  //   slug: 'after-rain-signals',
  //   year: 2024,
  //   medium: 'Field recording, radio transmission',
  //   dimensions: '18 min 40 sec',
  //   excerpt: '雨上がりの都市に残る、短い信号と湿度のための音響作品。',
  //   description: [
  //     '雨の直後、都市の複数地点で録音した水滴、電線、遠い交通音を素材にした作品です。',
  //     '小型のFM送信機から空間内へ放送され、歩く位置によって音像が現れたり消えたりします。'
  //   ],
  //   cover: '/images/after-rain.svg',
  //   gallery: ['/images/after-rain.svg'],
  //   audioUrl: 'https://soundcloud.com/',
  //   featured: true
  // },
  // {
  //   _id: 'fallback-3',
  //   title: 'Breathing Archive',
  //   slug: 'breathing-archive',
  //   year: 2023,
  //   medium: 'Video, found objects, stereo sound',
  //   dimensions: '12 min, loop',
  //   excerpt: '空になった建物の呼吸を、映像と物の配置から読み直す。',
  //   description: [
  //     '閉鎖前の公共施設で記録した空調音と、そこに残されていた日用品による映像作品。',
  //     '使われなくなった場所を、記憶の容器ではなく、今も呼吸する身体として捉えています。'
  //   ],
  //   cover: '/images/breathing-archive.svg',
  //   gallery: ['/images/breathing-archive.svg'],
  //   videoUrl: 'https://vimeo.com/',
  //   featured: false
  // }
];
