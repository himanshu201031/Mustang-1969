export const carData = {
    hero: {
        title: "1969 MUSTANG",
        subtitle: "THE LEGEND REBORN",
        description: "The year the Pony Car grew up. More muscle, more aggressive, and undeniably iconic. A revolution in metal and motion.",
    },
    history: {
        title: "A NEW BREED",
        text1: "1969 marked a major turning point for the Ford Mustang. The body was widened and lengthened, giving it a more aggressive, muscular stance that commanded respect on every boulevard.",
        text2: "This was the birth year of legends: The Boss 302, the Mach 1, and the Boss 429. It wasn't just a sports car anymore; it was a dominator on the track and the street, redefining American performance.",
    },
    engineering: {
        title: "VINTAGE SOUL, RAW POWER",
        description: "Every bolt, every gear, every piston was designed for one thing: Glory. The 1969 Mustang featured advanced suspension for its time and the most powerful engines Ford had ever put in a production car.",
        stats: [
            { label: "CHASSIS", value: "Reinforced Unibody" },
            { label: "BRAKES", value: "Power Front Discs" },
            { label: "STEERING", value: "Recirculating Ball" },
            { label: "FUEL SYSTEM", value: "4-Barrel Holley" }
        ]
    },
    gallery: [
        { src: "/img/1.jpg", caption: "The Stance" },
        { src: "/img/2.jpg", caption: "The Detail" },
        { src: "/img/3.jpg", caption: "The Legend" },
        { src: "/img/4.jpg", caption: "The Speed" },
        { src: "/img/5.jpg", caption: "The Power" },
        { src: "/img/6.jpg", caption: "The Future" }
    ],
    models: [
        {
            id: "boss-302",
            name: "Boss 302",
            tagline: "The Trans-Am Terror",
            image: "/img/4.jpg",
            specs: { horsepower: "290 HP", engine: "302 V8", zeroSixty: "6.9s" },
            desc: "Built to conquer the Trans-Am racing series. High-revving, balanced, and legendary. This was Ford's answer to the Z/28 Camaro, featuring a unique 'Cleveland' head on a 'Windsor' block.",
        },
        {
            id: "mach-1",
            name: "Mach 1",
            tagline: "Street Performance",
            image: "/img/5.jpg",
            specs: { horsepower: "335 HP", engine: "428 CJ", zeroSixty: "5.7s" },
            desc: "The ultimate street fighter. Shaker hood, matte black hood treatment, and serious power. It offered high-back bucket seats, teakwood grain trim, and the legendary competition suspension.",
        },
        {
            id: "boss-429",
            name: "Boss 429",
            tagline: "NASCAR Homologation",
            image: "/img/6.jpg",
            specs: { horsepower: "375 HP", engine: "429 V8", zeroSixty: "5.3s" },
            desc: "Ford's NASCAR engine shoehorned into a Mustang. The rarest and arguably meanest of them all. Only 859 were produced in 1969, each hand-built at Kar Kraft.",
        },
        {
            id: "shelby-gt500",
            name: "Shelby GT500",
            tagline: "Carroll's Final Touch",
            image: "/img/1.jpg",
            specs: { horsepower: "335 HP", engine: "428 Cobra Jet", zeroSixty: "6.0s" },
            desc: "Luxurious performance combined with Carroll Shelby's racing pedigree. The 1969 Shelby featured a completely unique front-end design with more air scoops than any other car on the road.",
        },
        {
            id: "gt",
            name: "GT Hardtop",
            tagline: "Classic Touring",
            image: "/img/2.jpg",
            specs: { horsepower: "250 HP", engine: "351 V8", zeroSixty: "7.5s" },
            desc: "The refined grand tourer. Perfect for cruising Route 66 in style. It shared the aggressive 1969 styling but focused on a more comfortable, yet still powerful, driving experience.",
        },
    ]
};
