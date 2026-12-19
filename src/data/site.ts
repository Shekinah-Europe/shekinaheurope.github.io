// Everything the site says about the charity lives here, so most updates are a one-file change.

export const site = {
  name: 'Shekinah Media Europe',
  tagline: 'A Catholic Media Mission in Europe',
  description:
    'Shekinah Media Europe is a lay Catholic media mission in full communion with the Church, rooted in the spirit of the Catholic Charismatic Renewal, bringing the Good News to every home across Europe.',
  url: 'https://shekinaheurope.org',
  email: 'admin@shekinaheurope.org',
  charityNumber: '1189711',
  charityRegisterUrl:
    'https://register-of-charities.charitycommission.gov.uk/en/charity-search/-/charity-details/5153106/charity-overview',
  motto: 'Face of Jesus, Voice of the Church',
} as const;

// The charity's own social accounts. These also go into the page metadata as "sameAs", so accounts that belong to
// SG News go in `sgNewsSocials` below, not here.
export const socials = [
  { name: 'YouTube', href: 'https://www.youtube.com/@shekinaheurope', icon: 'youtube' },
] as const;

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Watch', href: '/watch' },
  { label: 'Volunteer', href: '/volunteer' },
  { label: 'Contact', href: '/contact' },
] as const;

export const bank = {
  bankName: 'Barclays Bank PLC',
  accountName: 'Shekinah Media Europe',
  sortCode: '20-08-64',
  accountNumber: '63271846',
} as const;

export const donateLinks = {
  paypalHostedButtonId: 'QYFGME8THPDXE',
  donorbox: 'https://donorbox.org/shekinah-media-europe-donation',
  donorboxEmbed: 'https://donorbox.org/embed/shekinah-media-europe-donation',
  giftAidForm: '/files/Shekinah_Europe_Gift_Aid.pdf',
} as const;

export const popeQuote = {
  text: 'Communication is not only the transmission of information, but it is also the creation of a culture.',
  author: 'Pope Leo XIV',
  source: 'Address to representatives of the media, 12 May 2025',
  href: 'https://www.vatican.va/content/leo-xiv/en/speeches/2025/may/documents/20250512-media.html',
} as const;

// The picture of Jesus at the top of the home page. It was painted for this site, so it needs no credit; set
// `credit` if it is ever replaced with someone else's work.
export const jesusImage: { alt: string; credit?: { text: string; href: string } } = {
  alt: 'The Sacred Heart of Jesus: Christ in a white tunic and red mantle, pointing to his radiant heart crowned with thorns',
};

// The Bible verse on the card under the picture of Jesus at the top of the home page.
export const heroVerse = {
  text: 'Come to me, all who labour and are heavy laden, and I will give you rest.',
  reference: 'Matthew 11:28',
} as const;

// The photo of the Pope in 'Rooted in the Church' on the home page. The credit must stay next to it.
export const popePhoto = {
  alt: 'Pope Leo XIV in his red mozzetta and stole, at the Vatican in October 2025',
  caption: 'Pope Leo XIV at the Vatican, October 2025.',
  credit: {
    text: 'Presidencia de Guatemala, public domain, cropped',
    href: 'https://commons.wikimedia.org/wiki/File:Presidente_Bernardo_Ar%C3%A9valo_sostiene_reuni%C3%B3n_con_el_Papa_Le%C3%B3n_XIV_en_el_Vaticano._20251011_-_54852216516.jpg',
  },
} as const;

export type VideoTopic =
  | 'Faith & Teaching'
  | 'Church in Britain'
  | 'Persecuted Church'
  | 'Life & Liberty'
  | 'Stories of Faith';

export interface Video {
  id: string;
  title: string;
  topic: VideoTopic;
}

// Featured stories from SG News (Shekinah Global), the global YouTube news channel of the Shekinah family.
// Newest first, as shared in December 2026.
export const featuredSource = { name: 'SG News', href: 'https://www.youtube.com/@SGNEWS-SG' } as const;

export const sgNewsSocials = [
  { name: 'Facebook', href: 'https://www.facebook.com/people/SG-News/61564278617499/', icon: 'facebook', handle: 'SG News' },
  { name: 'Instagram', href: 'https://www.instagram.com/sgnews_sg/', icon: 'instagram', handle: '@sgnews_sg' },
  { name: 'X', href: 'https://x.com/SGNews123', icon: 'x', handle: '@SGNews123' },
] as const;

