import React from 'react';
import { Wifi, Coffee, Clock, Sparkles, MapPin, Phone } from 'lucide-react';
import { PropertyImage, Amenity } from './types';

export const PROPERTY_NAME = "Yegna Guest House";
export const PROPERTY_ADDRESS = "Cameroon St, Addis Ababa (XQRV+24)";
export const PROPERTY_PHONE = "011 639 2666";
export const CHECK_IN = "3:00 PM";
export const CHECK_OUT = "11:00 AM";
export const PRICE_ESTIMATE = "ETB 7,565";

export const IMAGES: PropertyImage[] = [
  { url: "https://images.trvl-media.com/lodging/107000000/106880000/106874600/106874563/728e65c5.jpg?impolicy=resizecrop&rw=1200&ra=fit", category: 'room', alt: "Standard Double Room" },
  { url: "https://images.trvl-media.com/lodging/107000000/106880000/106874600/106874563/ae4e222c.jpg?impolicy=resizecrop&rw=1200&ra=fit", category: 'room', alt: "Twin Room with View" },
  { url: "https://images.trvl-media.com/lodging/107000000/106880000/106874600/106874563/569c7d49.jpg?impolicy=resizecrop&rw=1200&ra=fit", category: 'room', alt: "Cozy Bedroom Interior" },
  { url: "https://images.trvl-media.com/lodging/107000000/106880000/106874600/106874563/28d4125f.jpg?impolicy=resizecrop&rw=1200&ra=fit", category: 'room', alt: "Spacious Suite" },
  { url: "https://images.trvl-media.com/lodging/107000000/106880000/106874600/106874563/98a92f3a.jpg?impolicy=resizecrop&rw=1200&ra=fit", category: 'common', alt: "Lobby Area" },
  { url: "https://images.trvl-media.com/lodging/107000000/106880000/106874600/106874563/4d31a21e.jpg?impolicy=resizecrop&rw=1200&ra=fit", category: 'common', alt: "Lounge Seating" },
  { url: "https://images.trvl-media.com/lodging/107000000/106880000/106874600/106874563/abec23dd.jpg?impolicy=resizecrop&rw=1200&ra=fit", category: 'dining', alt: "Restaurant Dining" },
];

export const AMENITIES: Amenity[] = [
  { icon: <Wifi className="w-5 h-5" />, label: "Free WiFi" },
  { icon: <Clock className="w-5 h-5" />, label: "24/7 Front Desk" },
  { icon: <Coffee className="w-5 h-5" />, label: "Coffee Shop" },
  { icon: <Sparkles className="w-5 h-5" />, label: "Daily Housekeeping" },
  { icon: <MapPin className="w-5 h-5" />, label: "Great Location" },
  { icon: <Phone className="w-5 h-5" />, label: "Concierge" },
];

export const SYSTEM_INSTRUCTION = `
You are the helpful, polite, and welcoming AI Concierge for Yegna Guest House in Addis Ababa.
Your goal is to answer guest questions accurately and encourage them to book a stay.

Details about Yegna Guest House:
- Address: Cameroon St, Addis Ababa (Google Plus Code: XQRV+24).
- Phone: 011 639 2666.
- Rating: 4.8/5 based on recent reviews (though historically 3.0 stars). Highlighting the high guest satisfaction is better.
- Amenities: 24-hour front desk, Coffee shop, Restaurant on-site, Free WiFi, Daily housekeeping.
- Check-in Time: 3:00 PM.
- Check-out Time: 11:00 AM.
- Approx Price: Around ETB 7,565 per night (prices vary by season/platform).
- Vibe: Cozy, accessible, good for travelers needing a central location near Bole.

Tone: Professional, warm, Ethiopian hospitality.
If asked about booking, suggest they call the number provided or check availability on the site.
Keep answers concise (under 3 sentences unless detailed info is requested).
`;
