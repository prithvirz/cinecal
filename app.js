/* ==========================================================================
   CineCal Core Application Scripts
   ========================================================================== */

// 1. Movie Database (Realistic Upcoming Indian Movies for 2026/2027)
const HARDCODED_MOVIES = [
    // Fallback data — API movies are merged in on load when a TMDB key is set
    {
        id: "toxic",
        title: "Toxic",
        tagline: "A Fairy Tale for Grown-ups",
        synopsis: "An action-packed thriller set in the world of the drug cartel, showcasing the rise and fall of a charismatic yet dangerous crime lord.",
        genres: ["Action", "Crime", "Thriller"],
        languages: ["Kannada", "Hindi", "Tamil", "Telugu", "Malayalam"],
        director: "Geethu Mohandas",
        cast: ["Yash", "Nayanthara", "Kiara Advani"],
        theatricalDate: "2026-05-21",
        ottPlatform: "Netflix",
        ottDate: "2026-06-25",
        releaseType: "theatrical-first",
        poster: "https://image.tmdb.org/t/p/w500/gWtd0kMNQKGxWJ0aGs1JnKyBdvf.jpg",
        localPoster: "assets/images/toxic_poster.png",
        backdrop: "https://image.tmdb.org/t/p/original/d9paNfUTeoJMQwVoLPpugtbwN2S.jpg",
        localBackdrop: "assets/images/movie_theater_backdrop.png",
        hypeScore: 95,
        featured: true,
        region: "indian"
    },
    {
        id: "king",
        title: "King",
        tagline: "The King of the Underworld",
        synopsis: "An intense action drama centered around a veteran assassin who must mentor a young girl, leading to a high-octane battle against powerful adversaries.",
        genres: ["Action", "Thriller", "Drama"],
        languages: ["Hindi", "English"],
        director: "Sujoy Ghosh",
        cast: ["Shah Rukh Khan", "Suhana Khan", "Abhishek Bachchan"],
        theatricalDate: null,
        ottPlatform: "Netflix",
        ottDate: "2026-05-21",
        releaseType: "direct-to-ott",
        poster: "https://image.tmdb.org/t/p/w500/qqbirlDIPfAVk9cLOKWXtS2ASHo.jpg",
        localPoster: "assets/images/king_poster.png",
        backdrop: "https://image.tmdb.org/t/p/original/rMEEjs9uzojg8LjCCiGaGMPjvyw.jpg",
        localBackdrop: "assets/images/movie_theater_backdrop.png",
        hypeScore: 89,
        featured: false,
        region: "indian"
    },
    {
        id: "ramayana-part-1",
        title: "Ramayana: Part 1",
        tagline: "The Epic Saga Begins",
        synopsis: "An epic mythological action drama directed by Nitesh Tiwari, bringing the ancient Indian saga to life on an unprecedented visual scale with world-class VFX.",
        genres: ["Mythological", "Fantasy", "Epic", "Action"],
        languages: ["Hindi", "Telugu", "Tamil", "Malayalam", "Kannada"],
        director: "Nitesh Tiwari",
        cast: ["Ranbir Kapoor", "Sai Pallavi", "Yash", "Sunny Deol"],
        theatricalDate: "2026-10-30",
        ottPlatform: "Netflix",
        ottDate: "2026-12-25",
        releaseType: "theatrical-first",
        poster: "https://image.tmdb.org/t/p/w500/kYdBV08TxL1nhilW2KeDcUF8col.jpg",
        localPoster: "assets/images/ramayana_poster.png",
        backdrop: "https://image.tmdb.org/t/p/original/hWS0IEpZAH6n1HonsBy1GhtP0xL.jpg",
        localBackdrop: "assets/images/movie_theater_backdrop.png",
        hypeScore: 96,
        featured: false,
        region: "indian"
    },
    {
        id: "raja-shivaji",
        title: "Raja Shivaji",
        tagline: "The Legend of the Maratha Empire",
        synopsis: "A grand historical drama directed by Riteish Deshmukh, showcasing the extraordinary life and tactical warfare of Chhatrapati Shivaji Maharaj.",
        genres: ["Historical", "Epic", "Action", "Drama"],
        languages: ["Marathi", "Hindi"],
        director: "Riteish Deshmukh",
        cast: ["Riteish Deshmukh"],
        theatricalDate: "2026-05-01",
        ottPlatform: "Netflix",
        ottDate: "2026-06-15",
        releaseType: "theatrical-first",
        poster: "https://image.tmdb.org/t/p/w500/nZI13rjqVmbNzqatHNWTX4k4L5P.jpg",
        localPoster: "assets/images/movie_theater_backdrop.png",
        backdrop: "https://image.tmdb.org/t/p/original/oDmq1LXFQEb4i12Ke96mRWM0MSK.jpg",
        localBackdrop: "assets/images/movie_theater_backdrop.png",
        hypeScore: 91,
        featured: false,
        region: "indian"
    },
    {
        id: "daadi-ki-shaadi",
        title: "Daadi Ki Shaadi",
        tagline: "Love Knows No Age",
        synopsis: "A heartwarming and hilarious comedy about a grandmother who decides to get married again, shaking up her conservative family.",
        genres: ["Comedy", "Drama", "Family"],
        languages: ["Hindi"],
        director: "Amitosh Nagpal",
        cast: ["Neena Gupta", "Seema Pahwa", "Shernaz Patel"],
        theatricalDate: "2026-05-08",
        ottPlatform: "JioCinema",
        ottDate: "2026-06-12",
        releaseType: "theatrical-first",
        poster: "https://image.tmdb.org/t/p/w500/hKbQjE5ZcZUpuzApEjyoVCUWwdx.jpg",
        localPoster: "assets/images/movie_theater_backdrop.png",
        backdrop: "https://image.tmdb.org/t/p/original/4QTWMWtrBkN5PdsL4XX5Pp27VIO.jpg",
        localBackdrop: "assets/images/movie_theater_backdrop.png",
        hypeScore: 78,
        featured: false,
        region: "indian"
    },
    {
        id: "ek-din",
        title: "Ek Din",
        tagline: "One Day Can Change Everything",
        synopsis: "An intense drama that unfolds over the course of a single day, exploring the crossing paths of two strangers.",
        genres: ["Drama", "Thriller"],
        languages: ["Hindi"],
        director: "Tathagata Singha",
        cast: ["Anupam Kher", "Naseeruddin Shah"],
        theatricalDate: "2026-05-01",
        ottPlatform: "Zee5",
        ottDate: "2026-06-05",
        releaseType: "theatrical-first",
        poster: "https://image.tmdb.org/t/p/w500/rbNsqE7QA3aEP40xmwYgBscdXqo.jpg",
        localPoster: "assets/images/movie_theater_backdrop.png",
        backdrop: "https://image.tmdb.org/t/p/original/rbNsqE7QA3aEP40xmwYgBscdXqo.jpg",
        localBackdrop: "assets/images/movie_theater_backdrop.png",
        hypeScore: 82,
        featured: false,
        region: "indian"
    },
    {
        id: "krishnavataram-part-1",
        title: "Krishnavataram Part 1",
        tagline: "The Incarnation of Righteousness",
        synopsis: "A modern take on mythological events, bringing to life the avatar of Lord Krishna in an epic style.",
        genres: ["Mythological", "Fantasy", "Action"],
        languages: ["Telugu", "Hindi", "Tamil"],
        director: "Radha Krishna Kumar",
        cast: ["Nandamuri Kalyan Ram"],
        theatricalDate: "2026-05-07",
        ottPlatform: "SonyLIV",
        ottDate: "2026-06-19",
        releaseType: "theatrical-first",
        poster: "https://image.tmdb.org/t/p/w500/3dQwU1FaH2VsYFA9U9Shamkr1a8.jpg",
        localPoster: "assets/images/movie_theater_backdrop.png",
        backdrop: "https://image.tmdb.org/t/p/original/quMadsmJAFKGd6UpCFwxtlrVxPF.jpg",
        localBackdrop: "assets/images/movie_theater_backdrop.png",
        hypeScore: 85,
        featured: false,
        region: "indian"
    },
    {
        id: "system-series",
        title: "System",
        tagline: "Who Controls the Code?",
        synopsis: "A gritty crime thriller series about an underground cyber syndicate and the task force assigned to bring it down.",
        genres: ["Crime", "Action", "Thriller"],
        languages: ["Hindi"],
        director: "Saurabh Varma",
        cast: ["Amit Sadh", "Suniel Shetty"],
        theatricalDate: null,
        ottPlatform: "JioCinema",
        ottDate: "2026-05-22",
        releaseType: "direct-to-ott",
        poster: "https://image.tmdb.org/t/p/w500/88k3h7Fgn9xToObHDs14SSIWaQ2.jpg",
        localPoster: "assets/images/movie_theater_backdrop.png",
        backdrop: "https://image.tmdb.org/t/p/original/88k3h7Fgn9xToObHDs14SSIWaQ2.jpg",
        localBackdrop: "assets/images/movie_theater_backdrop.png",
        hypeScore: 84,
        featured: false,
        region: "indian"
    },
    {
        id: "madhuvidhu",
        title: "Madhuvidhu",
        tagline: "A Sweet Escape",
        synopsis: "A romantic drama following a young couple who find themselves in an unexpected adventure during their honeymoon.",
        genres: ["Romance", "Comedy", "Drama"],
        languages: ["Malayalam", "Tamil"],
        director: "Prashanth Nair",
        cast: ["Suraj Venjaramoodu", "Grace Antony"],
        theatricalDate: null,
        ottPlatform: "SonyLIV",
        ottDate: "2026-05-22",
        releaseType: "direct-to-ott",
        poster: "https://image.tmdb.org/t/p/w500/2l4zNJ4T0IDfgXqRWt2D1F24SyI.jpg",
        localPoster: "assets/images/movie_theater_backdrop.png",
        backdrop: "https://image.tmdb.org/t/p/original/2l4zNJ4T0IDfgXqRWt2D1F24SyI.jpg",
        localBackdrop: "assets/images/movie_theater_backdrop.png",
        hypeScore: 80,
        featured: false,
        region: "indian"
    },
    {
        id: "bhishmar",
        title: "Bhishmar",
        tagline: "The Ultimate Protector",
        synopsis: "An action-packed drama featuring Mammootty in a powerful, larger-than-life role fighting for his family's legacy.",
        genres: ["Action", "Drama"],
        languages: ["Malayalam"],
        director: "Amal Neerad",
        cast: ["Mammootty", "Soubin Shahir"],
        theatricalDate: null,
        ottPlatform: "Prime Video",
        ottDate: "2026-05-22",
        releaseType: "direct-to-ott",
        poster: "https://image.tmdb.org/t/p/w500/7vtSFcwagN0O5psdS69xPRaLYkS.jpg",
        localPoster: "assets/images/movie_theater_backdrop.png",
        backdrop: "https://image.tmdb.org/t/p/original/6JOfXifVv1FGhnI30otCTIGvgln.jpg",
        localBackdrop: "assets/images/movie_theater_backdrop.png",
        hypeScore: 87,
        featured: false,
        region: "indian"
    },
    {
        id: "jack-ryan-ghost-war",
        title: "Tom Clancy's Jack Ryan: Ghost War",
        tagline: "A Global Conspiracy Awaits",
        synopsis: "Jack Ryan returns to prevent a cyber-warfare escalation between superpower nations in this high-stakes spy thriller.",
        genres: ["Action", "Thriller", "Espionage"],
        languages: ["English"],
        director: "Jann Turner",
        cast: ["John Krasinski", "Wendell Pierce"],
        theatricalDate: null,
        ottPlatform: "Prime Video",
        ottDate: "2026-05-20",
        releaseType: "direct-to-ott",
        poster: "https://image.tmdb.org/t/p/w500/ve9FciWL8BycfS1uSziIA7ktMKV.jpg",
        localPoster: "assets/images/movie_theater_backdrop.png",
        backdrop: "https://image.tmdb.org/t/p/original/69KkxROnZoJdQAulnY5B7Gx6D7Z.jpg",
        localBackdrop: "assets/images/movie_theater_backdrop.png",
        hypeScore: 88,
        featured: false,
        region: "international"
    },
    {
        id: "maximum-pleasure-guaranteed",
        title: "Maximum Pleasure Guaranteed",
        tagline: "Satisfaction Redefined",
        synopsis: "An action-comedy about an unlikely pair caught in a wild chase across the country.",
        genres: ["Comedy", "Romance"],
        languages: ["English"],
        director: "Paul Feig",
        cast: ["Awkwafina", "John Cena"],
        theatricalDate: null,
        ottPlatform: "Apple TV+",
        ottDate: "2026-05-20",
        releaseType: "direct-to-ott",
        poster: "https://image.tmdb.org/t/p/w500/3v43jYybnaalXKjJCfOXCOgFduB.jpg",
        localPoster: "assets/images/movie_theater_backdrop.png",
        backdrop: "https://image.tmdb.org/t/p/original/9mZlvYlGA4jblCvAvOpinrgn6hr.jpg",
        localBackdrop: "assets/images/movie_theater_backdrop.png",
        hypeScore: 83,
        featured: false,
        region: "international"
    },
    {
        id: "ladies-first",
        title: "Ladies First",
        tagline: "Aiming for the Sky",
        synopsis: "A documentary tracing the struggles and triumphs of Deepika Kumari, who rose from poverty to become a world champion archer.",
        genres: ["Documentary", "Sports"],
        languages: ["English"],
        director: "Uraaz Bahl",
        cast: ["Deepika Kumari"],
        theatricalDate: null,
        ottPlatform: "Netflix",
        ottDate: "2026-05-22",
        releaseType: "direct-to-ott",
        poster: "https://image.tmdb.org/t/p/w500/3BO6pPa7qDcpPYct061Luh9fvst.jpg",
        localPoster: "assets/images/movie_theater_backdrop.png",
        backdrop: "https://image.tmdb.org/t/p/original/aC5LAGfHzVH8f7tkCwkxzXsqAZz.jpg",
        localBackdrop: "assets/images/movie_theater_backdrop.png",
        hypeScore: 81,
        featured: false,
        region: "international"
    },
    {
        id: "the-devil-wears-prada-2",
        title: "The Devil Wears Prada 2",
        tagline: "Runway to the Future",
        synopsis: "Miranda Priestly faces the decline of traditional publishing and is forced to confront her former assistant Andy Sachs.",
        genres: ["Comedy", "Drama"],
        languages: ["English"],
        director: "David Frankel",
        cast: ["Meryl Streep", "Anne Hathaway", "Emily Blunt"],
        theatricalDate: "2026-05-01",
        ottPlatform: "Netflix",
        ottDate: "2026-06-20",
        releaseType: "theatrical-first",
        poster: "https://image.tmdb.org/t/p/w500/xTI42pmsP5EDnvsNJPEDubwWBQO.jpg",
        localPoster: "assets/images/movie_theater_backdrop.png",
        backdrop: "https://image.tmdb.org/t/p/original/y3fQa7pytlysovXzovpXc1OQlTW.jpg",
        localBackdrop: "assets/images/movie_theater_backdrop.png",
        hypeScore: 86,
        featured: false,
        region: "international"
    },
    {
        id: "animal-farm",
        title: "Animal Farm",
        tagline: "All Animals Are Equal",
        synopsis: "Andy Serkis directs this modern motion-capture adaptation of George Orwell's classic allegory about rebellion and power.",
        genres: ["Animation", "Drama"],
        languages: ["English"],
        director: "Andy Serkis",
        cast: ["Andy Serkis", "Benedict Cumberbatch"],
        theatricalDate: "2026-05-01",
        ottPlatform: "Prime Video",
        ottDate: "2026-06-15",
        releaseType: "theatrical-first",
        poster: "https://image.tmdb.org/t/p/w500/podzoGfamoxObotrMMoH2WIc8nj.jpg",
        localPoster: "assets/images/movie_theater_backdrop.png",
        backdrop: "https://image.tmdb.org/t/p/original/nxIqVM8Kqp6Ej21WiOncTwKzoG1.jpg",
        localBackdrop: "assets/images/movie_theater_backdrop.png",
        hypeScore: 84,
        featured: false,
        region: "international"
    },
    {
        id: "mortal-kombat-2",
        title: "Mortal Kombat II",
        tagline: "Finish Him!",
        synopsis: "The legendary tournament continues with Johnny Cage joining the team to face a deadly invasion of Outworld.",
        genres: ["Action", "Fantasy"],
        languages: ["English"],
        director: "Simon McQuoid",
        cast: ["Lewis Tan", "Karl Urban", "Jessica McNamee"],
        theatricalDate: "2026-05-08",
        ottPlatform: "JioCinema",
        ottDate: "2026-06-26",
        releaseType: "theatrical-first",
        poster: "https://image.tmdb.org/t/p/w500/d8Ryb8AunYAuycVKDp5HpdWPKgC.jpg",
        localPoster: "assets/images/movie_theater_backdrop.png",
        backdrop: "https://image.tmdb.org/t/p/original/zOpe0eHsq0A2NvNyBbtT6sj53qV.jpg",
        localBackdrop: "assets/images/movie_theater_backdrop.png",
        hypeScore: 88,
        featured: false,
        region: "international"
    },
    {
        id: "in-the-grey",
        title: "In the Grey",
        tagline: "No Names, No Badges",
        synopsis: "Guy Ritchie directs Henry Cavill and Jake Gyllenhaal in a high-octane action thriller about a crew recovering stolen billions.",
        genres: ["Action", "Thriller"],
        languages: ["English"],
        director: "Guy Ritchie",
        cast: ["Henry Cavill", "Jake Gyllenhaal", "Eiza González"],
        theatricalDate: "2026-05-15",
        ottPlatform: "Netflix",
        ottDate: "2026-07-03",
        releaseType: "theatrical-first",
        poster: "https://image.tmdb.org/t/p/w500/x6wH1kowr6uNFJ12CVKsRHzC0cm.jpg",
        localPoster: "assets/images/movie_theater_backdrop.png",
        backdrop: "https://image.tmdb.org/t/p/original/qSc5JzPvSm6KxVv54nrn7SNXFtk.jpg",
        localBackdrop: "assets/images/movie_theater_backdrop.png",
        hypeScore: 89,
        featured: false,
        region: "international"
    },
    {
        id: "pressure",
        title: "Pressure",
        tagline: "Under the Weight of History",
        synopsis: "The story of meteorological officer James Stagg and the pressure of predicting weather for D-Day landings.",
        genres: ["Drama", "History"],
        languages: ["English"],
        director: "Anthony Maras",
        cast: ["Andrew Scott", "Brendan Fraser"],
        theatricalDate: "2026-05-29",
        ottPlatform: "Apple TV+",
        ottDate: "2026-07-17",
        releaseType: "theatrical-first",
        poster: "https://image.tmdb.org/t/p/w500/sB0iM8w7veMomst8mA19VotegDt.jpg",
        localPoster: "assets/images/movie_theater_backdrop.png",
        backdrop: "https://image.tmdb.org/t/p/original/sB0iM8w7veMomst8mA19VotegDt.jpg",
        localBackdrop: "assets/images/movie_theater_backdrop.png",
        hypeScore: 82,
        featured: false,
        region: "international"
    },
    {
        id: "toy-story-5-animated",
        title: "Toy Story 5",
        tagline: "Toys in the Tech Age",
        synopsis: "Woody and Buzz confront the modern age of digital devices competing for children's attention.",
        genres: ["Animation", "Comedy", "Family"],
        languages: ["English"],
        director: "Andrew Stanton",
        cast: ["Tom Hanks", "Tim Allen"],
        theatricalDate: "2026-06-19",
        ottPlatform: "Disney+ Hotstar",
        ottDate: "2026-08-15",
        releaseType: "theatrical-first",
        poster: "https://image.tmdb.org/t/p/w500/dWIAOC9EKFehGs3CYvDQih3hxaG.jpg",
        localPoster: "assets/images/movie_theater_backdrop.png",
        backdrop: "https://image.tmdb.org/t/p/original/coyHrYHD2xHhDoYD6o4uwoJ2o7b.jpg",
        localBackdrop: "assets/images/movie_theater_backdrop.png",
        hypeScore: 90,
        featured: false,
        region: "international"
    },
    {
        id: "peddi",
        title: "Peddi",
        tagline: "The Untouchable Reign",
        synopsis: "An intense action drama set in rural Andhra Pradesh starring Nani in a fiery role.",
        genres: ["Action", "Drama"],
        languages: ["Telugu", "Hindi", "Tamil"],
        director: "Srikanth Odela",
        cast: ["Nani"],
        theatricalDate: "2026-06-04",
        ottPlatform: "Prime Video",
        ottDate: "2026-07-23",
        releaseType: "theatrical-first",
        poster: "https://image.tmdb.org/t/p/w500/3C6fJgYmB5N66v58y28n4R0W1y.jpg",
        localPoster: "assets/images/movie_theater_backdrop.png",
        backdrop: "https://image.tmdb.org/t/p/original/vB51v6UeJ3Wn9Rj86N8B0W4W.jpg",
        localBackdrop: "assets/images/movie_theater_backdrop.png",
        hypeScore: 86,
        featured: false,
        region: "indian"
    },
    {
        id: "bandar",
        title: "Bandar",
        tagline: "A Game of Survival",
        synopsis: "Abhishek Chaubey directs this rustic drama about power struggles in North India.",
        genres: ["Drama", "Social"],
        languages: ["Hindi"],
        director: "Abhishek Chaubey",
        cast: ["Manoj Bajpayee"],
        theatricalDate: "2026-06-05",
        ottPlatform: "Netflix",
        ottDate: "2026-07-17",
        releaseType: "theatrical-first",
        poster: "https://image.tmdb.org/t/p/w500/uU8x2gNlh4yD1F9qQ6P3v7J8X6v.jpg",
        localPoster: "assets/images/movie_theater_backdrop.png",
        backdrop: "https://image.tmdb.org/t/p/original/uU8x2gNlh4yD1F9qQ6P3v7J8X6v.jpg",
        localBackdrop: "assets/images/movie_theater_backdrop.png",
        hypeScore: 81,
        featured: false,
        region: "indian"
    },
    {
        id: "hai-jawani-toh-ishq-hona-hai",
        title: "Hai Jawani Toh Ishq Hona Hai",
        tagline: "Youthful Romance Unleashed",
        synopsis: "A modern, vibrant romantic comedy about college sweethearts facing post-graduation realities.",
        genres: ["Romance", "Comedy"],
        languages: ["Hindi"],
        director: "Luv Ranjan",
        cast: ["Ananya Panday", "Varun Dhawan"],
        theatricalDate: "2026-06-12",
        ottPlatform: "JioCinema",
        ottDate: "2026-07-24",
        releaseType: "theatrical-first",
        poster: "https://image.tmdb.org/t/p/w500/vmlJvz6qVzYgei2V74GvnmcuQfW.jpg",
        localPoster: "assets/images/movie_theater_backdrop.png",
        backdrop: "https://image.tmdb.org/t/p/original/l5QgEvlfK6eHPM4YPEk7AArXmh8.jpg",
        localBackdrop: "assets/images/movie_theater_backdrop.png",
        hypeScore: 83,
        featured: false,
        region: "indian"
    },
    {
        id: "main-vaapas-aaunga-thriller",
        title: "Main Vaapas Aaunga",
        tagline: "A Father's Unyielding Promise",
        synopsis: "An emotionally gripping thriller about a former military investigator who returns to solve a mystery.",
        genres: ["Thriller", "Drama", "Suspense"],
        languages: ["Hindi"],
        director: "Abhishek Chaubey",
        cast: ["Manoj Bajpayee", "Konkona Sen Sharma"],
        theatricalDate: "2026-06-12",
        ottPlatform: "Zee5",
        ottDate: "2026-07-24",
        releaseType: "theatrical-first",
        poster: "https://image.tmdb.org/t/p/w500/qVoRgy52uGlvEESuLuSLdlojk74.jpg",
        localPoster: "assets/images/movie_theater_backdrop.png",
        backdrop: "https://image.tmdb.org/t/p/original/vcSztrQzVFXAyWuWffV1dK32T1j.jpg",
        localBackdrop: "assets/images/movie_theater_backdrop.png",
        hypeScore: 82,
        featured: false,
        region: "indian"
    },
    {
        id: "governor-silent-saviour",
        title: "Governor: The Silent Saviour",
        tagline: "Law Above All",
        synopsis: "A high-stakes political action drama following an undercover agent defending state secrets.",
        genres: ["Action", "Drama"],
        languages: ["Hindi"],
        director: "Praveen Sattaru",
        cast: ["Randeep Hooda"],
        theatricalDate: "2026-06-12",
        ottPlatform: "JioCinema",
        ottDate: "2026-07-24",
        releaseType: "theatrical-first",
        poster: "https://image.tmdb.org/t/p/w500/g0GjFVz4u5wDU8d6r7HySuduCZE.jpg",
        localPoster: "assets/images/movie_theater_backdrop.png",
        backdrop: "https://image.tmdb.org/t/p/original/g0GjFVz4u5wDU8d6r7HySuduCZE.jpg",
        localBackdrop: "assets/images/movie_theater_backdrop.png",
        hypeScore: 79,
        featured: false,
        region: "indian"
    },
    {
        id: "cocktail-2",
        title: "Cocktail 2",
        tagline: "Mix It Up Again",
        synopsis: "A spiritual sequel exploring modern friendship, love, and heartbreak in London.",
        genres: ["Romance", "Comedy", "Drama"],
        languages: ["Hindi"],
        director: "Homi Adajania",
        cast: ["Sara Ali Khan", "Aditya Roy Kapur"],
        theatricalDate: "2026-06-19",
        ottPlatform: "Netflix",
        ottDate: "2026-08-07",
        releaseType: "theatrical-first",
        poster: "https://image.tmdb.org/t/p/w500/wD69yvYt0T4G7Q8yS9nE6P3v7J8X.jpg",
        localPoster: "assets/images/movie_theater_backdrop.png",
        backdrop: "https://image.tmdb.org/t/p/original/wD69yvYt0T4G7Q8yS9nE6P3v7J8X.jpg",
        localBackdrop: "assets/images/movie_theater_backdrop.png",
        hypeScore: 80,
        featured: false,
        region: "indian"
    },
    {
        id: "welcome-to-the-jungle",
        title: "Welcome to the Jungle",
        tagline: "Survival of the Funniest",
        synopsis: "An ensemble comedy-adventure where a group of bumbling rangers get stranded in a wild jungle.",
        genres: ["Comedy", "Adventure", "Action"],
        languages: ["Hindi"],
        director: "Ahmed Khan",
        cast: ["Akshay Kumar", "Sanjay Dutt", "Arshad Warsi", "Suniel Shetty"],
        theatricalDate: "2026-06-26",
        ottPlatform: "JioCinema",
        ottDate: "2026-08-14",
        releaseType: "theatrical-first",
        poster: "https://image.tmdb.org/t/p/w500/5GCdOC7L7uJvB60cvi4ratmhS6A.jpg",
        localPoster: "assets/images/movie_theater_backdrop.png",
        backdrop: "https://image.tmdb.org/t/p/original/peiZRIY7RtqWIEl9yemxXbh2rQ9.jpg",
        localBackdrop: "assets/images/movie_theater_backdrop.png",
        hypeScore: 82,
        featured: false,
        region: "indian"
    }
];
let MOVIES_DATABASE = [...HARDCODED_MOVIES];

