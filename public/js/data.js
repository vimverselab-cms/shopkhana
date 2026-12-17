/* Shopkhana catalog — shared by index.html and product.html */
window.PRODUCTS = [
  {
    id:'p1', title:'Aurel ANC Headphones', brand:'Aurel', cat:'electron', price:4850, old:6900,
    rating:4.7, reviews:218, badge:'-30%', claimed:78, stock:12,
    img:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
    desc:'Over-ear headphones with adaptive noise cancelling and a 40-hour battery. Tuned for commutes, open-plan desks and long calls.',
    highlights:['Adaptive ANC with two transparency levels','40 hours playback, 5-minute quick charge','Replaceable earpads and a two-year warranty'],
    specs:{Driver:'40 mm dynamic', Battery:'40 hrs, USB-C', Weight:'268 g', Connectivity:'Bluetooth 5.3, 3.5 mm', 'In the box':'Case, USB-C cable, audio cable'},
    days:2
  },
  {
    id:'p2', title:'Nordgreen Field Watch', brand:'Nordgreen', cat:'fashion', price:8900, old:null,
    rating:4.8, reviews:96, badge:'New', stock:8,
    img:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
    desc:'A 38 mm field watch with a brushed steel case and a quiet Japanese movement. Small enough to wear every day, legible at a glance.',
    highlights:['38 mm brushed steel case','Japanese quartz movement','Interchangeable 20 mm straps'],
    specs:{Case:'38 mm brushed steel', Movement:'Japanese quartz', 'Water resistance':'5 ATM', Strap:'Vegetable-tanned leather', Warranty:'2 years'},
    colors:[{name:'Tan leather', hex:'#B98A5A'},{name:'Black leather', hex:'#1F1F1F'}],
    days:2
  },
  {
    id:'p3', title:'Pace Runner Sneakers', brand:'Pace', cat:'fashion', price:3450, old:4800,
    rating:4.6, reviews:342, badge:'Bestseller', claimed:64, stock:23,
    img:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    desc:'Lightweight daily runners with a breathable knit upper and a foam midsole that holds up on concrete pavements.',
    highlights:['Breathable engineered knit','Responsive EVA foam midsole','Rubber outsole with 4 mm lugs'],
    specs:{Upper:'Engineered knit', Midsole:'EVA foam', Weight:'245 g (UK 8)', Drop:'8 mm', Sizes:'UK 6 to 12'},
    colors:[{name:'Signal red', hex:'#C6392C'},{name:'Chalk', hex:'#EDE6D8'},{name:'Ink', hex:'#232B26'}],
    days:3
  },
  {
    id:'p4', title:'Retina Instant Camera', brand:'Retina', cat:'electron', price:12500, old:14200,
    rating:4.9, reviews:74, badge:'-12%', stock:6,
    img:'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=900&q=80',
    desc:'A compact instant camera with a glass lens and automatic exposure. Prints in about 90 seconds, with the colours slightly off in the best way.',
    highlights:['Glass 60 mm lens','Automatic exposure and flash','Uses standard i-Type film'],
    specs:{Lens:'60 mm glass', Film:'i-Type instant', Flash:'Built-in, auto', Battery:'USB-C rechargeable', Weight:'460 g'},
    days:2
  },
  {
    id:'p5', title:'Solstice Sunglasses', brand:'Solstice', cat:'fashion', price:1890, old:2600,
    rating:4.4, reviews:187, badge:null, stock:31,
    img:'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&q=80',
    desc:'Polarised acetate frames with a warm tortoise finish. Cuts glare without dulling colour, which matters in Dhaka traffic.',
    highlights:['Polarised CR-39 lenses','Hand-finished acetate frame','UV400 protection'],
    specs:{Frame:'Italian acetate', Lens:'Polarised CR-39', Protection:'UV400', Width:'142 mm', Case:'Hard case included'},
    colors:[{name:'Tortoise', hex:'#8B5A2B'},{name:'Black', hex:'#1A1A1A'}],
    days:2
  },
  {
    id:'p6', title:'Keeper Canvas Backpack', brand:'Keeper', cat:'fashion', price:2340, old:3100,
    rating:4.7, reviews:411, badge:'Bestseller', stock:19,
    img:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80',
    desc:'An 18-litre canvas pack with a padded laptop sleeve and a waxed base. Built for daily commutes and the occasional overnight bus.',
    highlights:['Fits a 15-inch laptop','Water-resistant waxed base','Two-way brass zips'],
    specs:{Capacity:'18 L', Fabric:'18 oz canvas', Laptop:'Up to 15 inch', Weight:'780 g', Warranty:'Lifetime hardware'},
    colors:[{name:'Olive', hex:'#5A6247'},{name:'Charcoal', hex:'#33383A'}],
    days:2
  },
  {
    id:'p7', title:'Haven Lounge Chair', brand:'Haven', cat:'home', price:18900, old:24500,
    rating:4.8, reviews:63, badge:null, stock:4,
    img:'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=80',
    desc:'A low lounge chair with a solid oak frame and a linen-blend seat. Delivered assembled, and we take the packaging with us.',
    highlights:['Solid oak frame, oiled finish','Removable linen-blend cover','Free assembly in Dhaka and Chattogram'],
    specs:{Frame:'Solid oak', Upholstery:'Linen blend', Dimensions:'72 × 78 × 74 cm', 'Seat height':'38 cm', Assembly:'Included'},
    colors:[{name:'Oat linen', hex:'#D7C7AC'},{name:'Forest', hex:'#41523F'}],
    days:5
  },
  {
    id:'p8', title:'Lumen Eau de Parfum 50ml', brand:'Lumen', cat:'beauty', price:4200, old:5600,
    rating:4.6, reviews:152, badge:'-25%', claimed:88, stock:9,
    img:'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=80',
    desc:'Bergamot, cedar and a dry amber base. Sits close to the skin for around six hours, which makes it an easy office scent.',
    highlights:['50 ml eau de parfum','Notes: bergamot, cedar, amber','Alcohol-free formula'],
    specs:{Volume:'50 ml', Concentration:'Eau de parfum', Notes:'Bergamot, cedar, amber', Longevity:'5 to 6 hours', 'Made in':'France'},
    days:2
  },
  {
    id:'p9', title:'Orbit Mini Speaker', brand:'Orbit', cat:'electron', price:3190, old:null,
    rating:4.5, reviews:264, badge:null, stock:27,
    img:'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=80',
    desc:'A palm-sized speaker with a surprisingly full low end and 12 hours of battery. Splash resistant, so it can live in the kitchen.',
    highlights:['12-hour battery','IPX5 splash resistance','Pair two for stereo'],
    specs:{Output:'10 W', Battery:'12 hrs', 'Water resistance':'IPX5', Connection:'Bluetooth 5.2', Weight:'310 g'},
    days:2
  },
  {
    id:'p10', title:'Aero 14-inch Ultrabook', brand:'Aero', cat:'electron', price:78900, old:89000,
    rating:4.8, reviews:51, badge:null, stock:5,
    img:'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
    desc:'A 14-inch aluminium laptop with a 2.8K display and all-day battery. Stays quiet under normal load, including video calls.',
    highlights:['2.8K 90 Hz display','16 GB RAM, 512 GB SSD','16-hour rated battery'],
    specs:{Display:'14 inch 2.8K 90 Hz', Processor:'8-core', Memory:'16 GB', Storage:'512 GB SSD', Weight:'1.25 kg'},
    days:3
  },
  {
    id:'p11', title:'Trace Smartwatch S2', brand:'Trace', cat:'electron', price:5670, old:7200,
    rating:4.5, reviews:309, badge:'-21%', stock:16,
    img:'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=900&q=80',
    desc:'A 42 mm smartwatch with a bright AMOLED screen, seven-day battery and sleep tracking that is actually readable.',
    highlights:['AMOLED always-on display','Seven-day battery life','5 ATM water resistance'],
    specs:{Display:'1.4 inch AMOLED', Battery:'7 days', 'Water resistance':'5 ATM', Sensors:'HR, SpO2, GPS', Strap:'22 mm quick release'},
    days:2
  },
  {
    id:'p12', title:'Dewdrop Hydrating Serum', brand:'Dewdrop', cat:'beauty', price:1450, old:1850,
    rating:4.7, reviews:528, badge:'Bestseller', stock:42,
    img:'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=80',
    desc:'A fragrance-free hyaluronic serum that layers well under sunscreen. 30 ml pump bottle, about eight weeks of daily use.',
    highlights:['Three weights of hyaluronic acid','Fragrance and alcohol free','Suitable for sensitive skin'],
    specs:{Volume:'30 ml', 'Key actives':'Hyaluronic acid, panthenol', 'Skin type':'All, including sensitive', Texture:'Light gel', 'Made in':'Korea'},
    days:2
  },
  {
    id:'p13', title:'Everyday Heavy Tee', brand:'Karigar', cat:'fashion', price:790, old:1150,
    rating:4.3, reviews:892, badge:null, stock:64,
    img:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
    desc:'A 240 gsm cotton tee with a boxy cut and a collar that keeps its shape after a season of washing.',
    highlights:['240 gsm combed cotton','Pre-shrunk, boxy fit','Reinforced neck rib'],
    specs:{Fabric:'100% combed cotton', Weight:'240 gsm', Fit:'Boxy, regular length', Sizes:'S to XXL', Care:'Machine wash cold'},
    colors:[{name:'Bone', hex:'#E8E0CF'},{name:'Olive', hex:'#6B6F4E'},{name:'Ink', hex:'#20241F'}],
    days:2
  },
  {
    id:'p14', title:'Cove Knit Sweater', brand:'Cove', cat:'fashion', price:2890, old:3600,
    rating:4.6, reviews:143, badge:'New', stock:14,
    img:'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=80',
    desc:'A mid-weight lambswool blend with a relaxed shoulder and ribbed cuffs. Warm enough for a Dhaka winter evening.',
    highlights:['Lambswool and nylon blend','Relaxed shoulder, ribbed trim','Holds shape after washing'],
    specs:{Fabric:'70% lambswool, 30% nylon', Weight:'Mid-weight', Fit:'Relaxed', Sizes:'S to XL', Care:'Hand wash'},
    colors:[{name:'Oat', hex:'#D8C9AE'},{name:'Moss', hex:'#5C6550'}],
    days:3
  },
  {
    id:'p15', title:'Brass Table Lamp', brand:'Rong', cat:'home', price:3750, old:null,
    rating:4.8, reviews:87, badge:'Only 4 left', claimed:93, stock:4,
    img:'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80',
    desc:'A solid brass lamp with a linen shade and an inline dimmer. Warms up a desk without throwing glare on the screen.',
    highlights:['Solid brass base, unlacquered','Linen shade, warm 2700K bulb','Inline dimmer switch'],
    specs:{Material:'Solid brass, linen', Height:'42 cm', Bulb:'E27, 2700K included', Cable:'1.8 m braided', Switch:'Inline dimmer'},
    days:2
  },
  {
    id:'p16', title:'Clay Mug, set of 2', brand:'Mati', cat:'home', price:1120, old:1500,
    rating:4.5, reviews:236, badge:null, stock:38,
    img:'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=80',
    desc:'Two stoneware mugs thrown in small batches, with a matte glaze outside and a glossy lip. Each pair varies slightly.',
    highlights:['Set of two, 300 ml each','Dishwasher and microwave safe','Slight variation between pieces'],
    specs:{Material:'Stoneware', Capacity:'300 ml each', Pieces:'2', Care:'Dishwasher safe', Origin:'Handmade in Bagerhat'},
    days:2
  },
  {
    id:'p17', title:'Cork Mechanical Keyboard', brand:'Cork', cat:'electron', price:6400, old:null,
    rating:4.9, reviews:178, badge:'New', stock:11,
    img:'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80',
    desc:'A 75% mechanical keyboard with lubed linear switches and a cork wrist rest. Quiet enough for a shared office.',
    highlights:['Hot-swappable linear switches','75% layout, PBT keycaps','Cork wrist rest included'],
    specs:{Layout:'75%', Switches:'Hot-swap linear', Keycaps:'PBT, dye-sublimated', Connection:'USB-C, Bluetooth', Weight:'820 g'},
    days:2
  },
  {
    id:'p18', title:'Canvas Weekend Tote', brand:'Keeper', cat:'fashion', price:1980, old:null,
    rating:4.4, reviews:122, badge:null, stock:21,
    img:'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80',
    desc:'A wide-mouth tote with a zip top and an interior pocket. Fits a weekend of clothes and still slides under an airplane seat.',
    highlights:['Zip top with leather pull','Interior zip pocket','Fits under an airplane seat'],
    specs:{Capacity:'24 L', Fabric:'18 oz canvas', Handles:'Leather, 60 cm', Closure:'Brass zip', Weight:'640 g'},
    days:3
  },
  {
    id:'p19', title:'Terrace Planter, medium', brand:'Bagan', cat:'home', price:940, old:1280,
    rating:4.6, reviews:74, badge:null, stock:33,
    img:'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=80',
    desc:'A frost-safe terracotta planter with a drainage plate. Ages into a pale patina if you leave it out on the terrace.',
    highlights:['Unglazed terracotta','Drainage hole and saucer','Frost resistant to -10°C'],
    specs:{Material:'Terracotta', Diameter:'28 cm', Height:'24 cm', Drainage:'Hole with saucer', Use:'Indoor and outdoor'},
    days:3
  },
  {
    id:'p20', title:'Mono Coffee, 500g', brand:'Mono', cat:'home', price:1050, old:null,
    rating:4.8, reviews:641, badge:'Bestseller', stock:56,
    img:'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
    desc:'A washed Arabica from the Chittagong Hill Tracts, roasted medium for filter and moka pot. Roasted to order every Monday.',
    highlights:['Washed Arabica, medium roast','Roasted to order every Monday','Notes: cocoa, orange peel, jaggery'],
    specs:{Weight:'500 g', Origin:'Chittagong Hill Tracts', Process:'Washed', Roast:'Medium', 'Best for':'Filter, moka pot'},
    days:2
  },
  {
    id:'p21', title:'Paperbound Classics, 3 vols', brand:'Adarsha', cat:'home', price:2150, old:2600,
    rating:4.7, reviews:38, badge:null, stock:12,
    img:'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=80',
    desc:'Three cloth-bound classics with sewn bindings and readable type. The printed slipcase keeps them together on the shelf.',
    highlights:['Sewn bindings, cloth boards','Acid-free paper','Printed slipcase'],
    specs:{Volumes:'3', Binding:'Cloth, sewn', Pages:'412 total', Language:'English', Publisher:'Adarsha'},
    days:3
  },
  {
    id:'p22', title:'Studio Arc Lamp', brand:'Rong', cat:'home', price:4300, old:5400,
    rating:4.6, reviews:92, badge:null, stock:7,
    img:'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80',
    desc:'A tall arc lamp that leans over a sofa or a desk. Matte black steel with a weighted marble base.',
    highlights:['Matte powder-coated steel','Weighted marble base','Foot switch on the cable'],
    specs:{Material:'Steel, marble base', Height:'168 cm', Reach:'82 cm', Bulb:'E27, 3000K included', Cable:'2.2 m'},
    days:4
  },
  {
    id:'p23', title:'Linen Wide-Leg Trousers', brand:'Cove', cat:'fashion', price:2690, old:3400,
    rating:4.5, reviews:165, badge:null, stock:18,
    img:'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80',
    desc:'Washed linen trousers with a high waist and a wide, straight leg. Soft from the first wear, not after five washes.',
    highlights:['100% washed linen','High waist, elastic back','Two deep side pockets'],
    specs:{Fabric:'100% linen', Fit:'Wide leg, high waist', Inseam:'78 cm', Sizes:'XS to XL', Care:'Machine wash cold'},
    colors:[{name:'Sand', hex:'#CBB89A'},{name:'White', hex:'#F2EDE2'},{name:'Black', hex:'#232323'}],
    days:3
  },
  {
    id:'p24', title:'Cloud Fleece Hoodie', brand:'Pace', cat:'fashion', price:2450, old:3200,
    rating:4.7, reviews:388, badge:'-23%', claimed:71, stock:22,
    img:'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80',
    desc:'A brushed-back fleece hoodie with a heavy body and a double-layer hood. The inside stays soft after washing.',
    highlights:['420 gsm brushed fleece','Double-layer hood','Ribbed cuffs and hem'],
    specs:{Fabric:'Cotton-rich fleece', Weight:'420 gsm', Fit:'Relaxed', Sizes:'S to XXL', Care:'Machine wash cold'},
    colors:[{name:'Stone', hex:'#B9B4A6'},{name:'Forest', hex:'#3E4C3B'},{name:'Ink', hex:'#20242A'}],
    days:2
  },
  {
    id:'p25', title:'Heritage Gold Watch', brand:'Nordgreen', cat:'fashion', price:15900, old:19500,
    rating:4.9, reviews:42, badge:null, stock:3,
    img:'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=80',
    desc:'A 40 mm dress watch with a gold-plated case, sapphire crystal and a hand-wound movement. Thin enough to sit under a cuff.',
    highlights:['Sapphire crystal','Hand-wound mechanical movement','Gold-plated 40 mm case'],
    specs:{Case:'40 mm, gold plated', Movement:'Hand-wound mechanical', Crystal:'Sapphire', 'Water resistance':'3 ATM', Strap:'Alligator grain leather'},
    days:2
  }
];

window.TESTIMONIALS = [
  {
    quote: '“I stopped comparing prices on five other sites. Shopkhana tells me what is actually in stock, and it arrives when they say it will.”',
    name: 'Farhana Rahman', role: 'Style editor, Dhaka', orders: 24,
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80'
  },
  {
    quote: '“The packaging alone tells you someone thought about it. My chair came assembled, and they took the boxes away with them.”',
    name: 'Imran Hossain', role: 'Architect, Chattogram', orders: 11,
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80'
  },
  {
    quote: '“I sell ceramics, so I am picky about how things are packed. Nothing has arrived chipped in two years of ordering.”',
    name: 'Nabila Karim', role: 'Ceramicist, Sylhet', orders: 18,
    img: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=800&q=80'
  }
];

window.CATEGORY_LABELS = {
  electron: 'Electronics',
  fashion: 'Fashion',
  home: 'Home & living',
  beauty: 'Beauty & care'
};
