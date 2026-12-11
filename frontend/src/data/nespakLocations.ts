export interface NespakLocation {
  name: string;
  address: string;
  mapUrl: string;
  phone?: string;
  listingType: 'Official NESPAK office' | 'Additional Google Maps listing';
}

export const nespakLocations: NespakLocation[] = [
  {
    name: 'NESPAK House (Head Office)',
    address: '1-C, Block N, Model Town Extension, Lahore',
    phone: '+92 42 99090000',
    listingType: 'Official NESPAK office',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.8386345735657!2d74.3107717!3d31.473624799999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391903ff6942d531%3A0x46a36506b96ec2a1!2sNespak%20House!5e0!3m2!1sen!2s!4v1793943698485!5m2!1sen!2s',
  },
  {
    name: 'NESPAK – IEEEP Building',
    address: '17-C-1, Civic Centre, Faisal Town, Lahore',
    phone: '+92 42 99232261–74',
    listingType: 'Official NESPAK office',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.80250965187!2d74.30586869999999!3d31.47461839999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391903fc01ca9581%3A0xd20b43f1377b0c11!2sNespak%20Office!5e0!3m2!1sen!2s!4v1793943759269!5m2!1sen!2s',
  },
  {
    name: 'NESPAK ADP Office',
    address: 'House 148, Street 3, Township Sector A-1, Lahore',
    listingType: 'Additional Google Maps listing',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3403.3709585346573!2d74.3221547!3d31.4589802!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919074c2c2c4fdf%3A0xf6130ebf92486412!2sNespak-ADP%20office!5e0!3m2!1sen!2s!4v1793943800905!5m2!1sen!2s',
  },
  {
    name: 'NESPAK Office Gulberg',
    address: 'Plot 178, Block M, Gulberg III, Lahore',
    listingType: 'Additional Google Maps listing',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.1901573298596!2d74.33959109999999!3d31.4914566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919050035cafb2b%3A0xfc9b56132e432b76!2sNESpak%20Office%20Gulberg!5e0!3m2!1sen!2s!4v1793943847544!5m2!1sen!2s',
  },
  {
    name: 'NESPAK Site Office',
    address: 'Al Rehman Garden Phase 2, Lahore',
    listingType: 'Additional Google Maps listing',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3398.415569861483!2d74.2285879!3d31.5950708!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39191d007a115b31%3A0x2c8796c5d80ef2b0!2sNESPAK%20Site%20office!5e0!3m2!1sen!2s!4v1793943882110!5m2!1sen!2s',
  },
  {
    name: 'NESPAK New Ventures Division (NVD)',
    address: 'Civic Centre, Faisal Town, Lahore',
    listingType: 'Additional Google Maps listing',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d1701.4099670822059!2d74.3083202!3d31.474139150000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sNESPAK%20New%20Ventures%20Division%20Civic%20Centre%20Faisal%20Town%20Lahore!5e0!3m2!1sen!2s!4v1793943964877!5m2!1sen!2s',
  },
  {
    name: 'NESPAK Society Office',
    address: 'Street 16, Block D-1, NESPAK Housing Scheme, Lahore',
    phone: '+92 42 35181684',
    listingType: 'Additional Google Maps listing',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3404.230460849807!2d74.27786627458886!3d31.43532177425311!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190110fd387683%3A0xc84a9f06882adfba!2sNESPAK%20Society%20Office!5e0!3m2!1sen!2s!4v1793944137834!5m2!1sen!2s',
  },
  {
    name: 'NESPAK Office – LDA City',
    address: 'Plus code: 984F+G6R, Lahore',
    listingType: 'Additional Google Maps listing',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3407.0946984230955!2d74.3230047!3d31.3563659!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919a9c944210379%3A0xc60aece140737612!2sNESPAK%20Office%20LDA%20City!5e0!3m2!1sen!2s!4v1793944401489!5m2!1sen!2s',
  },
  {
    name: 'NESPAK IT',
    address: 'F8GR+7Q5, Lahore – Kasur Rd, Nishtar Town, Lahore',
    listingType: 'Additional Google Maps listing',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.7651838541574!2d74.3419831!3d31.475645!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919042717df0451%3A0x34c4ab55c7179fc9!2sNESPAK%20IT!5e0!3m2!1sen!2s!4v1793944521969!5m2!1sen!2s',
  },
];