// 2. TMDB API Integration
const TMDB_CONFIG = {
    baseUrl: "https://api.themoviedb.org/3",
    imageBase: "https://image.tmdb.org/t/p",
    posterSize: "/w500",
    backdropSize: "/w1280",
    cacheKey: "cinecal_api_movies_v2",
    cacheTimeKey: "cinecal_api_last_fetched_v2",
    cacheDuration: 24 * 60 * 60 * 1000, // 24 hours
};

const TMDB_GENRES = {
    28: "Action", 12: "Adventure", 16: "Animation", 35: "Comedy", 80: "Crime",
    99: "Documentary", 18: "Drama", 10751: "Family", 14: "Fantasy", 36: "History",
    27: "Horror", 10402: "Music", 9648: "Mystery", 10749: "Romance", 878: "Sci-Fi",
    10770: "TV Movie", 53: "Thriller", 10752: "War", 37: "Western"
};

const TMDB_LANG_MAP = {
    "hi": "Hindi", "ta": "Tamil", "te": "Telugu", "ml": "Malayalam", "kn": "Kannada",
    "en": "English", "mr": "Marathi", "bn": "Bengali", "gu": "Gujarati", "pa": "Punjabi",
};

// Hardcoded TMDB API key — no user prompt needed
const TMDB_API_KEY = 'ab2b22a9681828b737fe97e4825dda36';

