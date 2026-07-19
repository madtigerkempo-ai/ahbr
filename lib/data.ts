export type Photo = {
  id: string
  title: string
  src: string
  year: number
  date: string
  city: string
  location: string
  photographer: string
  camera: string
  film: string
  caption: string
  tags: string[]
}

export type City = {
  name: string
  coordinates: [number, number] // [lng, lat]
  region: string
}

export const CITIES: City[] = [
  { name: 'Memphis', coordinates: [-90.049, 35.149], region: 'Tennessee' },
  { name: 'Las Vegas', coordinates: [-115.139, 36.169], region: 'Nevada' },
  { name: 'Nashville', coordinates: [-86.781, 36.162], region: 'Tennessee' },
  { name: 'New York', coordinates: [-74.006, 40.712], region: 'New York' },
  { name: 'Honolulu', coordinates: [-157.858, 21.306], region: 'Hawaii' },
]

export const PHOTOS: Photo[] = [
  {
    id: 'memphis-1969-studio',
    title: 'Elvis with Chip Moman',
    src: '/archive/memphis-1969-studio.png',
    year: 1969,
    date: 'February 18, 1969',
    city: 'Memphis',
    location: 'American Sound Studio, Chelsea Ave',
    photographer: 'R. Callahan',
    camera: 'Leica M4',
    film: 'Kodachrome II',
    caption:
      'The 4 a.m. session that would not end. A ribbon mic still warm, the tape reels spinning down to silence.',
    tags: ['American Sound Studio', 'January', 'Electric Guitar', 'Studio'],
  },
  {
    id: 'vegas-1969-opening',
    title: 'From the Wings',
    src: '/archive/vegas-1969-opening.png',
    year: 1969,
    date: 'July 31, 1969',
    city: 'Las Vegas',
    location: 'International Hotel Showroom',
    photographer: 'M. Devlin',
    camera: 'Nikon F',
    film: 'Ektachrome',
    caption:
      'Opening night. Two thousand seats and a spotlight the color of a good peach, seen from stage left.',
    tags: ['opening night', 'spotlight', 'showroom', 'velvet', 'debut'],
  },
  {
    id: 'nashville-1970-guitars',
    title: 'The Line-Up',
    src: '/archive/nashville-1970-guitars.png',
    year: 1970,
    date: 'March 4, 1970',
    city: 'Nashville',
    location: 'RCA Studio, Music Row',
    photographer: 'R. Callahan',
    camera: 'Rolleiflex 2.8F',
    film: 'Tri-X (toned)',
    caption:
      'Six guitars waiting their turn. A hat on the folding chair says someone stepped out for coffee.',
    tags: ['guitars', 'music row', 'soundcheck', 'strings', 'backstage'],
  },
  {
    id: 'memphis-1970-cadillac',
    title: 'Pink in the Driveway',
    src: '/archive/memphis-1970-cadillac.png',
    year: 1970,
    date: 'August 12, 1970',
    city: 'Memphis',
    location: 'Whitehaven, Elvis Presley Blvd',
    photographer: 'Unknown',
    camera: 'Kodak Instamatic',
    film: 'Kodacolor-X',
    caption:
      'The famous pink Cadillac, cooling in the afternoon shade behind the iron gates.',
    tags: ['cadillac', 'americana', 'driveway', 'chrome', 'summer'],
  },
  {
    id: 'vegas-1971-suite',
    title: 'Room Service, 4 A.M.',
    src: '/archive/vegas-1971-suite.png',
    year: 1971,
    date: 'January 26, 1971',
    city: 'Las Vegas',
    location: 'Hilton, 30th Floor Suite',
    photographer: 'M. Devlin',
    camera: 'Leica M4',
    film: 'High Speed Ektachrome',
    caption:
      'After the second show. Neon leaking through the drapes and a cart no one touched.',
    tags: ['after hours', 'neon', 'suite', 'insomnia', 'quiet'],
  },
  {
    id: 'hawaii-1971-beach',
    title: 'Rehearsal by the Sea',
    src: '/archive/hawaii-1971-beach.png',
    year: 1971,
    date: 'November 9, 1971',
    city: 'Honolulu',
    location: 'Waikiki Beach',
    photographer: 'K. Akana',
    camera: 'Canon FTb',
    film: 'Kodachrome 64',
    caption:
      'A guitar on a beach towel, tuned to the tide. Salt in the strings by noon.',
    tags: ['beach', 'rehearsal', 'aloha', 'sunlight', 'pacific'],
  },
  {
    id: 'newyork-1972-crowd',
    title: 'Through the Cab Window',
    src: '/archive/newyork-1972-crowd.png',
    year: 1972,
    date: 'June 9, 1972',
    city: 'New York',
    location: 'Madison Square Garden, 7th Ave',
    photographer: 'R. Callahan',
    camera: 'Nikon F2',
    film: 'Tri-X (pushed)',
    caption:
      'The city blurring past on the way to the Garden. Four sold-out nights ahead.',
    tags: ['the garden', 'taxi', 'motion', 'city', 'sold out'],
  },
  {
    id: 'memphis-1972-gospel',
    title: 'Sunday Morning',
    src: '/archive/memphis-1972-gospel.png',
    year: 1972,
    date: 'October 1, 1972',
    city: 'Memphis',
    location: 'East Trigg Baptist Church',
    photographer: 'R. Callahan',
    camera: 'Rolleiflex 2.8F',
    film: 'Kodachrome II',
    caption:
      'Where it all started — light through stained glass and a piano still humming from the last hymn.',
    tags: ['gospel', 'sunday', 'roots', 'piano', 'stained glass'],
  },
  {
    id: 'hawaii-1973-aloha',
    title: 'Aloha Soundcheck',
    src: '/archive/hawaii-1973-aloha.png',
    year: 1973,
    date: 'January 14, 1973',
    city: 'Honolulu',
    location: 'Honolulu International Center',
    photographer: 'K. Akana',
    camera: 'Canon F-1',
    film: 'Ektachrome-X',
    caption:
      'Leis on the amplifiers, the whole Pacific listening in for the satellite broadcast.',
    tags: ['aloha', 'satellite', 'golden hour', 'leis', 'broadcast'],
  },
]

export const YEARS = Array.from(new Set(PHOTOS.map((p) => p.year))).sort((a, b) => a - b)

export function photosByYear(year: number) {
  return PHOTOS.filter((p) => p.year === year)
}

export function getPhoto(id: string) {
  return PHOTOS.find((p) => p.id === id)
}
