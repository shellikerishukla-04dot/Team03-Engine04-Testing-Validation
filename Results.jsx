import { useState, useMemo } from 'react'
import './Results.css'

// ==========================================
// COMPLETE ROOM DESIGN IMAGE COLLECTION
// ==========================================

const allDesigns = [

  // ==========================================
  // HOUSE INTERIOR
  // ==========================================

  // LIVING ROOM
  {
    id: 1,
    category: 'house',
    room: 'Living Room',
    name: 'Modern Elegant Living Room',
    style: 'Modern',
    colour: 'Neutral',
    description: 'A contemporary living room with elegant furniture and natural lighting.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0'
  },
  {
    id: 2,
    category: 'house',
    room: 'Living Room',
    name: 'Minimalist Living Room',
    style: 'Minimalist',
    colour: 'Cool',
    description: 'A clean and peaceful living space with simple furniture.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c'
  },
  {
    id: 3,
    category: 'house',
    room: 'Living Room',
    name: 'Luxury Living Room',
    style: 'Luxury',
    colour: 'Gold',
    description: 'A luxurious living room with premium decorative elements.',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d'
  },
  {
    id: 4,
    category: 'house',
    room: 'Living Room',
    name: 'Classic Living Room',
    style: 'Traditional',
    colour: 'Warm',
    description: 'A welcoming living room with classic furniture.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace'
  },

  // BEDROOM
  {
    id: 5,
    category: 'house',
    room: 'Bedroom',
    name: 'Modern Bedroom',
    style: 'Modern',
    colour: 'Neutral',
    description: 'A comfortable bedroom with modern furniture and soft lighting.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace'
  },
  {
    id: 6,
    category: 'house',
    room: 'Bedroom',
    name: 'Minimalist Bedroom',
    style: 'Minimalist',
    colour: 'Cool',
    description: 'A peaceful bedroom with a simple and uncluttered design.',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0'
  },
  {
    id: 7,
    category: 'house',
    room: 'Bedroom',
    name: 'Luxury Bedroom',
    style: 'Luxury',
    colour: 'Gold',
    description: 'A sophisticated bedroom with elegant decoration.',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32'
  },
  {
    id: 8,
    category: 'house',
    room: 'Bedroom',
    name: 'Traditional Bedroom',
    style: 'Traditional',
    colour: 'Warm',
    description: 'A traditional bedroom with warm wooden finishes.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6'
  },

  // KITCHEN
  {
    id: 9,
    category: 'house',
    room: 'Kitchen',
    name: 'Modern Modular Kitchen',
    style: 'Modern',
    colour: 'Neutral',
    description: 'A functional kitchen with modern cabinets and storage.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c'
  },
  {
    id: 10,
    category: 'house',
    room: 'Kitchen',
    name: 'Minimalist Kitchen',
    style: 'Minimalist',
    colour: 'Cool',
    description: 'A simple kitchen with a clean and organised layout.',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d'
  },
  {
    id: 11,
    category: 'house',
    room: 'Kitchen',
    name: 'Luxury Kitchen',
    style: 'Luxury',
    colour: 'Gold',
    description: 'A premium kitchen with elegant finishes.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c'
  },
  {
    id: 12,
    category: 'house',
    room: 'Kitchen',
    name: 'Classic Kitchen',
    style: 'Traditional',
    colour: 'Warm',
    description: 'A traditional kitchen with warm wooden details.',
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea'
  },

  // DINING ROOM
  {
    id: 13,
    category: 'house',
    room: 'Dining Room',
    name: 'Modern Dining Room',
    style: 'Modern',
    colour: 'Neutral',
    description: 'A stylish dining space with contemporary furniture.',
    image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f'
  },
  {
    id: 14,
    category: 'house',
    room: 'Dining Room',
    name: 'Minimalist Dining Room',
    style: 'Minimalist',
    colour: 'Cool',
    description: 'A simple dining area with a clean appearance.',
    image: 'https://images.unsplash.com/photo-1617104678098-de229db51175'
  },
  {
    id: 15,
    category: 'house',
    room: 'Dining Room',
    name: 'Luxury Dining Room',
    style: 'Luxury',
    colour: 'Gold',
    description: 'An elegant dining room with decorative lighting.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6'
  },
  {
    id: 16,
    category: 'house',
    room: 'Dining Room',
    name: 'Traditional Dining Room',
    style: 'Traditional',
    colour: 'Warm',
    description: 'A warm dining area with classic furniture.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0'
  },

  // ==========================================
  // HOSPITAL INTERIOR
  // ==========================================

  {
    id: 17,
    category: 'hospital',
    room: 'Reception Area',
    name: 'Modern Hospital Reception',
    style: 'Modern',
    colour: 'White',
    description: 'A welcoming reception with a clean and professional layout.',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d'
  },
  {
    id: 18,
    category: 'hospital',
    room: 'Patient Room',
    name: 'Comfortable Patient Room',
    style: 'Modern',
    colour: 'Neutral',
    description: 'A comfortable patient room with an organised layout.',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514'
  },
  {
    id: 19,
    category: 'hospital',
    room: 'Waiting Area',
    name: 'Peaceful Waiting Area',
    style: 'Minimalist',
    colour: 'Blue',
    description: 'A spacious waiting area with comfortable seating.',
    image: 'https://images.unsplash.com/photo-1519494080410-f9aa8f52f5e8'
  },
  {
    id: 20,
    category: 'hospital',
    room: 'Consultation Room',
    name: 'Doctor Consultation Room',
    style: 'Modern',
    colour: 'White',
    description: 'A professional consultation space.',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09'
  },

  // ICU - MODERN
  {
    id: 41,
    category: 'hospital',
    room: 'ICU',
    name: 'Modern ICU Design 1',
    style: 'Modern',
    colour: 'Neutral',
    description: 'A modern ICU interior with an organised clinical layout.',
    image: 'https://i.pinimg.com/736x/55/b7/0c/55b70c458e1ad242b43a5c172dba8e87.jpg'
  },
  {
    id: 42,
    category: 'hospital',
    room: 'ICU',
    name: 'Modern ICU Design 2',
    style: 'Modern',
    colour: 'Neutral',
    description: 'A contemporary intensive care space.',
    image: 'https://i.pinimg.com/1200x/10/4f/84/104f8422fc8fed533024e62872300233.jpg'
  },
  {
    id: 43,
    category: 'hospital',
    room: 'ICU',
    name: 'Modern ICU Design 3',
    style: 'Modern',
    colour: 'Neutral',
    description: 'A clean and functional modern ICU design.',
    image: 'https://i.pinimg.com/736x/04/23/f2/0423f292228e9f609888a2ac8d7f017f.jpg'
  },

  // ICU - LUXURY
  {
    id: 44,
    category: 'hospital',
    room: 'ICU',
    name: 'Luxury ICU Design 1',
    style: 'Luxury',
    colour: 'Neutral',
    description: 'A premium ICU interior with refined finishes.',
    image: 'https://i.pinimg.com/736x/ac/85/b7/ac85b78d35eebdf99ce07eb56ad5b7af.jpg'
  },
  {
    id: 45,
    category: 'hospital',
    room: 'ICU',
    name: 'Luxury ICU Design 2',
    style: 'Luxury',
    colour: 'Neutral',
    description: 'An elegant and spacious intensive care environment.',
    image: 'https://i.pinimg.com/736x/1e/63/41/1e63411d3180a45570b677ab4b392a71.jpg'
  },
  {
    id: 46,
    category: 'hospital',
    room: 'ICU',
    name: 'Luxury ICU Design 3',
    style: 'Luxury',
    colour: 'Neutral',
    description: 'A sophisticated ICU interior concept.',
    image: 'https://i.pinimg.com/1200x/a3/f7/50/a3f750a32c4dbe3c0e029f6db53b0dd3.jpg'
  },

  // ICU - MINIMALIST
  {
    id: 47,
    category: 'hospital',
    room: 'ICU',
    name: 'Minimalist ICU Design 1',
    style: 'Minimalist',
    colour: 'Neutral',
    description: 'A simple and uncluttered ICU interior.',
    image: 'https://i.pinimg.com/736x/59/e0/20/59e0203c4de2b5d4dfdd3d2054d2ade4.jpg'
  },
  {
    id: 48,
    category: 'hospital',
    room: 'ICU',
    name: 'Minimalist ICU Design 2',
    style: 'Minimalist',
    colour: 'Neutral',
    description: 'A peaceful and minimal intensive care layout.',
    image: 'https://i.pinimg.com/1200x/84/aa/9d/84aa9dd4c6e28da94ea252df570af08f.jpg'
  },
  {
    id: 49,
    category: 'hospital',
    room: 'ICU',
    name: 'Minimalist ICU Design 3',
    style: 'Minimalist',
    colour: 'Neutral',
    description: 'A clean minimalist ICU design.',
    image: 'https://i.pinimg.com/736x/dd/5b/e0/dd5be079bc143eb7d533f1d9fe8d1f10.jpg'
  },

  // OPERATION THEATRE - MODERN
  {
    id: 50,
    category: 'hospital',
    room: 'Operation Theatre',
    name: 'Modern Operation Theatre Design 1',
    style: 'Modern',
    colour: 'Neutral',
    description: 'A modern operation theatre with a professional clinical layout.',
    image: 'https://i.pinimg.com/736x/53/4f/9a/534f9a169e7f546c9ee6e76c96543077.jpg'
  },
  {
    id: 51,
    category: 'hospital',
    room: 'Operation Theatre',
    name: 'Modern Operation Theatre Design 2',
    style: 'Modern',
    colour: 'Neutral',
    description: 'A contemporary operation theatre interior.',
    image: 'https://i.pinimg.com/1200x/c1/4f/50/c14f5087274290911a9c9de757b759f1.jpg'
  },
  {
    id: 52,
    category: 'hospital',
    room: 'Operation Theatre',
    name: 'Modern Operation Theatre Design 3',
    style: 'Modern',
    colour: 'Neutral',
    description: 'A clean and functional operation theatre concept.',
    image: 'https://i.pinimg.com/736x/36/40/24/364024547b6016aa3aba2e881b569d42.jpg'
  },

  // OPERATION THEATRE - LUXURY
  {
    id: 53,
    category: 'hospital',
    room: 'Operation Theatre',
    name: 'Luxury Operation Theatre Design 1',
    style: 'Luxury',
    colour: 'Neutral',
    description: 'A premium operation theatre interior concept.',
    image: 'https://i.pinimg.com/736x/52/9e/5a/529e5a9e810a86fd16b3360437c3459d.jpg'
  },
  {
    id: 54,
    category: 'hospital',
    room: 'Operation Theatre',
    name: 'Luxury Operation Theatre Design 2',
    style: 'Luxury',
    colour: 'Neutral',
    description: 'A refined and spacious operation theatre design.',
    image: 'https://i.pinimg.com/736x/b9/94/61/b99461fe382c221000601e7ae2ad65d9.jpg'
  },
  {
    id: 55,
    category: 'hospital',
    room: 'Operation Theatre',
    name: 'Luxury Operation Theatre Design 3',
    style: 'Luxury',
    colour: 'Neutral',
    description: 'A sophisticated operation theatre interior.',
    image: 'https://i.pinimg.com/736x/55/b7/0c/55b70c458e1ad242b43a5c172dba8e87.jpg'
  },

  // OPERATION THEATRE - MINIMALIST
  {
    id: 56,
    category: 'hospital',
    room: 'Operation Theatre',
    name: 'Minimalist Operation Theatre Design 1',
    style: 'Minimalist',
    colour: 'Neutral',
    description: 'A simple and uncluttered operation theatre interior.',
    image: 'https://i.pinimg.com/736x/f1/84/d5/f184d5625e71383ac20d42ad464ad3db.jpg'
  },
  {
    id: 57,
    category: 'hospital',
    room: 'Operation Theatre',
    name: 'Minimalist Operation Theatre Design 2',
    style: 'Minimalist',
    colour: 'Neutral',
    description: 'A clean and minimal operation theatre layout.',
    image: 'https://i.pinimg.com/736x/14/14/fe/1414fe97b84167604e65fb4b4b35a8f1.jpg'
  },
  {
    id: 58,
    category: 'hospital',
    room: 'Operation Theatre',
    name: 'Minimalist Operation Theatre Design 3',
    style: 'Minimalist',
    colour: 'Neutral',
    description: 'A functional minimalist operation theatre concept.',
    image: 'https://i.pinimg.com/736x/de/c8/29/dec82971b47002492781d111acd12472.jpg'
  },

  // PHARMACY - MODERN
  {
    id: 59,
    category: 'hospital',
    room: 'Pharmacy',
    name: 'Modern Pharmacy Design 1',
    style: 'Modern',
    colour: 'Neutral',
    description: 'A modern pharmacy with organised product displays.',
    image: 'https://i.pinimg.com/1200x/41/37/1d/41371d04bea57aac4892bd0130725833.jpg'
  },
  {
    id: 60,
    category: 'hospital',
    room: 'Pharmacy',
    name: 'Modern Pharmacy Design 2',
    style: 'Modern',
    colour: 'Neutral',
    description: 'A contemporary pharmacy interior with practical storage.',
    image: 'https://i.pinimg.com/1200x/f0/47/8b/f0478bbacdda118a02fe307ccbb41308.jpg'
  },
  {
    id: 61,
    category: 'hospital',
    room: 'Pharmacy',
    name: 'Modern Pharmacy Design 3',
    style: 'Modern',
    colour: 'Neutral',
    description: 'A clean and functional modern pharmacy design.',
    image: 'https://i.pinimg.com/1200x/c7/a6/ea/c7a6eac1f5f9e4013c8f886dff781c4e.jpg'
  },

  // PHARMACY - LUXURY
  {
    id: 62,
    category: 'hospital',
    room: 'Pharmacy',
    name: 'Luxury Pharmacy Design 1',
    style: 'Luxury',
    colour: 'Neutral',
    description: 'A premium pharmacy interior with elegant display units.',
    image: 'https://i.pinimg.com/736x/1d/06/65/1d0665790dbfd0ae3ad053139ad48e61.jpg'
  },
  {
    id: 63,
    category: 'hospital',
    room: 'Pharmacy',
    name: 'Luxury Pharmacy Design 2',
    style: 'Luxury',
    colour: 'Neutral',
    description: 'An elegant pharmacy interior with refined finishes.',
    image: 'https://i.pinimg.com/736x/1d/06/65/1d0665790dbfd0ae3ad053139ad48e61.jpg'
  },
  {
    id: 64,
    category: 'hospital',
    room: 'Pharmacy',
    name: 'Luxury Pharmacy Design 3',
    style: 'Luxury',
    colour: 'Neutral',
    description: 'A sophisticated pharmacy interior concept.',
    image: 'https://i.pinimg.com/1200x/9d/c7/91/9dc791849eba3522ef73f5461106f816.jpg'
  },

  // PHARMACY - MINIMALIST
  {
    id: 65,
    category: 'hospital',
    room: 'Pharmacy',
    name: 'Minimalist Pharmacy Design 1',
    style: 'Minimalist',
    colour: 'Neutral',
    description: 'A simple and uncluttered pharmacy interior.',
    image: 'https://i.pinimg.com/1200x/d9/cb/1c/d9cb1cba4d224dd482f089a2e12209f1.jpg'
  },
  {
    id: 66,
    category: 'hospital',
    room: 'Pharmacy',
    name: 'Minimalist Pharmacy Design 2',
    style: 'Minimalist',
    colour: 'Neutral',
    description: 'A clean pharmacy with simple and organised displays.',
    image: 'https://i.pinimg.com/1200x/44/54/b6/4454b686e7b9b11addd3d5f3d9e57fdb.jpg'
  },
  {
    id: 67,
    category: 'hospital',
    room: 'Pharmacy',
    name: 'Minimalist Pharmacy Design 3',
    style: 'Minimalist',
    colour: 'Neutral',
    description: 'A functional minimalist pharmacy interior.',
    image: 'https://i.pinimg.com/1200x/a9/1a/2a/a91a2ad3eaa101ad12c081f3189b0721.jpg'
  },

  // HOSPITAL RECEPTION - MODERN
  {
    id: 68,
    category: 'hospital',
    room: 'Reception Area',
    name: 'Modern Hospital Reception Design 1',
    style: 'Modern',
    colour: 'Neutral',
    description: 'A modern hospital reception with a welcoming layout.',
    image: 'https://i.pinimg.com/1200x/b3/33/13/b3331333b82bd6fe40827dc248fb29f4.jpg'
  },
  {
    id: 69,
    category: 'hospital',
    room: 'Reception Area',
    name: 'Modern Hospital Reception Design 2',
    style: 'Modern',
    colour: 'Neutral',
    description: 'A contemporary reception with organised seating and counters.',
    image: 'https://i.pinimg.com/1200x/62/75/ba/6275bad43b9158e2a2bc31f7c5eff516.jpg'
  },
  {
    id: 70,
    category: 'hospital',
    room: 'Reception Area',
    name: 'Modern Hospital Reception Design 3',
    style: 'Modern',
    colour: 'Neutral',
    description: 'A clean and functional modern reception interior.',
    image: 'https://i.pinimg.com/736x/b4/41/7d/b4417d35af11dda5bb85a1e6b8eba8d6.jpg'
  },

  // HOSPITAL RECEPTION - LUXURY
  {
    id: 71,
    category: 'hospital',
    room: 'Reception Area',
    name: 'Luxury Hospital Reception Design 1',
    style: 'Luxury',
    colour: 'Neutral',
    description: 'A premium hospital reception with elegant finishes.',
    image: 'https://i.pinimg.com/736x/09/e2/47/09e24729d567ed0fe98c14cd402402a3.jpg'
  },
  {
    id: 72,
    category: 'hospital',
    room: 'Reception Area',
    name: 'Luxury Hospital Reception Design 2',
    style: 'Luxury',
    colour: 'Neutral',
    description: 'An elegant and spacious hospital reception interior.',
    image: 'https://i.pinimg.com/1200x/4c/10/f9/4c10f9326a75e50869c4ae81747dc0a7.jpg'
  },
  {
    id: 73,
    category: 'hospital',
    room: 'Reception Area',
    name: 'Luxury Hospital Reception Design 3',
    style: 'Luxury',
    colour: 'Neutral',
    description: 'A sophisticated hospital reception design.',
    image: 'https://i.pinimg.com/1200x/f3/b8/dc/f3b8dc61f97b30babb4b914762fafa3e.jpg'
  },

  // HOSPITAL RECEPTION - MINIMALIST
  {
    id: 74,
    category: 'hospital',
    room: 'Reception Area',
    name: 'Minimalist Hospital Reception Design 1',
    style: 'Minimalist',
    colour: 'Neutral',
    description: 'A simple and uncluttered hospital reception interior.',
    image: 'https://i.pinimg.com/736x/f7/84/18/f784180b681ef40f706d795a8e36090f.jpg'
  },
  {
    id: 75,
    category: 'hospital',
    room: 'Reception Area',
    name: 'Minimalist Hospital Reception Design 2',
    style: 'Minimalist',
    colour: 'Neutral',
    description: 'A clean reception with simple furniture and an open layout.',
    image: 'https://i.pinimg.com/736x/cd/73/d4/cd73d4e0e98a4ada84f3db7adabf6af5.jpg'
  },
  {
    id: 76,
    category: 'hospital',
    room: 'Reception Area',
    name: 'Minimalist Hospital Reception Design 3',
    style: 'Minimalist',
    colour: 'Neutral',
    description: 'A functional minimalist hospital reception concept.',
    image: 'https://i.pinimg.com/736x/a1/03/7b/a1037b50c9aec1fba3b1b9ec120b0762.jpg'
  },

  // DOCTOR CONSULTING ROOM - MODERN
  {
    id: 77,
    category: 'hospital',
    room: 'Doctor Consulting Room',
    name: 'Modern Doctor Consulting Room 1',
    style: 'Modern',
    colour: 'Neutral',
    description: 'A modern and professional doctor consulting room.',
    image: 'https://i.pinimg.com/736x/60/e8/13/60e813dad251b6a41a814438fc1ea03e.jpg'
  },
  {
    id: 78,
    category: 'hospital',
    room: 'Doctor Consulting Room',
    name: 'Modern Doctor Consulting Room 2',
    style: 'Modern',
    colour: 'Neutral',
    description: 'A contemporary consultation space.',
    image: 'https://i.pinimg.com/1200x/14/1f/78/141f7892b536d0609971af2c63180704.jpg'
  },
  {
    id: 79,
    category: 'hospital',
    room: 'Doctor Consulting Room',
    name: 'Modern Doctor Consulting Room 3',
    style: 'Modern',
    colour: 'Neutral',
    description: 'A clean and functional doctor consulting room.',
    image: 'https://i.pinimg.com/1200x/fd/f7/44/fdf744c9a0d23247e85ef33ef1c382f7.jpg'
  },

  // DOCTOR CONSULTING ROOM - LUXURY
  {
    id: 80,
    category: 'hospital',
    room: 'Doctor Consulting Room',
    name: 'Luxury Doctor Consulting Room 1',
    style: 'Luxury',
    colour: 'Neutral',
    description: 'A premium doctor consulting room with elegant finishes.',
    image: 'https://i.pinimg.com/736x/7b/27/42/7b2742b7b9db716eca1bebd27a05c7e8.jpg'
  },
  {
    id: 81,
    category: 'hospital',
    room: 'Doctor Consulting Room',
    name: 'Luxury Doctor Consulting Room 2',
    style: 'Luxury',
    colour: 'Neutral',
    description: 'An elegant and spacious consultation interior.',
    image: 'https://i.pinimg.com/736x/65/ba/53/65ba532d7d86f8fcd84593b474379eb5.jpg'
  },
  {
    id: 82,
    category: 'hospital',
    room: 'Doctor Consulting Room',
    name: 'Luxury Doctor Consulting Room 3',
    style: 'Luxury',
    colour: 'Neutral',
    description: 'A sophisticated doctor consultation space.',
    image: 'https://i.pinimg.com/736x/c6/03/bc/c603bcb6eb0dcde59737b4a3fb9353eb.jpg'
  },

  // DOCTOR CONSULTING ROOM - MINIMALIST
  {
    id: 83,
    category: 'hospital',
    room: 'Doctor Consulting Room',
    name: 'Minimalist Doctor Consulting Room 1',
    style: 'Minimalist',
    colour: 'Neutral',
    description: 'A simple and uncluttered consultation room.',
    image: 'https://i.pinimg.com/1200x/76/e2/1e/76e21ebe377552be64378f5ad4490e87.jpg'
  },
  {
    id: 84,
    category: 'hospital',
    room: 'Doctor Consulting Room',
    name: 'Minimalist Doctor Consulting Room 2',
    style: 'Minimalist',
    colour: 'Neutral',
    description: 'A clean and peaceful doctor consulting space.',
    image: 'https://i.pinimg.com/736x/ae/86/5b/ae865b42b80481c1175435e054da167d.jpg'
  },
  {
    id: 85,
    category: 'hospital',
    room: 'Doctor Consulting Room',
    name: 'Minimalist Doctor Consulting Room 3',
    style: 'Minimalist',
    colour: 'Neutral',
    description: 'A functional minimalist consultation room.',
    image: 'https://i.pinimg.com/1200x/1d/d2/db/1dd2db263b48f56536dbbad53fef2159.jpg'
  },

  // OTHER EXISTING HOSPITAL SPACES
  {
    id: 23,
    category: 'hospital',
    room: 'Nursing Station',
    name: 'Modern Nursing Station',
    style: 'Modern',
    colour: 'Blue',
    description: 'An organised nursing station for hospital staff.',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118'
  },
  {
    id: 24,
    category: 'hospital',
    room: 'Pharmacy',
    name: 'Hospital Pharmacy Interior',
    style: 'Minimalist',
    colour: 'White',
    description: 'A neat and organised pharmacy interior.',
    image: 'https://images.unsplash.com/photo-1576602976047-174e57a47881'
  },

  // ==========================================
  // HOTEL INTERIOR
  // Only Guest Room, Restaurant and Banquet Hall
  // ==========================================

  // BANQUET HALL - MODERN - NEUTRAL
  {
    id: 86,
    category: 'hotel',
    room: 'Banquet Hall',
    name: 'Modern Banquet Hall 1',
    style: 'Modern',
    colour: 'Neutral',
    description: 'Modern banquet hall interior.',
    image: 'https://i.pinimg.com/736x/98/a1/04/98a1040f8fb4b7e794f62a617b087875.jpg'
  },
  {
    id: 87,
    category: 'hotel',
    room: 'Banquet Hall',
    name: 'Modern Banquet Hall 2',
    style: 'Modern',
    colour: 'Neutral',
    description: 'Modern banquet hall interior.',
    image: 'https://i.pinimg.com/736x/83/19/67/8319678143d503aabe8efe2c9308c4fc.jpg'
  },
  {
    id: 88,
    category: 'hotel',
    room: 'Banquet Hall',
    name: 'Modern Banquet Hall 3',
    style: 'Modern',
    colour: 'Neutral',
    description: 'Modern banquet hall interior.',
    image: 'https://i.pinimg.com/736x/75/dc/bd/75dcbde63bfa9fb49c2b3052281e21fd.jpg'
  },

  // BANQUET HALL - LUXURY - NEUTRAL
  {
    id: 89,
    category: 'hotel',
    room: 'Banquet Hall',
    name: 'Luxury Banquet Hall 1',
    style: 'Luxury',
    colour: 'Neutral',
    description: 'Luxury banquet hall interior.',
    image: 'https://i.pinimg.com/1200x/53/c7/fa/53c7faca80c5945512d8044e4f558eca.jpg'
  },
  {
    id: 90,
    category: 'hotel',
    room: 'Banquet Hall',
    name: 'Luxury Banquet Hall 2',
    style: 'Luxury',
    colour: 'Neutral',
    description: 'Luxury banquet hall interior.',
    image: 'https://i.pinimg.com/736x/0f/4f/c5/0f4fc565e742470e02a7f75415875c6f.jpg'
  },
  {
    id: 91,
    category: 'hotel',
    room: 'Banquet Hall',
    name: 'Luxury Banquet Hall 3',
    style: 'Luxury',
    colour: 'Neutral',
    description: 'Luxury banquet hall interior.',
    image: 'https://i.pinimg.com/736x/0c/02/ea/0c02ea39733a2ff5b9888693f8c86d0f.jpg'
  },

  // GUEST ROOM - MODERN - NEUTRAL
  {
    id: 92,
    category: 'hotel',
    room: 'Guest Room',
    name: 'Modern Guest Room 1',
    style: 'Modern',
    colour: 'Neutral',
    description: 'Modern hotel guest room.',
    image: 'https://i.pinimg.com/1200x/c5/7b/3c/c57b3cd14908c90fe35547fa051b9982.jpg'
  },
  {
    id: 93,
    category: 'hotel',
    room: 'Guest Room',
    name: 'Modern Guest Room 2',
    style: 'Modern',
    colour: 'Neutral',
    description: 'Modern hotel guest room.',
    image: 'https://i.pinimg.com/736x/8b/9d/c2/8b9dc228c637b55b1b5efba4ec54f9db.jpg'
  },
  {
    id: 94,
    category: 'hotel',
    room: 'Guest Room',
    name: 'Modern Guest Room 3',
    style: 'Modern',
    colour: 'Neutral',
    description: 'Modern hotel guest room.',
    image: 'https://i.pinimg.com/736x/94/87/5f/94875f6fce2a9e0d4a226c6d94636a0d.jpg'
  },

  // GUEST ROOM - LUXURY - NEUTRAL
  {
    id: 95,
    category: 'hotel',
    room: 'Guest Room',
    name: 'Luxury Guest Room 1',
    style: 'Luxury',
    colour: 'Neutral',
    description: 'Luxury hotel guest room.',
    image: 'https://i.pinimg.com/1200x/0f/02/92/0f0292a56ee37a6a6e641986c14362ec.jpg'
  },
  {
    id: 96,
    category: 'hotel',
    room: 'Guest Room',
    name: 'Luxury Guest Room 2',
    style: 'Luxury',
    colour: 'Neutral',
    description: 'Luxury hotel guest room.',
    image: 'https://i.pinimg.com/1200x/e8/50/3f/e8503f6568a320a36f95f31f216bc29d.jpg'
  },
  {
    id: 97,
    category: 'hotel',
    room: 'Guest Room',
    name: 'Luxury Guest Room 3',
    style: 'Luxury',
    colour: 'Neutral',
    description: 'Luxury hotel guest room.',
    image: 'https://i.pinimg.com/736x/92/85/00/92850079e0d8d06613a9d6542090c934.jpg'
  },

  // RESTAURANT - MODERN - NEUTRAL
  {
    id: 98,
    category: 'hotel',
    room: 'Restaurant',
    name: 'Modern Restaurant 1',
    style: 'Modern',
    colour: 'Neutral',
    description: 'Modern hotel restaurant.',
    image: 'https://i.pinimg.com/736x/80/be/27/80be27d5f40391c68844bc993ea24e5e.jpg'
  },
  {
    id: 99,
    category: 'hotel',
    room: 'Restaurant',
    name: 'Modern Restaurant 2',
    style: 'Modern',
    colour: 'Neutral',
    description: 'Modern hotel restaurant.',
    image: 'https://i.pinimg.com/736x/5b/5c/3f/5b5c3f1d0f9decac5ae3e23baf55430d.jpg'
  },
  {
    id: 100,
    category: 'hotel',
    room: 'Restaurant',
    name: 'Modern Restaurant 3',
    style: 'Modern',
    colour: 'Neutral',
    description: 'Modern hotel restaurant.',
    image: 'https://i.pinimg.com/736x/11/ee/19/11ee192723939ed4bee3ff4ee189ada5.jpg'
  },

  // RESTAURANT - LUXURY - NEUTRAL
  {
    id: 101,
    category: 'hotel',
    room: 'Restaurant',
    name: 'Luxury Restaurant 1',
    style: 'Luxury',
    colour: 'Neutral',
    description: 'Luxury hotel restaurant.',
    image: 'https://i.pinimg.com/736x/61/b5/26/61b526c18d039974e313bfa379857f18.jpg'
  },
  {
    id: 102,
    category: 'hotel',
    room: 'Restaurant',
    name: 'Luxury Restaurant 2',
    style: 'Luxury',
    colour: 'Neutral',
    description: 'Luxury hotel restaurant.',
    image: 'https://i.pinimg.com/736x/64/59/75/64597575f5272db75cfa2665cbb21ffe.jpg'
  },
  {
    id: 103,
    category: 'hotel',
    room: 'Restaurant',
    name: 'Luxury Restaurant 3',
    style: 'Luxury',
    colour: 'Neutral',
    description: 'Luxury hotel restaurant.',
    image: 'https://i.pinimg.com/1200x/dc/54/cf/dc54cf7a14b8d36fc56c57758cddb50e.jpg'
  }
]