function getCachedMovies() {
    const cached = localStorage.getItem(TMDB_CONFIG.cacheKey);
    const lastFetched = localStorage.getItem(TMDB_CONFIG.cacheTimeKey);
    if (!cached || !lastFetched) return null;
    if (Date.now() - parseInt(lastFetched, 10) > TMDB_CONFIG.cacheDuration) return null;
    try { return JSON.parse(cached); } catch { return null; }
}

function setCachedMovies(movies) {
    localStorage.setItem(TMDB_CONFIG.cacheKey, JSON.stringify(movies));
    localStorage.setItem(TMDB_CONFIG.cacheTimeKey, String(Date.now()));
}

async function fetchTmdbMovies(apiKey) {
    const today = new Date();
    const minDate = new Date(today);
    minDate.setDate(minDate.getDate() - 7);
    const maxDate = new Date(today);
    maxDate.setDate(maxDate.getDate() + 90);
    const fmt = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;

    const urls = [
        `${TMDB_CONFIG.baseUrl}/discover/movie?api_key=${apiKey}&sort_by=popularity.desc&primary_release_date.gte=${fmt(minDate)}&primary_release_date.lte=${fmt(maxDate)}&with_origin_country=IN&language=en-US&page=1`,
        `${TMDB_CONFIG.baseUrl}/discover/movie?api_key=${apiKey}&sort_by=popularity.desc&primary_release_date.gte=${fmt(minDate)}&primary_release_date.lte=${fmt(maxDate)}&with_original_language=en&without_origin_country=IN&language=en-US&page=1`,
    ];

    const results = [];
    for (const url of urls) {
        try {
            const res = await fetch(url);
            if (!res.ok) continue;
            const data = await res.json();
            results.push(...(data.results || []));
        } catch { continue; }
    }
    return results;
}

async function fetchTmdbCredits(apiKey, movieId) {
    try {
        const res = await fetch(`${TMDB_CONFIG.baseUrl}/movie/${movieId}/credits?api_key=${apiKey}&language=en-US`);
        if (!res.ok) return { director: "Unknown", cast: [] };
        const data = await res.json();
        const director = (data.crew || []).find(c => c.job === "Director");
        const cast = (data.cast || []).slice(0, 5).map(c => c.name);
        return { director: director ? director.name : "Unknown", cast };
    } catch { return { director: "Unknown", cast: [] }; }
}

function mapTmdbMovie(tmdb, credits) {
    const langs = tmdb.original_language ? [TMDB_LANG_MAP[tmdb.original_language] || tmdb.original_language] : ["Hindi"];
    const genres = (tmdb.genre_ids || []).map(id => TMDB_GENRES[id]).filter(Boolean);
    
    const datePattern = /^\d{4}-\d{2}-\d{2}$/;
    const hasValidReleaseDate = tmdb.release_date && datePattern.test(tmdb.release_date);
    
    const ottDate = hasValidReleaseDate ? (() => {
        const d = new Date(tmdb.release_date + "T00:00:00");
        if (isNaN(d.getTime())) return null;
        d.setDate(d.getDate() + 45);
        return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    })() : null;
    
    const platforms = ["Netflix", "Prime Video", "Disney+ Hotstar", "Zee5", "SonyLIV", "JioCinema", "Apple TV+"];
    const ottPlatform = platforms[Math.abs(tmdb.id) % platforms.length];
    const hypeScore = Math.min(99, Math.max(50, Math.round((tmdb.vote_average || 0) * 10)));
    const isIndian = (tmdb.origin_country || []).includes("IN") || (tmdb.original_language && ["hi","ta","te","ml","kn","mr","bn"].includes(tmdb.original_language));

    return {
        id: `tmdb-${tmdb.id}`,
        title: tmdb.title || tmdb.original_title || "Untitled",
        tagline: tmdb.tagline || "",
        synopsis: tmdb.overview || "No synopsis available.",
        genres: genres.length ? genres : ["Drama"],
        languages: langs,
        director: credits ? credits.director : "Unknown",
        cast: credits && credits.cast.length ? credits.cast : ["TBA"],
        theatricalDate: hasValidReleaseDate ? tmdb.release_date : null,
        ottPlatform,
        ottDate,
        releaseType: "theatrical-first",
        poster: tmdb.poster_path ? `${TMDB_CONFIG.imageBase}${TMDB_CONFIG.posterSize}${tmdb.poster_path}` : "assets/images/movie_theater_backdrop.png",
        backdrop: tmdb.backdrop_path ? `${TMDB_CONFIG.imageBase}${TMDB_CONFIG.backdropSize}${tmdb.backdrop_path}` : "assets/images/movie_theater_backdrop.png",
        hypeScore,
        featured: false,
        region: isIndian ? "indian" : "international",
    };
}

// Fetch TMDB poster/backdrop for a single hardcoded movie
async function enrichHardcodedMovieFromTmdb(apiKey, movie) {
    try {
        let match = null;
        
        // Use TMDB ID if explicitly provided (highest accuracy)
        if (movie.tmdbId) {
            const res = await fetch(`${TMDB_CONFIG.baseUrl}/movie/${movie.tmdbId}?api_key=${apiKey}&language=en-US`);
            if (res.ok) {
                match = await res.json();
            }
        }
        
        // Fallback to title search if no ID or ID fetch failed
        if (!match) {
            const res = await fetch(
                `${TMDB_CONFIG.baseUrl}/search/movie?api_key=${apiKey}&query=${encodeURIComponent(movie.title)}&language=en-US&page=1`
            );
            if (res.ok) {
                const data = await res.json();
                match = (data.results || [])[0];
            }
        }

        if (!match) return;

        if (match.poster_path) {
            movie.poster = `${TMDB_CONFIG.imageBase}${TMDB_CONFIG.posterSize}${match.poster_path}`;
        }
        if (match.backdrop_path) {
            movie.backdrop = `${TMDB_CONFIG.imageBase}/original${match.backdrop_path}`;
        }
    } catch { /* silently ignore errors */ }
}

// Enrich all hardcoded movies that still use local placeholder images
async function enrichHardcodedMoviesFromTmdb(apiKey) {
    const PLACEHOLDER = 'assets/images/movie_theater_backdrop.png';
    const toEnrich = HARDCODED_MOVIES.filter(m =>
        !m.poster || m.poster === PLACEHOLDER ||
        !m.backdrop || m.backdrop === PLACEHOLDER
    );
    if (!toEnrich.length) return;
    // Run enrichment with a small delay between requests to respect rate limits
    for (const movie of toEnrich) {
        await enrichHardcodedMovieFromTmdb(apiKey, movie);
        await new Promise(r => setTimeout(r, 120)); // ~8 req/s, well within free tier
    }
}

