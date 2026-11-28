// DealTruth Friday — deal data.
// Every price below was checked at the named store or in a dated deals
// report that names the store. "chk" is the check day in November 2026.
// sale / usual are USD. Verdicts: NEW = lowest price ever recorded for
// the product; STRONG = deep cut vs the real street price; FAIR = a real
// cut, ordinary or small in dollars; WEAK = the headline % is inflated
// or there is no price cut at all. Percentages and dollars saved are
// computed from sale and usual at render time, never typed by hand.
const DEALS = [
  { n: "Apple AirPods Pro 3", s: "USB-C, ANC, live translation", st: "Amazon", c: "Audio", sale: 149, usual: 249, v: "NEW", why: "Lowest ever. Was $169 on 22 Nov, $179 on 19 Nov.", src: "Amazon, via MacRumors 28 Nov", chk: "29 Nov" },
  { n: "Apple Watch Series 12 42mm GPS", s: "Aluminium, Sport Band S/M", st: "Amazon", c: "Apple", sale: 299, usual: 399, v: "NEW", why: "All-time low. $100 off, first time at this price.", src: "Amazon, via MacRumors 28 Nov", chk: "29 Nov" },
  { n: "Sony WH-1000XM5", s: "Noise cancelling, all 4 colours", st: "Best Buy", c: "Audio", sale: 169.99, usual: 399.99, v: "NEW", why: "Lowest ever. Doorbuster, all 4 colours.", src: "Best Buy release, via The Verge 28 Nov", chk: "29 Nov" },
  { n: "Apple MacBook Air 13-inch M5", s: "16GB RAM, 512GB SSD", st: "Amazon", c: "Apple", sale: 999, usual: 1299, v: "NEW", why: "Lowest for this config. The 1TB model is $1,199.", src: "Amazon, via The Verge 28 Nov", chk: "29 Nov" },
  { n: "Apple AirTag 2 (single)", s: "Precision Finding, 1 pack", st: "Amazon", c: "Apple", sale: 18, usual: 29, v: "NEW", why: "All-time low. 4-pack is $80.", src: "Amazon, via 9to5Toys 27 Nov", chk: "27 Nov" },
  { n: "Nintendo Switch 2 + Mario Kart World", s: "Bundle with game + 3 months online", st: "Amazon", c: "Gaming", sale: 499.99, usual: 549.99, v: "NEW", why: "Console alone is $499, so the game is effectively free.", src: "Nintendo.com retail offers", chk: "27 Nov" },
  { n: "TCL 65-inch S4CF 4K Fire TV", s: "65-inch, 4K, Fire TV", st: "Best Buy", c: "TV", sale: 229.99, usual: 469.99, v: "NEW", why: "Doorbuster. Same price since 19 Nov.", src: "Best Buy release 17 Nov", chk: "27 Nov" },
  { n: "HP OmniBook 5 14-inch 2K OLED", s: "Touchscreen, 8GB, 256GB", st: "Best Buy", c: "Laptops", sale: 449.99, usual: 799.99, v: "NEW", why: "Doorbuster. 2K OLED touchscreen at this price is rare.", src: "Best Buy release, via 9to5Toys", chk: "27 Nov" },
  { n: "Apple Watch SE 3 40mm GPS", s: "Aluminium, Sport Band", st: "Amazon", c: "Apple", sale: 179, usual: 249, v: "NEW", why: "All-time low. First discount on the SE 3.", src: "Amazon, via MacRumors 28 Nov", chk: "29 Nov" },
  { n: "Sony WH-1000XM6", s: "Noise cancelling, newest model", st: "Amazon", c: "Audio", sale: 348, usual: 449.99, v: "STRONG", why: "Lowest ever. Do not mix up with the XM5 at $169.99.", src: "Amazon, via 9to5Toys", chk: "27 Nov" },
  { n: "Dyson Airwrap i.d. Multi-Styler", s: "Multi-styler with attachments", st: "Amazon", c: "Home", sale: 499, usual: 649.99, v: "STRONG", why: "Lowest of the year at Amazon.", src: "Amazon, via CNN Underscored", chk: "27 Nov" },
  { n: "Dyson V9 Motorbar Cordless Vacuum", s: "Amazon exclusive, cordless", st: "Amazon", c: "Home", sale: 270, usual: 599, v: "STRONG", why: "Matches lowest ever, second time this year.", src: "Amazon, via CNN Underscored", chk: "27 Nov" },
  { n: "Roborock Qrevo 2 Pro Robot Vacuum", s: "Robot vacuum and mop", st: "Amazon", c: "Home", sale: 449.99, usual: 799.99, v: "STRONG", why: "$350 off the robot vacuum and mop combo.", src: "Amazon", chk: "27 Nov" },
  { n: "Shark Stratos Upright Vacuum", s: "Upright, DuoClean", st: "Amazon", c: "Home", sale: 265, usual: 530, v: "STRONG", why: "Half price on the upright vacuum.", src: "Amazon", chk: "27 Nov" },
  { n: "Apple AirPods Max 2", s: "Over-ear, USB-C", st: "Amazon", c: "Audio", sale: 419, usual: 549, v: "STRONG", why: "Lowest tracked. Price moved $419 to $429 this week.", src: "Amazon, via 9to5Mac", chk: "27 Nov" },
  { n: "Insignia 55-inch QF Series QLED TV", s: "55-inch, QLED, 4K", st: "Best Buy", c: "TV", sale: 169.99, usual: 399.99, v: "STRONG", why: "Doorbuster QLED TV, 27 Nov.", src: "Best Buy", chk: "27 Nov" },
  { n: "Apple Watch Series 12 46mm GPS", s: "Aluminium, Sport Band", st: "Amazon", c: "Apple", sale: 349, usual: 449, v: "NEW", why: "All-time low. $100 off.", src: "Amazon, via MacRumors 28 Nov", chk: "29 Nov" },
  { n: "Apple MacBook Air 13-inch M5", s: "16GB RAM, 1TB SSD", st: "Amazon", c: "Apple", sale: 1199, usual: 1599, v: "NEW", why: "All-time low for the 1TB config.", src: "Amazon, via 9to5Toys", chk: "27 Nov" },
  { n: "Apple iPad mini A20 Pro OLED", s: "OLED display, 128GB", st: "Amazon", c: "Apple", sale: 599, usual: 699, v: "STRONG", why: "OLED model, $100 off. Not the older A17 Pro.", src: "Amazon, via 9to5Mac", chk: "27 Nov" },
  { n: "Apple Watch Ultra 4", s: "Translucent Ocean Band", st: "Amazon", c: "Apple", sale: 699.99, usual: 849.99, v: "STRONG", why: "Lowest ever. $150 off the top model.", src: "Amazon, via 9to5Mac", chk: "27 Nov" },
  { n: "Beats 360 headphones", s: "Black and Cloud colours", st: "Amazon", c: "Audio", sale: 249, usual: 349, v: "STRONG", why: "New Beats 360, $100 off.", src: "Amazon, via MacRumors 28 Nov", chk: "29 Nov" },
  { n: "Amazon Kindle Paperwhite", s: "E-reader, 16GB", st: "Amazon", c: "Tech", sale: 129.99, usual: 199.99, v: "STRONG", why: "$70 off the e-reader.", src: "Amazon, via Inc. 28 Nov", chk: "29 Nov" },
  { n: "Sony WH-1000XM4C", s: "Refreshed XM4, 10-band EQ", st: "Amazon", c: "Audio", sale: 198, usual: 298, v: "STRONG", why: "$100 off the October launch price.", src: "Amazon, via The Verge 28 Nov", chk: "29 Nov" },
  { n: "LEGO Technic Koenigsegg Jesko", s: "Technic, 1,000+ pieces", st: "Walmart", c: "Toys", sale: 25, usual: 50, v: "STRONG", why: "Half price Technic set.", src: "Walmart", chk: "27 Nov" },
  { n: "LEGO Star Wars Jango Fett Helmet", s: "Helmet collection", st: "Walmart", c: "Toys", sale: 35, usual: 70, v: "STRONG", why: "Half price Star Wars helmet.", src: "Walmart", chk: "27 Nov" },
  { n: "Apple MacBook Air 15-inch M5", s: "16GB RAM, 512GB SSD", st: "Amazon", c: "Apple", sale: 1199, usual: 1499, v: "STRONG", why: "$300 off the 15-inch model.", src: "Amazon, via The Verge 28 Nov", chk: "29 Nov" },
  { n: "LEGO Creator 3-in-1 Red Panda", s: "Creator 3-in-1 set", st: "Walmart", c: "Toys", sale: 15, usual: 30, v: "FAIR", why: "50% off, but only $15 saved.", src: "Walmart", chk: "27 Nov" },
  { n: "LEGO 76444 Diagon Alley Shops", s: "Wizarding Shops set", st: "LEGO.com", c: "Toys", sale: 159.99, usual: 199.99, v: "FAIR", why: "20% off at LEGO.com, plus a gift with $170+.", src: "LEGO.com", chk: "27 Nov" },
  { n: "Beats Studio Pro", s: "Over-ear, ANC", st: "Walmart", c: "Audio", sale: 99, usual: 349.99, v: "FAIR", why: "Huge headline %. Check the list price at checkout.", src: "Walmart", chk: "27 Nov" },
  { n: "KitchenAid Deluxe 4.5-qt Mixer", s: "Stand mixer, tilt-head", st: "Walmart", c: "Home", sale: 279, usual: 379.99, v: "FAIR", why: "Price varies by colour. Check yours.", src: "Walmart", chk: "27 Nov" },
  { n: "Dyson Supersonic Nural Dryer", s: "Hair dryer, Nural sensors", st: "Costco", c: "Home", sale: 329.99, usual: 429.99, v: "FAIR", why: "Costco membership needed. Online price may differ.", src: "Costco", chk: "27 Nov" },
  { n: "Samsung Galaxy S26 Ultra 256GB", s: "256GB, unlocked", st: "Amazon", c: "Tech", sale: 950, usual: 1400, v: "FAIR", why: "Check for trade-in or activation at checkout.", src: "Amazon", chk: "27 Nov" },
  { n: "Apple AirPods Pro 3", s: "USB-C, ANC, live translation", st: "Walmart", c: "Audio", sale: 149, usual: 249, v: "NEW", why: "Same all-time low as Amazon.", src: "Walmart, via 9to5Toys", chk: "27 Nov" },
  { n: "Apple AirPods Pro 3", s: "USB-C, ANC, live translation", st: "Best Buy", c: "Audio", sale: 149.99, usual: 249, v: "NEW", why: "Doorbuster. Ends 29 Nov.", src: "Best Buy", chk: "27 Nov" },
  { n: "Apple Watch Series 12 42mm GPS", s: "Aluminium, Sport Band S/M", st: "Best Buy", c: "Apple", sale: 299, usual: 399, v: "NEW", why: "Same all-time low as Amazon.", src: "Best Buy", chk: "27 Nov" },
  { n: "Nintendo Switch 2 + Mario Kart World", s: "Bundle with game + 3 months online", st: "Walmart", c: "Gaming", sale: 499.99, usual: 549.99, v: "NEW", why: "Same bundle price as Amazon.", src: "Walmart", chk: "27 Nov" },
  { n: "Nintendo Switch 2 + Mario Kart World", s: "Bundle with game + 3 months online", st: "Target", c: "Gaming", sale: 499.99, usual: 549.99, v: "NEW", why: "Same bundle price as Amazon.", src: "Target", chk: "27 Nov" },
  { n: "Apple MacBook Air 13-inch M5", s: "16GB RAM, 512GB SSD", st: "Best Buy", c: "Apple", sale: 999, usual: 1299, v: "NEW", why: "Same $999 as Amazon on Black Friday.", src: "Best Buy, checked 27 Nov", chk: "29 Nov" },
  { n: "Dyson Airwrap i.d. Multi-Styler", s: "Multi-styler with attachments", st: "Costco", c: "Home", sale: 499.99, usual: 649.99, v: "STRONG", why: "Costco Round 2 price.", src: "Costco", chk: "27 Nov" },
  { n: "LEGO Volvo L120 Wheel Loader", s: "Technic electric loader", st: "LEGO.com", c: "Toys", sale: 71.99, usual: 119.99, v: "STRONG", why: "40% off at LEGO.com.", src: "LEGO.com", chk: "27 Nov" },
  { n: "LEGO Flower Arrangement", s: "Botanicals set", st: "LEGO.com", c: "Toys", sale: 76.99, usual: 109.99, v: "FAIR", why: "30% off at LEGO.com.", src: "LEGO.com", chk: "27 Nov" },
  { n: "Hisense 98-inch QD5 TV", s: "98-inch, QLED, 4K", st: "Costco", c: "TV", sale: 999, usual: 1099, v: "WEAK", why: "List $2,499 was never paid. Street was about $1,099, so the real saving is $100, not $1,500.", src: "Costco", chk: "27 Nov" },
  { n: "Apple AirPods Pro 3", s: "USB-C, ANC + $50 gift card", st: "Apple Store", c: "Audio", sale: 249, usual: 249, v: "WEAK", why: "Full price plus a $50 gift card, not a price cut. Amazon at $149 in cash saves $50 more.", src: "Apple Store", chk: "27 Nov" },
  { n: "Apple Watch SE 3 40mm GPS", s: "Aluminium, Sport Band", st: "Walmart", c: "Apple", sale: 179, usual: 249, v: "NEW", why: "Same all-time low as Amazon.", src: "Walmart", chk: "27 Nov" },
];