export const featuredVideos: Video[] = [
  { id: 'ZhA3zFtk8mE', title: 'The “Bernadette” Who Serenaded the Pope at Lourdes Shelter', topic: 'Stories of Faith' },
  { id: 'EkUw32TBKbA', title: 'Confronting the Unseen: The True Work of an Exorcist', topic: 'Faith & Teaching' },
  { id: '2Fi88pfYOSc', title: 'Catholic Church vs. Same-Sex Marriage: Can Ancient Doctrine Change?', topic: 'Faith & Teaching' },
  { id: 'E5vhhQk5EBs', title: 'From Anglicanism to Catholicism: Rev. Fr. Stephen Goodman Shares His Journey', topic: 'Stories of Faith' },
  { id: 'iLXbnpfsVIk', title: 'First Priest Ordained for Jesus Youth in the UK: The Miraculous Story of Fr. Chris Colaco', topic: 'Stories of Faith' },
  { id: 'JxoA8DrQ1Vo', title: 'UK Catholic Woman Faces Trial Over Silent Prayer Near Abortion Clinic', topic: 'Life & Liberty' },
  { id: '7n7DGpE3uyM', title: 'At Gunpoint in the Dead of Night, They Chose Faith Over Life', topic: 'Persecuted Church' },
  { id: 'xDE7Tredp38', title: 'Executed in Cold Blood: Murdered in the Desert for His Christian Faith', topic: 'Persecuted Church' },
  { id: 'b7k8yegzlKA', title: 'Birmingham’s Shepherd on What the UK Just Witnessed', topic: 'Church in Britain' },
  { id: 'XuPrcrmDeBA', title: 'Grief and Hope in “Mary’s Dowry”: A Priest Speaks Out', topic: 'Church in Britain' },
  { id: 'DhFx0-5q3xo', title: 'Rooted Heritage, Global Mission: Syro-Malabar Eparchy of Great Britain Celebrates 10 Years', topic: 'Church in Britain' },
  { id: 'Kr8EHCD0rWg', title: 'Echoes of Terror: The Shocking Accounts of Christians Forced into Cannibalism', topic: 'Persecuted Church' },
  { id: 'tu7DyCLLKec', title: 'Can Missing Sunday Mass Endanger Your Soul?', topic: 'Faith & Teaching' },
];

export interface Playlist {
  id: string;
  title: string;
  /** The first video in the playlist, used for its thumbnail. */
  cover: string;
}

// Playlists on the Shekinah Europe YouTube channel.
export const playlists: Playlist[] = [
  { id: 'PL0x3vsRGcsfSlYT3ke2Kw6qdYLtkLs5MU', title: 'Watch and Pray', cover: 'S5v0jljRZ0Y' },
  { id: 'PL0x3vsRGcsfQw4eV_wlVpRkGr8FaOF4EF', title: 'Kerygma', cover: 'KcIqm7hddro' },
  { id: 'PL0x3vsRGcsfQmYHcajuGeN7Gx3ducfXOp', title: 'Faith Builders', cover: '4sq37SyB6gA' },
  { id: 'PL0x3vsRGcsfSO8vtLZEtjjGluQlePMPUw', title: 'My God Experience', cover: '_oUcqI3jQbI' },
  { id: 'PL0x3vsRGcsfRoOwCSRx65RZWDRgqAFqjF', title: 'Our Lady and the Signs of the Times', cover: 'tfM22UoppHc' },
  { id: 'PL0x3vsRGcsfT7D4JFvlF1UuSDfswvF4mW', title: 'Songs for Holy Mass: Latin and English', cover: 'J721Q5YHO3k' },
  { id: 'PL0x3vsRGcsfSf-0I88XVbZUiyfXD6F4Bq', title: 'Yes Lord', cover: 'vCO-OcIOoGw' },
  { id: 'PL0x3vsRGcsfR6NrhJatcrff-2hC74t6yp', title: 'Monica Prayer', cover: 'IDGLmHZJr70' },
  { id: 'PL0x3vsRGcsfSHk_T6-rel0-y2crXMbt3s', title: 'Shrines of the World', cover: 'b_TyZDlTMAw' },
  { id: 'PL0x3vsRGcsfT9-wNzYmCW9E1n-3U_R6gn', title: 'Vianney Mission', cover: 'y5kdlwUCL48' },
  { id: 'PL0x3vsRGcsfRd3PeloB4ms_r8F4-4t8B2', title: 'Carmelite Centenary Celebrations', cover: 'gC6WLcYRUsg' },
  { id: 'PL0x3vsRGcsfSpJEEXp23fgsejN0KHAahk', title: 'Pro-life', cover: '635XQVcs8aQ' },
  { id: 'PL0x3vsRGcsfTqvrc6_vp3eC9XVWzodh7O', title: 'Knights Templar', cover: 'tSDUsFktyTY' },
];