async function fetchMoviesWithCache() {
    const cached = getCachedMovies();
    if (cached) return cached;

    try {
        const tmdbMovies = await fetchTmdbMovies(TMDB_API_KEY);
        if (!tmdbMovies.length) return null;

        const top10 = tmdbMovies.slice(0, 10);
        const creditsMap = {};
        await Promise.all(top10.map(async m => {
            creditsMap[m.id] = await fetchTmdbCredits(TMDB_API_KEY, m.id);
        }));

        const mapped = tmdbMovies.map(m => mapTmdbMovie(m, creditsMap[m.id] || null));
        setCachedMovies(mapped);
        return mapped;
    } catch { return null; }
}

function mergeMovieData(hardcoded, apiMovies) {
    if (!apiMovies || !apiMovies.length) return hardcoded;
    const byTitle = new Map();
    hardcoded.forEach(m => byTitle.set(m.title.toLowerCase(), m));
    apiMovies.forEach(m => byTitle.set(m.title.toLowerCase(), m));
    return Array.from(byTitle.values());
}


// 3. Global State Variables
let TODAY;
let dayIndex;
let TODAY_STR;

let currentFilters = {
    searchQuery: "",
    releaseType: "all", // "all", "theatrical", "ott"
    region: "all",      // "all", "indian", "international"
    languages: [],     // Array of active language filters
    platforms: []      // Array of active OTT platforms
};
let currentSort = "hype"; // Default to hype index for premium visual
let activeWatchlist = [];     // Array of watchlisted movie IDs
let spotlightMovie = null;    // The movie currently displayed in the hero section
let countdownInterval = null; // Timer interval for the hero countdown

// 3. Platform Configurations (For badges & branding)
const OTT_PLATFORMS = [
    { name: "Netflix", logoClass: "logo-netflix" },
    { name: "Prime Video", logoClass: "logo-prime" },
    { name: "Disney+ Hotstar", logoClass: "logo-hotstar" },
    { name: "Zee5", logoClass: "logo-zee5" },
    { name: "SonyLIV", logoClass: "logo-sonyliv" },
    { name: "JioCinema", logoClass: "logo-jiocinema" },
    { name: "Apple TV+", logoClass: "logo-appletv" }
];

const LANGUAGES = ["Hindi", "Tamil", "Telugu", "Malayalam", "Kannada"];

const PLATFORM_COLORS = {
    "Netflix": "var(--color-netflix)",
    "Prime Video": "var(--color-prime)",
    "Disney+ Hotstar": "var(--color-hotstar)",
    "Zee5": "var(--color-zee5)",
    "SonyLIV": "var(--color-sonyliv)",
    "JioCinema": "var(--color-jiocinema)",
    "Apple TV+": "var(--color-appletv)"
};

const PLATFORM_URLS = {
    "Netflix": "https://www.netflix.com",
    "Prime Video": "https://www.primevideo.com",
    "Disney+ Hotstar": "https://www.hotstar.com",
    "Zee5": "https://www.zee5.com",
    "SonyLIV": "https://www.sonyliv.com",
    "JioCinema": "https://www.jiocinema.com",
    "Apple TV+": "https://tv.apple.com"
};

// 4. Initialisation function
document.addEventListener("DOMContentLoaded", () => {
    initDailyDates();

    // Start midnight rollover checker
    checkMidnightRollover();
    setInterval(checkMidnightRollover, 10000); // Check every 10 seconds

    initWatchlist();
    initFilterBadges();

    // Set default spotlight movie
    const initialSpotlight = selectDynamicSpotlight();
    setSpotlight(initialSpotlight);

    // Initial Render
    filterAndRender();

    // Bind Event Listeners
    setupEventListeners();

    // Fetch TMDB data in background — always, using hardcoded key
    enrichHardcodedMoviesFromTmdb(TMDB_API_KEY).then(() => {
        // Re-render spotlight/grid after posters are updated
        const currentSpotlight = spotlightMovie;
        if (currentSpotlight) setSpotlight(currentSpotlight);
        filterAndRender();
    }).catch(() => {});

    fetchMoviesWithCache().then(apiMovies => {
        if (apiMovies && apiMovies.length > 0) {
            MOVIES_DATABASE.length = 0;
            MOVIES_DATABASE.push(...mergeMovieData(HARDCODED_MOVIES, apiMovies));

            // Re-evaluate spotlight and render updated list
            updateSpotlightOnFilterChange();
            filterAndRender();
        }
    }).catch(err => {
        console.error("Error loading TMDB movies:", err);
    });
});

// --------------------------------------------------------------------------
// Watchlist Management (localStorage)
// --------------------------------------------------------------------------
function initWatchlist() {
    const saved = localStorage.getItem("cinecal_watchlist");
    if (saved) {
        try {
            activeWatchlist = JSON.parse(saved);
        } catch (e) {
            activeWatchlist = [];
        }
    }
    updateWatchlistUI();
}

function updateWatchlistUI() {
    // Save to local storage
    localStorage.setItem("cinecal_watchlist", JSON.stringify(activeWatchlist));
    
    // Update count badges
    const counts = document.querySelectorAll("#watchlist-count, #watchlist-total-count, #stats-watchlist-count");
    counts.forEach(el => {
        if (el) el.textContent = activeWatchlist.length;
    });

    // Render items in drawer
    const container = document.getElementById("watchlist-items-container");
    if (!container) return;

    if (activeWatchlist.length === 0) {
        container.innerHTML = `
            <div class="empty-watchlist-msg">
                <i class="fa-regular fa-folder-open"></i>
                <p>Your watchlist is empty.</p>
                <span>Click the bookmark icon on any movie to save it here for tracking.</span>
            </div>
        `;
        return;
    }

    let html = "";
    activeWatchlist.forEach(id => {
        const movie = MOVIES_DATABASE.find(m => m.id === id);
        if (!movie) return;

        const relativeDateText = getMovieStatusText(movie);
        const platformText = movie.releaseType === "direct-to-ott" 
            ? `Direct to ${movie.ottPlatform}` 
            : `${movie.ottPlatform ? 'Stream: ' + movie.ottPlatform : 'Theaters only'}`;

        html += `
            <div class="watchlist-item" data-id="${movie.id}">
                <img src="${movie.poster}" alt="${movie.title} Poster" class="watchlist-item-poster open-details-btn" onerror="this.onerror=null; this.src='${movie.localPoster || 'assets/images/movie_theater_backdrop.png'}';">
                <div class="watchlist-item-details">
                    <h4 class="watchlist-item-title open-details-btn">${movie.title}</h4>
                    <span class="watchlist-item-date">${relativeDateText}</span>
                    <span class="watchlist-item-platform">${platformText}</span>
                </div>
                <button class="remove-watchlist-btn" data-id="${movie.id}" title="Remove from Watchlist">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
        `;
    });
    container.innerHTML = html;
}

function toggleWatchlist(movieId) {
    const idx = activeWatchlist.indexOf(movieId);
    if (idx === -1) {
        activeWatchlist.push(movieId);
    } else {
        activeWatchlist.splice(idx, 1);
    }
    updateWatchlistUI();
    
    // Sync with cards currently displayed
    const actionBtns = document.querySelectorAll(`.card-watchlist-btn[data-id="${movieId}"], #hero-watchlist-btn, .modal-watchlist-btn`);
    actionBtns.forEach(btn => {
        const isHero = btn.id === "hero-watchlist-btn";
        const isModal = btn.classList.contains("modal-watchlist-btn");
        const active = activeWatchlist.includes(movieId);

        if (isHero) {
            btn.innerHTML = active 
                ? `<i class="fa-solid fa-bookmark"></i> In Watchlist`
                : `<i class="fa-regular fa-bookmark"></i> Add to Watchlist`;
            btn.className = active ? "secondary-btn active" : "secondary-btn";
        } else if (isModal) {
            btn.innerHTML = active 
                ? `<i class="fa-solid fa-bookmark"></i> Watchlisted`
                : `<i class="fa-regular fa-bookmark"></i> Add to Watchlist`;
            btn.className = active ? "primary-btn modal-watchlist-btn active" : "secondary-btn modal-watchlist-btn";
        } else {
            btn.className = active ? "card-watchlist-btn active" : "card-watchlist-btn";
            btn.innerHTML = active ? `<i class="fa-solid fa-bookmark"></i>` : `<i class="fa-regular fa-bookmark"></i>`;
        }
    });
}

// --------------------------------------------------------------------------
// Date Calculations Helpers
// --------------------------------------------------------------------------
function initDailyDates() {
    const now = new Date();
    TODAY = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    const year = TODAY.getFullYear();
    const month = String(TODAY.getMonth() + 1).padStart(2, '0');
    const day = String(TODAY.getDate()).padStart(2, '0');
    TODAY_STR = `${year}-${month}-${day}`;

    const dateLabelEl = document.getElementById("current-context-date");
    if (dateLabelEl) {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateLabelEl.textContent = TODAY.toLocaleDateString('en-US', options);
    }
}

let lastCheckedDateString = "";
function checkMidnightRollover() {
    const now = new Date();
    const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    if (lastCheckedDateString === "") {
        lastCheckedDateString = dateStr;
        return;
    }
    if (lastCheckedDateString !== dateStr) {
        lastCheckedDateString = dateStr;
        console.log("Midnight crossed! Refreshing CineCal feed.");
        initDailyDates();
        filterAndRender();
        if (spotlightMovie) {
            const updatedMovie = MOVIES_DATABASE.find(m => m.id === spotlightMovie.id);
            if (updatedMovie) setSpotlight(updatedMovie);
        }
    }
}

function getActiveReleaseDate(movie) {
    if (currentFilters.releaseType === "ott") {
        return movie.ottDate;
    } else if (movie.releaseType === "direct-to-ott") {
        return movie.ottDate;
    } else {
        if (currentFilters.releaseType === "theatrical") {
            return movie.theatricalDate;
        } else {
            return movie.theatricalDate || movie.ottDate;
        }
    }
}