// ==========================================
// RESULTS COMPONENT
// ==========================================

function Results({ preferences, category, onBack }) {

  const [selectedDesign, setSelectedDesign] = useState(null)

  const selectedCategory =
    typeof category === 'string'
      ? category
      : category?.id || 'house'

  const normalize = (value) =>
    String(value || '').trim().toLowerCase()

  const userBudget = Number(preferences?.budget) || 0

  // ==========================================
  // EXACT PREFERENCE FILTERING
  // Budget is displayed only, not filtered.
  // ==========================================

  const matchingDesigns = useMemo(() => {
    return allDesigns.filter((design) => {
      return (
        normalize(design.category) === normalize(selectedCategory) &&
        normalize(design.room) === normalize(preferences?.room) &&
        normalize(design.style) === normalize(preferences?.style) &&
        normalize(design.colour) === normalize(preferences?.colour)
      )
    })
  }, [
    selectedCategory,
    preferences?.room,
    preferences?.style,
    preferences?.colour
  ])

  // ==========================================
  // FORMAT BUDGET
  // ==========================================

  const formatCost = (amount) =>
    Number(amount || 0).toLocaleString('en-IN')

  // ==========================================
  // CONFIRM DESIGN
  // ==========================================

  const handleConfirmSelection = () => {
    if (selectedDesign) {
      alert(`You selected: ${selectedDesign.name}`)
    }
  }

  // ==========================================
  // DISPLAY RESULTS
  // ==========================================

  return (
    <div className="results-page">

      {/* HEADER */}
      <div className="results-header">

        <button
          className="results-back"
          onClick={onBack}
        >
          ← Back to Preferences
        </button>

        <p className="results-tag">
          PERSONALIZED RECOMMENDATIONS
        </p>

        <h1>
          Discover Your Dream Interior
        </h1>

        <p>
          Explore designs selected according to your preferences.
        </p>

      </div>

      {/* PREFERENCE SUMMARY */}
      <div className="preference-summary">

        <h3>Your Preferences</h3>

        <div className="summary-grid">

          <p>
            <strong>Category:</strong>{' '}
            {typeof category === 'string'
              ? category
              : category?.name || 'House Interior'}
          </p>

          <p>
            <strong>Room / Space:</strong>{' '}
            {preferences?.room}
          </p>

          <p>
            <strong>Dimensions:</strong>{' '}
            {preferences?.length} × {preferences?.width} feet
          </p>

          <p>
            <strong>Style:</strong>{' '}
            {preferences?.style}
          </p>

          <p>
            <strong>Colour:</strong>{' '}
            {preferences?.colour}
          </p>

          <p>
            <strong>Budget Entered:</strong>{' '}
            ₹{formatCost(userBudget)}
          </p>

        </div>

      </div>

      {/* GALLERY HEADING */}
      <div className="gallery-heading">

        <div>

          <p className="results-tag">
            EXPLORE COLLECTION
          </p>

          <h2>
            {preferences?.room} Designs
          </h2>

          <p>
            Choose your favourite interior design.
          </p>

        </div>

        <span className="design-count">
          {matchingDesigns.length} Designs Found
        </span>

      </div>

      {/* DESIGN CARDS */}
      {matchingDesigns.length > 0 ? (

        <div className="results-container">

          {matchingDesigns.map((design) => (

            <div
              className={`design-card ${
                selectedDesign?.id === design.id
                  ? 'selected-card'
                  : ''
              }`}
              key={design.id}
            >

              <div className="design-image">

                <img
                  src={design.image}
                  alt={design.name}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />

              </div>

              <div className="design-info">

                <h3>
                  {design.name}
                </h3>

                <p className="design-room">
                  {design.room}
                </p>

                <div className="design-details">

                  <p>
                    <strong>Style:</strong> {design.style}
                  </p>

                  <p>
                    <strong>Colour:</strong> {design.colour}
                  </p>

                </div>

                <p className="design-description">
                  {design.description}
                </p>

                <button
                  className={
                    selectedDesign?.id === design.id
                      ? 'select-design selected-button'
                      : 'select-design'
                  }
                  onClick={() => setSelectedDesign(design)}
                >
                  {selectedDesign?.id === design.id
                    ? '✓ Selected'
                    : 'Select This Design'}
                </button>

              </div>

            </div>

          ))}

        </div>

      ) : (

        <div className="no-results">

          <h3>
            No designs available for these preferences yet.
          </h3>

          <p>
            Please add designs matching this room, style and colour
            in Results.jsx.
          </p>

        </div>

      )}

      {/* SELECTED DESIGN */}
      {selectedDesign && (

        <div className="selected-design-panel">

          <p className="results-tag">
            YOUR SELECTED DESIGN
          </p>

          <h2>
            {selectedDesign.name}
          </h2>

          <p>
            {selectedDesign.description}
          </p>

          <button
            className="confirm-selection"
            onClick={handleConfirmSelection}
          >
            Confirm My Design
          </button>

        </div>

      )}

    </div>
  )
}

export default Results