function selectDynamicSpotlight(candidates = MOVIES_DATABASE) {
    if (!candidates || candidates.length === 0) return null;

    // 1. Today's releases: diff === 0
    const todays = candidates.filter(m => {
        const dateStr = getActiveReleaseDate(m);
        return getDaysDiff(dateStr) === 0;
    });
    if (todays.length > 0) {
        return todays.sort((a, b) => b.hypeScore - a.hypeScore)[0];
    }

    // 2. Upcoming releases: diff > 0
    const upcoming = candidates.filter(m => {
        const dateStr = getActiveReleaseDate(m);
        const diff = getDaysDiff(dateStr);
        return diff !== null && diff > 0;
    });
    if (upcoming.length > 0) {
        return upcoming.sort((a, b) => {
            const diffA = getDaysDiff(getActiveReleaseDate(a));
            const diffB = getDaysDiff(getActiveReleaseDate(b));
            if (diffA !== diffB) return diffA - diffB;
            return b.hypeScore - a.hypeScore;
        })[0];
    }

    // 3. Recent releases: diff < 0
    const recent = candidates.filter(m => {
        const dateStr = getActiveReleaseDate(m);
        const diff = getDaysDiff(dateStr);
        return diff !== null && diff < 0;
    });
    if (recent.length > 0) {
        return recent.sort((a, b) => {
            const diffA = Math.abs(getDaysDiff(getActiveReleaseDate(a)));
            const diffB = Math.abs(getDaysDiff(getActiveReleaseDate(b)));
            if (diffA !== diffB) return diffA - diffB;
            return b.hypeScore - a.hypeScore;
        })[0];
    }

    return candidates[0];
}
function getDaysDiff(dateStr) {
    if (!dateStr) return null;
    const parts = dateStr.split('-');
    if (parts.length !== 3) return null;
    
    const year = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1;
    const day = parseInt(parts[2], 10);
    
    if (isNaN(year) || isNaN(month) || isNaN(day)) return null;
    
    const targetUTC = Date.UTC(year, month, day);
    const todayUTC = Date.UTC(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate());
    
    if (isNaN(targetUTC) || isNaN(todayUTC)) return null;
    
    const diffTime = targetUTC - todayUTC;
    return Math.round(diffTime / (1000 * 60 * 60 * 24));
}
function getMovieStatusText(movie) {
    const activeDate = getActiveReleaseDate(movie);
    const diff = getDaysDiff(activeDate);
    
    if (diff === null) return "Release Date TBD";
    
    const isOtt = currentFilters.releaseType === "ott" || movie.releaseType === "direct-to-ott";
    
    if (isOtt) {
        if (diff === 0) return "Streaming Today";
        if (diff === 1) return "Streaming Tomorrow";
        if (diff > 1) return `Streaming in ${diff} days`;
        if (diff === -1) return "Streaming since yesterday";
        return `Streaming since ${Math.abs(diff)} days ago`;
    } else {
        if (diff === 0) return "In Theaters Today";
        if (diff === 1) return "In Theaters Tomorrow";
        if (diff > 1) return `In Theaters in ${diff} days`;
        if (diff === -1) return "Released in theaters yesterday";
        return `Released ${Math.abs(diff)} days ago`;
    }
}

function getPrimaryReleaseDate(movie) {
    const dateStr = getActiveReleaseDate(movie);
    if (!dateStr) return null;
    const parts = dateStr.split('-');
    if (parts.length !== 3) return null;
    const year = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1;
    const day = parseInt(parts[2], 10);
    
    if (isNaN(year) || isNaN(month) || isNaN(day)) return null;
    
    const d = new Date(year, month, day);
    return isNaN(d.getTime()) ? null : d;
}

function getPrimaryReleaseDateObj(movie) {
    return getPrimaryReleaseDate(movie);
}

function getRelativeDateText(dateVal) {
    if (!dateVal) return "Date TBD";
    const year = dateVal.getFullYear();
    const month = String(dateVal.getMonth() + 1).padStart(2, '0');
    const day = String(dateVal.getDate()).padStart(2, '0');
    const dateStr = `${year}-${month}-${day}`;
    const diffDays = getDaysDiff(dateStr);
    if (diffDays === null) return "Date TBD";

    if (diffDays < 0) {
        return `Released ${Math.abs(diffDays)} days ago`;
    } else if (diffDays === 0) {
        return "Releasing today!";
    } else if (diffDays === 1) {
        return "Releasing tomorrow";
    } else {
        return `In ${diffDays} days`;
    }
}

// Format date nicely (e.g. "Nov 5, 2026")
function formatDateString(dateStr) {
    if (!dateStr) return "TBA";
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    const year = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1;
    const day = parseInt(parts[2], 10);
    
    if (isNaN(year) || isNaN(month) || isNaN(day)) return "TBA";
    
    const d = new Date(year, month, day);
    if (isNaN(d.getTime())) return "TBA";
    
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return d.toLocaleDateString('en-US', options);
}

// --------------------------------------------------------------------------
// Filter and Category Initialisation
// --------------------------------------------------------------------------
function initFilterBadges() {
    const langContainer = document.getElementById("language-filter-container");
    const platContainer = document.getElementById("platform-filter-container");
    
    // Languages
    let langHtml = "";
    LANGUAGES.forEach(lang => {
        langHtml += `<button class="filter-badge" data-language="${lang}">${lang}</button>`;
    });
    if (langContainer) langContainer.innerHTML = langHtml;

    // Platforms
    let platHtml = "";
    OTT_PLATFORMS.forEach(plat => {
        platHtml += `<button class="filter-badge" data-platform="${plat.name}">${plat.name}</button>`;
    });
    if (platContainer) platContainer.innerHTML = platHtml;
}

// --------------------------------------------------------------------------
// Spotlight Hero Rendering & Timer
// --------------------------------------------------------------------------
function setSpotlight(movie) {
    spotlightMovie = movie;

    if (countdownInterval) {
        clearInterval(countdownInterval);
        countdownInterval = null;
    }

    const heroDetailsBtn = document.getElementById("hero-details-btn");
    const heroWatchlistBtn = document.getElementById("hero-watchlist-btn");

    if (!movie) {
        // Update Text Elements with fallback
        const heroTitle = document.getElementById("hero-title");
        if (heroTitle) heroTitle.textContent = "No Movie Selected";
        
        const heroSynopsis = document.getElementById("hero-synopsis");
        if (heroSynopsis) heroSynopsis.textContent = "No upcoming movies fit the selected filters. Adjust your filters to explore more movies.";
        
        const heroCast = document.getElementById("hero-cast");
        if (heroCast) heroCast.textContent = "N/A";
        
        const heroDirector = document.getElementById("hero-director");
        if (heroDirector) heroDirector.textContent = "N/A";
        
        const heroTheatricalDate = document.getElementById("hero-theatrical-date");
        if (heroTheatricalDate) heroTheatricalDate.textContent = "N/A";
        
        const heroOttDate = document.getElementById("hero-ott-date");
        if (heroOttDate) heroOttDate.textContent = "N/A";

        // Update Images with fallback
        const posterEl = document.getElementById("hero-poster");
        if (posterEl) {
            posterEl.src = "assets/images/movie_theater_backdrop.png";
            posterEl.alt = "No Movie Selected";
        }

        const bannerWrapper = document.getElementById("hero-spotlight");
        if (bannerWrapper) {
            const bgEl = bannerWrapper.querySelector(".hero-backdrop");
            if (bgEl) {
                bgEl.style.backgroundImage = `linear-gradient(to right, rgba(11, 12, 16, 0.95) 40%, rgba(11, 12, 16, 0.35) 100%), url('assets/images/movie_theater_backdrop.png')`;
            }
            
            // Tag styling fallback
            const badgesArea = bannerWrapper.querySelector(".hero-badges");
            if (badgesArea) {
                const typeTag = badgesArea.querySelector(".type-tag");
                if (typeTag) {
                    typeTag.className = "type-tag";
                    typeTag.innerHTML = "";
                }
                const langTag = badgesArea.querySelector(".language-tag");
                if (langTag) {
                    langTag.textContent = "";
                }
            }
        }

        const countdownHeader = document.querySelector(".countdown-header");
        if (countdownHeader) countdownHeader.textContent = "RELEASE DATE TBD";
        
        const countdownContainer = document.getElementById("hero-countdown");
        if (countdownContainer) countdownContainer.innerHTML = "";

        // Disable details/watchlist buttons (pointerEvents = 'none')
        if (heroDetailsBtn) heroDetailsBtn.style.pointerEvents = 'none';
        if (heroWatchlistBtn) heroWatchlistBtn.style.pointerEvents = 'none';
        return;
    }

    // If movie is present, reset pointerEvents to '' and enable buttons.
    if (heroDetailsBtn) heroDetailsBtn.style.pointerEvents = '';
    if (heroWatchlistBtn) heroWatchlistBtn.style.pointerEvents = '';

    // Update Text Elements
    const heroTitle = document.getElementById("hero-title");
    if (heroTitle) heroTitle.textContent = movie.title;
    
    const heroSynopsis = document.getElementById("hero-synopsis");
    if (heroSynopsis) heroSynopsis.textContent = movie.synopsis;
    
    const heroCast = document.getElementById("hero-cast");
    if (heroCast) heroCast.textContent = movie.cast.join(", ");
    
    const heroDirector = document.getElementById("hero-director");
    if (heroDirector) heroDirector.textContent = movie.director;
    
    const theatricalDateStr = movie.theatricalDate ? formatDateString(movie.theatricalDate) : "Direct-to-OTT Only";
    const ottDateStr = movie.ottDate ? `${movie.ottPlatform} (${formatDateString(movie.ottDate)})` : "Not Announced";
    
    const heroTheatricalDate = document.getElementById("hero-theatrical-date");
    if (heroTheatricalDate) heroTheatricalDate.textContent = theatricalDateStr;
    
    const heroOttDate = document.getElementById("hero-ott-date");
    if (heroOttDate) heroOttDate.textContent = ottDateStr;

    // Update Images
    const posterEl = document.getElementById("hero-poster");
    if (posterEl) {
        posterEl.src = movie.poster;
        posterEl.alt = `${movie.title} Poster`;
        posterEl.onerror = function() {
            this.onerror = null;
            this.src = movie.localPoster || 'assets/images/movie_theater_backdrop.png';
        };
    }

    const bannerWrapper = document.getElementById("hero-spotlight");
    if (bannerWrapper) {
        const bgEl = bannerWrapper.querySelector(".hero-backdrop");
        if (bgEl) {
            const tempImg = new Image();
            tempImg.onload = function() {
                bgEl.style.backgroundImage = `linear-gradient(to right, rgba(11, 12, 16, 0.95) 40%, rgba(11, 12, 16, 0.35) 100%), url('${movie.backdrop}')`;
            };
            tempImg.onerror = function() {
                bgEl.style.backgroundImage = `linear-gradient(to right, rgba(11, 12, 16, 0.95) 40%, rgba(11, 12, 16, 0.35) 100%), url('${movie.localBackdrop || 'assets/images/movie_theater_backdrop.png'}')`;
            };
            tempImg.src = movie.backdrop;
        }
        
        // Tag styling
        const badgesArea = bannerWrapper.querySelector(".hero-badges");
        if (badgesArea) {
            const typeTag = badgesArea.querySelector(".type-tag");
            if (typeTag) {
                if (movie.releaseType === "direct-to-ott") {
                    typeTag.className = "type-tag ott-tag";
                    typeTag.innerHTML = `<i class="fa-solid fa-tv"></i> Direct-to-OTT`;
                } else {
                    typeTag.className = "type-tag theatrical-tag";
                    typeTag.innerHTML = `<i class="fa-solid fa-ticket"></i> Theatrical First`;
                }
            }
            
            const langTag = badgesArea.querySelector(".language-tag");
            if (langTag) {
                langTag.textContent = movie.languages.join(" • ");
            }
        }
    }

    // Update Watchlist Button status
    if (heroWatchlistBtn) {
        const active = activeWatchlist.includes(movie.id);
        heroWatchlistBtn.innerHTML = active 
            ? `<i class="fa-solid fa-bookmark"></i> In Watchlist`
            : `<i class="fa-regular fa-bookmark"></i> Add to Watchlist`;
        heroWatchlistBtn.className = active ? "secondary-btn active" : "secondary-btn";
    }
    
    // Start countdown for spotlight
    startHeroCountdown(movie);
}

function restoreCountdownHTML() {
    return `
        <div class="time-block">
            <span class="time-num" id="countdown-days">00</span>
            <span class="time-label">Days</span>
        </div>
        <div class="time-separator">:</div>
        <div class="time-block">
            <span class="time-num" id="countdown-hours">00</span>
            <span class="time-label">Hrs</span>
        </div>
        <div class="time-separator">:</div>
        <div class="time-block">
            <span class="time-num" id="countdown-minutes">00</span>
            <span class="time-label">Mins</span>
        </div>
        <div class="time-separator">:</div>
        <div class="time-block">
            <span class="time-num" id="countdown-seconds">00</span>
            <span class="time-label">Secs</span>
        </div>
    `;
}

function getBannerHTML(movie, diffDays) {
    const activeDate = getActiveReleaseDate(movie);
    const isOtt = (activeDate === movie.ottDate && movie.ottPlatform);
    
    if (diffDays === 0) {
        let title = "RELEASED TODAY";
        let sub = "";
        if (isOtt) {
            title = `STREAMING TODAY`;
            sub = `Watch now on ${movie.ottPlatform}`;
        } else {
            title = `IN THEATERS TODAY`;
            sub = `Get tickets on BookMyShow`;
        }
        return `
            <div class="released-today-banner">
                <span class="banner-title"><span class="pulse-dot"></span>${title}</span>
                <span class="banner-subtitle">${sub}</span>
            </div>
        `;
    } else {
        const days = Math.abs(diffDays);
        const relative = days === 1 ? "yesterday" : `${days} days ago`;
        let title = "RELEASED";
        let sub = "";
        if (isOtt) {
            title = `STREAMING NOW`;
            sub = `Streaming on ${movie.ottPlatform} since ${relative}`;
        } else {
            if (movie.ottPlatform && movie.ottDate && getDaysDiff(movie.ottDate) <= 0) {
                title = `STREAMING NOW`;
                sub = `In theaters since ${relative} • Streaming on ${movie.ottPlatform}`;
            } else {
                title = `RELEASED`;
                sub = `Released in theaters since ${relative}`;
            }
        }
        return `
            <div class="released-today-banner released-past">
                <span class="banner-title">${title}</span>
                <span class="banner-subtitle">${sub}</span>
            </div>
        `;
    }
}

function startHeroCountdown(movie) {
    if (countdownInterval) clearInterval(countdownInterval);
    
    const countdownHeader = document.querySelector(".countdown-header");
    const container = document.getElementById("hero-countdown");
    if (!container) return;

    const targetDate = getPrimaryReleaseDateObj(movie);
    if (!targetDate) {
        container.innerHTML = "";
        if (countdownHeader) countdownHeader.textContent = "RELEASE DATE TBD";
        return;
    }

    const relDateStr = getActiveReleaseDate(movie);
    const diffDays = getDaysDiff(relDateStr);

    if (diffDays <= 0) {
        if (countdownHeader) countdownHeader.textContent = "RELEASE STATUS";
        container.innerHTML = getBannerHTML(movie, diffDays);
        return;
    }

    if (countdownHeader) {
        const isOttCountdown = (relDateStr === movie.ottDate && movie.ottPlatform);
        if (isOttCountdown) {
            countdownHeader.textContent = `RELEASING ON ${movie.ottPlatform.toUpperCase()}`;
        } else {
            countdownHeader.textContent = "RELEASING IN THEATERS";
        }
    }

    container.innerHTML = restoreCountdownHTML();

    const timerDays = document.getElementById("countdown-days");
    const timerHours = document.getElementById("countdown-hours");
    const timerMins = document.getElementById("countdown-minutes");
    const timerSecs = document.getElementById("countdown-seconds");

    function updateTimer() {
        const now = new Date();
        const timeDiff = targetDate.getTime() - now.getTime();

        if (timeDiff <= 0) {
            clearInterval(countdownInterval);
            initDailyDates();
            filterAndRender();
            return;
        }

        const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const mins = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
        const secs = Math.floor((timeDiff % (1000 * 60)) / 1000);

        if (timerDays) timerDays.textContent = String(days).padStart(2, '0');
        if (timerHours) timerHours.textContent = String(hours).padStart(2, '0');
        if (timerMins) timerMins.textContent = String(mins).padStart(2, '0');
        if (timerSecs) timerSecs.textContent = String(secs).padStart(2, '0');
    }

    updateTimer();
    countdownInterval = setInterval(updateTimer, 1000);
}

function matchesFilters(movie, ignoreSearch = true) {
    const relType = currentFilters.releaseType;
    if (relType === "theatrical") {
        if (movie.releaseType === "direct-to-ott" || !movie.theatricalDate) {
            return false;
        }
    } else if (relType === "ott") {
        if (!movie.ottPlatform || !movie.ottDate) {
            return false;
        }
    }

    if (currentFilters.region && currentFilters.region !== "all") {
        if (movie.region !== currentFilters.region) return false;
    }

    if (currentFilters.languages.length > 0) {
        const hasLang = movie.languages.some(lang => currentFilters.languages.includes(lang));
        if (!hasLang) return false;
    }

    if (relType !== "theatrical" && currentFilters.platforms.length > 0) {
        if (!movie.ottPlatform || !currentFilters.platforms.includes(movie.ottPlatform)) {
            return false;
        }
    }

    if (!ignoreSearch && currentFilters.searchQuery) {
        const query = currentFilters.searchQuery.toLowerCase();
        const matchesTitle = movie.title.toLowerCase().includes(query);
        const matchesDirector = movie.director.toLowerCase().includes(query);
        const matchesCast = movie.cast.some(actor => actor.toLowerCase().includes(query));
        const matchesGenre = movie.genres.some(genre => genre.toLowerCase().includes(query));
        
        if (!matchesTitle && !matchesDirector && !matchesCast && !matchesGenre) {
            return false;
        }
    }

    return true;
}

function updateSpotlightOnFilterChange() {
    // If we have a spotlight movie, check if it still matches the active filters (ignoring search query so search typing doesn't flip the hero card)
    if (spotlightMovie && matchesFilters(spotlightMovie, true)) {
        // Refresh its details and countdown/banner in case release type/dates changed
        setSpotlight(spotlightMovie);
    } else {
        // Find matching candidates and select a new spotlight
        const candidates = MOVIES_DATABASE.filter(m => matchesFilters(m, true));
        if (candidates.length > 0) {
            const nextSpotlight = selectDynamicSpotlight(candidates);
            setSpotlight(nextSpotlight);
        } else {
            // Fallback to selecting from all movies if no matching candidates exist
            const fallbackSpotlight = selectDynamicSpotlight(MOVIES_DATABASE);
            setSpotlight(fallbackSpotlight);
        }
    }
}

// --------------------------------------------------------------------------
// Filtering & Rendering System
// --------------------------------------------------------------------------
function filterAndRender() {
    // Sync spotlight hero card with active filters
    updateSpotlightOnFilterChange();

    // 1. Apply Filters
    let filteredList = MOVIES_DATABASE.filter(movie => {
        // Release Type Filter
        const relType = currentFilters.releaseType;
        if (relType === "theatrical") {
            if (movie.releaseType === "direct-to-ott" || !movie.theatricalDate) {
                return false;
            }
        } else if (relType === "ott") {
            if (!movie.ottPlatform || !movie.ottDate) {
                return false;
            }
        }

        // Region Filter
        if (currentFilters.region && currentFilters.region !== "all") {
            if (movie.region !== currentFilters.region) return false;
        }

        // Languages
        if (currentFilters.languages.length > 0) {
            const hasLang = movie.languages.some(lang => currentFilters.languages.includes(lang));
            if (!hasLang) return false;
        }

        // Platforms
        if (relType !== "theatrical" && currentFilters.platforms.length > 0) {
            if (!movie.ottPlatform || !currentFilters.platforms.includes(movie.ottPlatform)) {
                return false;
            }
        }

        // Search Query
        if (currentFilters.searchQuery) {
            const query = currentFilters.searchQuery.toLowerCase();
            const matchesTitle = movie.title.toLowerCase().includes(query);
            const matchesDirector = movie.director.toLowerCase().includes(query);
            const matchesCast = movie.cast.some(actor => actor.toLowerCase().includes(query));
            const matchesGenre = movie.genres.some(genre => genre.toLowerCase().includes(query));
            
            if (!matchesTitle && !matchesDirector && !matchesCast && !matchesGenre) {
                return false;
            }
        } else {
            // Rolling 7-Day Window Filter [-3, 3] when search is empty
            const activeDate = getActiveReleaseDate(movie);
            if (!activeDate) return false;
            const diff = getDaysDiff(activeDate);
            if (diff === null || diff < -3 || diff > 3) {
                return false;
            }
        }

        return true;
    });

    // 2. Apply Sorting
    filteredList.sort((a, b) => {
        if (currentSort === "alphabetical") {
            return a.title.localeCompare(b.title);
        } else if (currentSort === "hype") {
            return b.hypeScore - a.hypeScore;
        } else {
            const dateA = getPrimaryReleaseDate(a);
            const dateB = getPrimaryReleaseDate(b);
            
            if (!dateA) return 1;
            if (!dateB) return -1;
            
            return currentSort === "date-asc" 
                ? dateA.getTime() - dateB.getTime() 
                : dateB.getTime() - dateA.getTime();
        }
    });

    // Update Bento Grid Dashboard Statistics
    updateBentoDashboard(filteredList);

    // Update Feed title dynamically based on search
    const headerTitleEl = document.getElementById("feed-header-title");
    if (headerTitleEl) {
        headerTitleEl.textContent = currentFilters.searchQuery ? "Search Results" : "Daily Schedule";
    }

    // Update Result count
    const countEl = document.getElementById("results-count");
    if (countEl) {
        countEl.textContent = `Showing ${filteredList.length} ${filteredList.length === 1 ? 'Movie' : 'Movies'}`;
    }

    // Toggle Empty state
    const gridEl = document.getElementById("movie-grid");
    const emptyEl = document.getElementById("empty-state");

    if (filteredList.length === 0) {
        gridEl.classList.add("hidden");
        emptyEl.classList.remove("hidden");
        return;
    } else {
        emptyEl.classList.add("hidden");
    }

    // 3. Render Grid Layout
    gridEl.classList.remove("hidden");
    renderGridView(filteredList);
}

function updateBentoDashboard(filteredList) {
    // Check filter match helper (excluding search query to show raw bento numbers aligned with binned feed)
    const matchesFilters = (movie) => {
        const relType = currentFilters.releaseType;
        if (relType === "theatrical") {
            if (movie.releaseType === "direct-to-ott" || !movie.theatricalDate) return false;
        } else if (relType === "ott") {
            if (!movie.ottPlatform || !movie.ottDate) return false;
        }

        if (currentFilters.region && currentFilters.region !== "all") {
            if (movie.region !== currentFilters.region) return false;
        }

        if (currentFilters.languages.length > 0) {
            const hasLang = movie.languages.some(lang => currentFilters.languages.includes(lang));
            if (!hasLang) return false;
        }

        if (relType !== "theatrical" && currentFilters.platforms.length > 0) {
            if (!movie.ottPlatform || !currentFilters.platforms.includes(movie.ottPlatform)) return false;
        }

        return true;
    };

    const statsList = MOVIES_DATABASE.filter(matchesFilters);

    // Calculate Releases Today (diff === 0)
    const todayCount = statsList.filter(movie => {
        const activeDate = getActiveReleaseDate(movie);
        return activeDate && getDaysDiff(activeDate) === 0;
    }).length;

    // Calculate Releases This Week (diff in [-3, 3])
    const weekCount = statsList.filter(movie => {
        const activeDate = getActiveReleaseDate(movie);
        if (!activeDate) return false;
        const diff = getDaysDiff(activeDate);
        return diff !== null && diff >= -3 && diff <= 3;
    }).length;

    // Total releases today
    const statsTotal = document.getElementById("stats-total-movies");
    if (statsTotal) statsTotal.textContent = todayCount;

    // Releases this week
    const statsMonth = document.getElementById("stats-month-releases");
    if (statsMonth) statsMonth.textContent = weekCount;

    // Watchlist count
    const statsWatchlist = document.getElementById("stats-watchlist-count");
    if (statsWatchlist) statsWatchlist.textContent = activeWatchlist.length;

    // Platform distribution (calculated from filteredList)
    const distContainer = document.getElementById("distribution-container");
    if (distContainer) {
        const counts = {};
        let totalOTTCount = 0;

        OTT_PLATFORMS.forEach(p => {
            counts[p.name] = 0;
        });

        filteredList.forEach(movie => {
            if (movie.ottPlatform && counts[movie.ottPlatform] !== undefined) {
                counts[movie.ottPlatform]++;
                totalOTTCount++;
            }
        });

        const platformShares = OTT_PLATFORMS.map(p => {
            const count = counts[p.name];
            const percentage = totalOTTCount > 0 ? Math.round((count / totalOTTCount) * 100) : 0;
            return {
                name: p.name,
                count: count,
                percentage: percentage,
                color: PLATFORM_COLORS[p.name] || "var(--zinc-500)"
            };
        });

        platformShares.sort((a, b) => {
            if (b.percentage !== a.percentage) {
                return b.percentage - a.percentage;
            }
            return a.name.localeCompare(b.name);
        });

        let html = "";
        platformShares.forEach(item => {
            if (item.count > 0 || totalOTTCount === 0) {
                html += `
                    <div class="dist-item">
                        <div class="dist-meta">
                            <span class="dist-name">${item.name}</span>
                            <span class="dist-count">${item.count} (${item.percentage}%)</span>
                        </div>
                        <div class="dist-bar-track">
                            <div class="dist-bar-fill" style="width: ${item.percentage}%; background-color: ${item.color};"></div>
                        </div>
                    </div>
                `;
            }
        });

        if (html === "") {
            html = `<div style="font-size: 12px; color: var(--text-muted); text-align: center; padding: 20px 0;">No platform share data</div>`;
        }

        distContainer.innerHTML = html;
    }
}

// Generate Cards HTML Helper
function generateCardsHTML(moviesList) {
    let html = "";
    moviesList.forEach(movie => {
        const isWatchlisted = activeWatchlist.includes(movie.id);
        const activeDateStr = getActiveReleaseDate(movie);
        const dateText = formatDateString(activeDateStr);
        const relativeText = getMovieStatusText(movie);
        const isReleased = getDaysDiff(activeDateStr) <= 0;

        // Platform label
        let platformLabel = "";
        const isOttActive = currentFilters.releaseType === "ott" || 
                            movie.releaseType === "direct-to-ott" || 
                            (movie.ottPlatform && movie.ottDate && getDaysDiff(movie.ottDate) <= 0);

        if (isOttActive) {
            platformLabel = `
                <div class="platform-type ott">
                    <span class="platform-logo-mock ${getPlatformClass(movie.ottPlatform)}">${movie.ottPlatform}</span>
                </div>
            `;
        } else {
            platformLabel = `
                <div class="platform-type">
                    <i class="fa-solid fa-ticket"></i>
                    <span class="platform-logo-mock logo-theatrical">Theatrical</span>
                </div>
            `;
        }

        const relativeBadgeClass = isReleased ? "card-time-badge released-badge" : "card-time-badge";

        html += `
            <div class="movie-card" data-id="${movie.id}">
                <div class="card-poster-wrapper open-details">
                    <img src="${movie.poster}" alt="${movie.title} Poster" class="card-poster" loading="lazy" onerror="this.onerror=null; this.src='${movie.localPoster || 'assets/images/movie_theater_backdrop.png'}';">
                    <div class="card-overlay-grad"></div>
                    <div class="card-tags-overlay">
                        <div class="card-hype-badge"><i class="fa-solid fa-fire"></i> ${movie.hypeScore}%</div>
                        <div class="card-region-badge ${movie.region}">
                            ${movie.region === 'indian' 
                                ? '<i class="fa-solid fa-film"></i> Indian' 
                                : '<i class="fa-solid fa-globe"></i> Global'}
                        </div>
                    </div>
                    <button class="card-watchlist-btn ${isWatchlisted ? 'active' : ''}" data-id="${movie.id}" title="Add to Watchlist">
                        ${isWatchlisted ? '<i class="fa-solid fa-bookmark"></i>' : '<i class="fa-regular fa-bookmark"></i>'}
                    </button>
                    <span class="${relativeBadgeClass}">${relativeText}</span>
                </div>
                <div class="card-info">
                    <div class="card-title-group">
                        <h4 class="card-title open-details">${movie.title}</h4>
                        <span class="card-genre-tags">${movie.genres.join(", ")}</span>
                    </div>
                    <div class="card-platform-indicator">
                        ${platformLabel}
                        <span class="release-date-text">${dateText}</span>
                    </div>
                </div>
            </div>
        `;
    });
    return html;
}

// Grid View Renderer (Supports single grid when search active, partitioned sections when search is empty)
function renderGridView(movies) {
    const grid = document.getElementById("movie-grid");
    
    if (currentFilters.searchQuery) {
        grid.className = "movie-grid-view";
        grid.innerHTML = generateCardsHTML(movies);
    } else {
        grid.className = "feed-sections-container";
        
        const recentMovies = [];
        const todayMovies = [];
        const soonMovies = [];
        
        movies.forEach(movie => {
            const activeDate = getActiveReleaseDate(movie);
            const diff = getDaysDiff(activeDate);
            if (diff === 0) {
                todayMovies.push(movie);
            } else if (diff > 0) {
                soonMovies.push(movie);
            } else if (diff < 0) {
                recentMovies.push(movie);
            }
        });

        // Sort soonMovies by date asc, then hype desc
        soonMovies.sort((a, b) => {
            const diffA = getDaysDiff(getActiveReleaseDate(a));
            const diffB = getDaysDiff(getActiveReleaseDate(b));
            if (diffA !== diffB) return diffA - diffB;
            return b.hypeScore - a.hypeScore;
        });

        // Sort recentMovies by date desc (closest past first), then hype desc
        recentMovies.sort((a, b) => {
            const diffA = getDaysDiff(getActiveReleaseDate(a));
            const diffB = getDaysDiff(getActiveReleaseDate(b));
            if (diffA !== diffB) return diffB - diffA;
            return b.hypeScore - a.hypeScore;
        });

        // Sort todayMovies by hype desc
        todayMovies.sort((a, b) => b.hypeScore - a.hypeScore);
        
        let html = "";
        
        // 1. Recently Released
        if (recentMovies.length > 0) {
            html += `
                <div class="feed-section">
                    <h4 class="feed-section-title">
                        <i class="fa-solid fa-clock-rotate-left"></i> Recently Released
                        <span class="section-count">${recentMovies.length}</span>
                    </h4>
                    <div class="movie-sub-grid">
                        ${generateCardsHTML(recentMovies)}
                    </div>
                </div>
            `;
        }
        
        // 2. Releasing Today
        if (todayMovies.length > 0) {
            html += `
                <div class="feed-section">
                    <h4 class="feed-section-title">
                        <span class="pulse-dot"></span> Releasing Today
                        <span class="section-count">${todayMovies.length}</span>
                    </h4>
                    <div class="movie-sub-grid">
                        ${generateCardsHTML(todayMovies)}
                    </div>
                </div>
            `;
        }
        
        // 3. Releasing Soon
        if (soonMovies.length > 0) {
            html += `
                <div class="feed-section">
                    <h4 class="feed-section-title">
                        <i class="fa-solid fa-calendar-plus"></i> Releasing Soon
                        <span class="section-count">${soonMovies.length}</span>
                    </h4>
                    <div class="movie-sub-grid">
                        ${generateCardsHTML(soonMovies)}
                    </div>
                </div>
            `;
        }
        
        grid.innerHTML = html;
    }
}

// Timeline layout removed for pure daily-wise grid feed dashboard

function getPlatformClass(platformName) {
    if (!platformName) return "";
    const match = OTT_PLATFORMS.find(p => p.name === platformName);
    return match ? match.logoClass : "";
}

// --------------------------------------------------------------------------
// Modal Overlay Details Popup
// --------------------------------------------------------------------------
function openModal(movie) {
    const modal = document.getElementById("details-modal");
    const container = document.getElementById("modal-content-area");
    if (!modal || !container) return;

    const isWatchlisted = activeWatchlist.includes(movie.id);
    const theatricalDateStr = movie.theatricalDate ? formatDateString(movie.theatricalDate) : "Direct-to-OTT Only";
    const ottDateStr = movie.ottDate ? `${movie.ottPlatform} (${formatDateString(movie.ottDate)})` : "TBA / Post-Theatrical";
    
    // Booking & Streaming CTA buttons
    let ctaHtml = "";
    const platformUrl = PLATFORM_URLS[movie.ottPlatform] || "#";
    
    if (movie.releaseType === "direct-to-ott") {
        const isStreaming = getDaysDiff(movie.ottDate) <= 0;
        ctaHtml = `
            <a href="${platformUrl}" target="_blank" class="primary-btn">
                <i class="fa-solid fa-play"></i> ${isStreaming ? 'Watch on' : 'Go to'} ${movie.ottPlatform}
            </a>
        `;
    } else {
        const isReleasedTheaters = movie.theatricalDate && getDaysDiff(movie.theatricalDate) <= 0;
        
        if (isReleasedTheaters) {
            ctaHtml = `
                <a href="https://in.bookmyshow.com/buytickets/search?searchValue=${encodeURIComponent(movie.title)}" target="_blank" class="primary-btn">
                    <i class="fa-solid fa-ticket"></i> Book Tickets (BookMyShow)
                </a>
            `;
        } else {
            ctaHtml = `
                <a href="https://in.bookmyshow.com/explore/movies" target="_blank" class="primary-btn">
                    <i class="fa-solid fa-bell"></i> Set Theatrical Alert
                </a>
            `;
        }

        // Add OTT CTA if already streaming
        const isReleasedOTT = movie.ottDate && getDaysDiff(movie.ottDate) <= 0;
        if (isReleasedOTT) {
            ctaHtml += `
                <a href="${platformUrl}" target="_blank" class="secondary-btn">
                    <i class="fa-solid fa-play"></i> Stream on ${movie.ottPlatform}
                </a>
            `;
        }
    }

    const fallbackPoster = movie.localPoster || 'assets/images/movie_theater_backdrop.png';
    const fallbackBackdrop = movie.localBackdrop || 'assets/images/movie_theater_backdrop.png';

    container.innerHTML = `
        <div class="modal-hero"></div>
        <div class="modal-info-panel">
            <div class="modal-poster-wrapper">
                <img src="${movie.poster}" alt="${movie.title} Poster" class="modal-poster" onerror="this.onerror=null; this.src='${fallbackPoster}';">
            </div>
            
            <div class="modal-details">
                <div class="modal-badges">
                    <span class="spotlight-tag"><i class="fa-solid fa-fire"></i> ${movie.hypeScore}% Hype</span>
                    <span class="type-tag ${movie.releaseType === 'direct-to-ott' ? 'ott-tag' : 'theatrical-tag'}">
                        ${movie.releaseType === 'direct-to-ott' ? '<i class="fa-solid fa-tv"></i> Direct-to-OTT' : '<i class="fa-solid fa-ticket"></i> Theatrical'}
                    </span>
                    <span class="language-tag">${movie.languages.join(" • ")}</span>
                    <span class="card-region-badge ${movie.region}" style="position: static; font-size: 11px; padding: 4px 8px;">
                        ${movie.region === 'indian' 
                            ? '<i class="fa-solid fa-film"></i> Indian Release' 
                            : '<i class="fa-solid fa-globe"></i> Global Release'}
                    </span>
                </div>

                <h2 class="modal-title">${movie.title}</h2>
                
                <div class="modal-release-table">
                    <div class="modal-table-item">
                        <span class="modal-table-label">Theatrical Release</span>
                        <span class="modal-table-val">${theatricalDateStr}</span>
                    </div>
                    <div class="modal-table-item">
                        <span class="modal-table-label">OTT Streaming Release</span>
                        <span class="modal-table-val ott-val">${ottDateStr}</span>
                    </div>
                </div>

                <p class="modal-synopsis">${movie.synopsis}</p>

                <div class="modal-list-meta">
                    <div><strong>Director:</strong> ${movie.director}</div>
                    <div><strong>Starring Cast:</strong> ${movie.cast.join(", ")}</div>
                    <div><strong>Genres:</strong> ${movie.genres.join(", ")}</div>
                </div>

                <div class="modal-actions">
                    ${ctaHtml}
                    <button class="modal-watchlist-btn ${isWatchlisted ? 'active' : ''}" data-id="${movie.id}">
                        ${isWatchlisted ? '<i class="fa-solid fa-bookmark"></i> Watchlisted' : '<i class="fa-regular fa-bookmark"></i> Add to Watchlist'}
                    </button>
                    <button id="modal-feature-btn" class="secondary-btn" data-id="${movie.id}">
                        <i class="fa-solid fa-star"></i> Feature in Hero
                    </button>
                </div>
            </div>
        </div>
    `;

    // Apply backdrop with preload fallback
    const modalHeroEl = container.querySelector('.modal-hero');
    if (modalHeroEl) {
        const applyBackdrop = (url) => {
            modalHeroEl.style.backgroundImage = `url('${url}')`;
        };
        if (movie.backdrop && !movie.backdrop.startsWith('assets/')) {
            const tmpImg = new Image();
            tmpImg.onload = () => applyBackdrop(movie.backdrop);
            tmpImg.onerror = () => applyBackdrop(fallbackBackdrop);
            tmpImg.src = movie.backdrop;
        } else {
            applyBackdrop(movie.backdrop || fallbackBackdrop);
        }
    }

    modal.classList.add("active");
    document.body.style.overflow = "hidden"; // Prevent background scroll
}

function closeModal() {
    const modal = document.getElementById("details-modal");
    if (modal) {
        modal.classList.remove("active");
        document.body.style.overflow = ""; // Re-enable scroll
    }
}

// --------------------------------------------------------------------------
// UI Interactivity / Event Binding
// --------------------------------------------------------------------------
function setupEventListeners() {
    // Logo Refresh Page
    const logo = document.getElementById("logo-refresh");
    if (logo) {
        logo.addEventListener("click", () => {
            currentFilters = { searchQuery: "", releaseType: "all", region: "all", languages: [], platforms: [] };
            currentSort = "hype";
            document.getElementById("search-input").value = "";
            document.getElementById("sort-select").value = "hype";
            
            // Remove active classes
            document.querySelectorAll(".tab-btn").forEach(btn => {
                btn.classList.toggle("active", btn.dataset.type === "all");
            });
            document.querySelectorAll(".region-tab-btn").forEach(btn => {
                btn.classList.toggle("active", btn.dataset.region === "all");
            });
            document.querySelectorAll(".filter-badge").forEach(btn => {
                btn.classList.remove("active");
            });
            
            const platformGrp = document.getElementById("platform-filter-group");
            if (platformGrp) platformGrp.classList.remove("hidden");
            const filterSec = document.querySelector(".filters-section");
            if (filterSec) filterSec.classList.remove("theatrical-mode");

            filterAndRender();
        });
    }

    // Search Input handler
    const searchInput = document.getElementById("search-input");
    const clearSearch = document.getElementById("clear-search");
    
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            currentFilters.searchQuery = e.target.value;
            if (clearSearch) {
                clearSearch.style.display = e.target.value ? "flex" : "none";
            }
            filterAndRender();
        });
    }

    if (clearSearch) {
        clearSearch.addEventListener("click", () => {
            if (searchInput) {
                searchInput.value = "";
                currentFilters.searchQuery = "";
            }
            clearSearch.style.display = "none";
            filterAndRender();
        });
    }

    // Release Type Tabs
    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const type = btn.dataset.type;
            currentFilters.releaseType = type;
            
            // Adjust visual classes for platform filter availability
            const platformGrp = document.getElementById("platform-filter-group");
            const filterSec = document.querySelector(".filters-section");
            if (type === "theatrical") {
                if (platformGrp) platformGrp.classList.add("hidden");
                if (filterSec) filterSec.classList.add("theatrical-mode");
            } else {
                if (platformGrp) platformGrp.classList.remove("hidden");
                if (filterSec) filterSec.classList.remove("theatrical-mode");
            }

            filterAndRender();
        });
    });

    // Region Tabs
    document.querySelectorAll(".region-tab-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".region-tab-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const region = btn.dataset.region;
            currentFilters.region = region;

            filterAndRender();
        });
    });

    // Language Filter Badge toggles
    const langContainer = document.getElementById("language-filter-container");
    if (langContainer) {
        langContainer.addEventListener("click", (e) => {
            const badge = e.target.closest(".filter-badge");
            if (!badge) return;

            const lang = badge.dataset.language;
            const idx = currentFilters.languages.indexOf(lang);
            
            if (idx === -1) {
                currentFilters.languages.push(lang);
                badge.classList.add("active");
            } else {
                currentFilters.languages.splice(idx, 1);
                badge.classList.remove("active");
            }

            filterAndRender();
        });
    }

    // Platform Filter Badge toggles
    const platContainer = document.getElementById("platform-filter-container");
    if (platContainer) {
        platContainer.addEventListener("click", (e) => {
            const badge = e.target.closest(".filter-badge");
            if (!badge) return;

            const plat = badge.dataset.platform;
            const idx = currentFilters.platforms.indexOf(plat);
            
            if (idx === -1) {
                currentFilters.platforms.push(plat);
                badge.classList.add("active");
            } else {
                currentFilters.platforms.splice(idx, 1);
                badge.classList.remove("active");
            }

            filterAndRender();
        });
    }

    // Sort Dropdown
    const sortSelect = document.getElementById("sort-select");
    if (sortSelect) {
        sortSelect.addEventListener("change", (e) => {
            currentSort = e.target.value;
            filterAndRender();
        });
    }

    // Reset Filters Button (Empty State)
    const resetBtn = document.getElementById("reset-filters-btn");
    if (resetBtn) {
        resetBtn.addEventListener("click", () => {
            currentFilters = { searchQuery: "", releaseType: "all", region: "all", languages: [], platforms: [] };
            currentSort = "hype";
            
            // Reset input values
            if (searchInput) searchInput.value = "";
            if (clearSearch) clearSearch.style.display = "none";
            if (sortSelect) sortSelect.value = "hype";

            // Reset tab states
            document.querySelectorAll(".tab-btn").forEach(btn => {
                btn.classList.toggle("active", btn.dataset.type === "all");
            });
            document.querySelectorAll(".region-tab-btn").forEach(btn => {
                btn.classList.toggle("active", btn.dataset.region === "all");
            });

            // Reset badge active states
            document.querySelectorAll(".filter-badge").forEach(badge => {
                badge.classList.remove("active");
            });

            // Reset Platform group visibility
            const platformGrp = document.getElementById("platform-filter-group");
            if (platformGrp) platformGrp.classList.remove("hidden");
            const filterSec = document.querySelector(".filters-section");
            if (filterSec) filterSec.classList.remove("theatrical-mode");

            filterAndRender();
        });
    }

    // Watchlist Sidebar drawer Opening/Closing
    const drawer = document.getElementById("watchlist-drawer");
    const drawerOpenBtn = document.getElementById("watchlist-toggle-btn");
    const drawerCloseBtn = document.getElementById("close-drawer-btn");
    const overlay = drawer ? drawer.querySelector(".drawer-overlay") : null;

    if (drawer && drawerOpenBtn && drawerCloseBtn) {
        drawerOpenBtn.addEventListener("click", () => {
            drawer.classList.add("active");
        });

        drawerCloseBtn.addEventListener("click", () => {
            drawer.classList.remove("active");
        });

        if (overlay) {
            overlay.addEventListener("click", () => {
                drawer.classList.remove("active");
            });
        }
    }

    // Clear Watchlist
    const clearWlBtn = document.getElementById("clear-watchlist-btn");
    if (clearWlBtn) {
        clearWlBtn.addEventListener("click", () => {
            if (confirm("Are you sure you want to clear all movies from your watchlist?")) {
                activeWatchlist = [];
                updateWatchlistUI();
                
                // Clear active states on all card, hero, and modal buttons
                document.querySelectorAll(".card-watchlist-btn, #hero-watchlist-btn, .modal-watchlist-btn").forEach(btn => {
                    btn.classList.remove("active");
                    if (btn.id === "hero-watchlist-btn") {
                        btn.innerHTML = `<i class="fa-regular fa-bookmark"></i> Add to Watchlist`;
                        btn.className = "secondary-btn";
                    } else if (btn.classList.contains("modal-watchlist-btn")) {
                        btn.innerHTML = `<i class="fa-regular fa-bookmark"></i> Add to Watchlist`;
                        btn.className = "secondary-btn modal-watchlist-btn";
                    } else {
                        btn.innerHTML = `<i class="fa-regular fa-bookmark"></i>`;
                        btn.className = "card-watchlist-btn";
                    }
                });
            }
        });
    }

    // Modal Event Delegation
    const modal = document.getElementById("details-modal");
    if (modal) {
        modal.addEventListener("click", (e) => {
            // Close modal
            if (e.target.closest("#close-modal-btn") || e.target.closest(".modal-overlay")) {
                closeModal();
                return;
            }

            // Watchlist toggle
            const wlBtn = e.target.closest(".modal-watchlist-btn");
            if (wlBtn) {
                const id = wlBtn.dataset.id;
                toggleWatchlist(id);
                return;
            }

            // Feature in Hero
            const featureBtn = e.target.closest("#modal-feature-btn");
            if (featureBtn) {
                const id = featureBtn.dataset.id;
                const movie = MOVIES_DATABASE.find(m => m.id === id);
                if (movie) {
                    setSpotlight(movie);
                    closeModal();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }
                return;
            }
        });
    }

    // Hero Section Spotlight action buttons
    const heroDetailsBtn = document.getElementById("hero-details-btn");
    const heroWatchlistBtn = document.getElementById("hero-watchlist-btn");

    if (heroDetailsBtn) {
        heroDetailsBtn.addEventListener("click", () => {
            if (spotlightMovie) openModal(spotlightMovie);
        });
    }

    if (heroWatchlistBtn) {
        heroWatchlistBtn.addEventListener("click", () => {
            if (spotlightMovie) toggleWatchlist(spotlightMovie.id);
        });
    }

    // Event delegation for #movie-grid
    const movieGrid = document.getElementById("movie-grid");
    if (movieGrid) {
        movieGrid.addEventListener("click", (e) => {
            const openDetailsEl = e.target.closest(".open-details");
            if (openDetailsEl) {
                const card = openDetailsEl.closest(".movie-card");
                if (card) {
                    const id = card.dataset.id;
                    const movie = MOVIES_DATABASE.find(m => m.id === id);
                    if (movie) openModal(movie);
                }
                return;
            }

            const watchlistBtn = e.target.closest(".card-watchlist-btn");
            if (watchlistBtn) {
                e.stopPropagation();
                const id = watchlistBtn.dataset.id;
                toggleWatchlist(id);
                return;
            }
        });
    }

    // Event delegation for #watchlist-items-container
    const watchlistContainer = document.getElementById("watchlist-items-container");
    if (watchlistContainer) {
        watchlistContainer.addEventListener("click", (e) => {
            const openDetailsEl = e.target.closest(".open-details-btn");
            if (openDetailsEl) {
                const item = openDetailsEl.closest(".watchlist-item");
                if (item) {
                    const id = item.dataset.id;
                    const movie = MOVIES_DATABASE.find(m => m.id === id);
                    if (movie) openModal(movie);
                }
                return;
            }

            const removeBtn = e.target.closest(".remove-watchlist-btn");
            if (removeBtn) {
                e.stopPropagation();
                const id = removeBtn.dataset.id;
                toggleWatchlist(id);
                return;
            }
        });
    }

    // Escape Key to close modal/drawer
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeModal();
            if (drawer) drawer.classList.remove("active");
        }
    });
}
