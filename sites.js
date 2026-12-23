// ─────────────────────────────────────────────────────────────
//  Your portfolio list. This is the only file you need to edit.
//
//  Each site:
//    id       short unique name, also the thumbnail file name (thumbs/<id>.jpg)
//    name     display name
//    url      live link ("" if it isn't deployed yet)
//    repo     source code link (optional, shown only in "My view")
//    group    one of the group ids below
//    host     "github" | "cloudflare" | "firebase" | "local" | "other"
//    blurb    one line about it
//    tags     optional list of words for search
//    private  true if the repo is private (shows a lock in My view)
//    hidden   true to keep it out of the shared view (still shows in My view)
//    star     true to feature it at the top
//    daily    true for things you use every day — they show under the "Fave" chip,
//             whatever group they're in. (Open the page with #fave to land there.)
//    todo     a note to yourself (shown only in My view)
//    added    "YYYY-MM" roughly when it was made (used for sorting)
//    frame    optional. true = open inside the portfolio with a "Portfolio" back bar,
//             false = open in a new tab. Default: true for junkerfamily.github.io apps.
//
//  After adding a site, run:  ./tools/thumbs.sh <id>   to grab its thumbnail.
// ─────────────────────────────────────────────────────────────

window.PORTFOLIO = {
  owner: "Dan Junker",
  tagline: "Games, tools and little apps I've built — mostly for family, friends and fun.",
  githubUser: "junkerfamily",

  groups: [
    { id: "escape", name: "Escape Rooms",       note: "A series of single-player, themed escape rooms." },
    { id: "kids",   name: "Kids & Learning",    note: "Made for the young ones." },
    { id: "games",  name: "Games & Puzzles",    note: "" },
    { id: "family", name: "Home & Family",      note: "Everyday helpers for the household." },
    { id: "tools",  name: "Tools & Calculators", note: "" },
  ],

  sites: [
    // ── Escape Rooms (Cloudflare Pages) ──
    { id: "hollow-manor", name: "The Hollow Manor", url: "https://hollow-manor.pages.dev", group: "escape", host: "cloudflare",
      blurb: "Halloween escape room — the one that started the series.", tags: ["halloween", "puzzle"], star: true, added: "2026-10" },
    { id: "thanksgiving-island", name: "Escape from Thanksgiving Island", url: "https://thanksgiving-island.pages.dev", group: "escape", host: "cloudflare",
      blurb: "Thanksgiving escape room, sibling to The Hollow Manor.", tags: ["thanksgiving", "puzzle"], added: "2026-10" },
    { id: "roadkill-kafe", name: "Escape the Roadkill Kafe", url: "https://roadkill-kafe.pages.dev", group: "escape", host: "cloudflare",
      blurb: "Escape a haunted 1950s roadside diner.", tags: ["diner", "puzzle"], added: "2026-10" },
    { id: "coffin-creek", name: "Showdown at Coffin Creek", url: "https://coffin-creek.pages.dev", group: "escape", host: "cloudflare",
      blurb: "Murder-mystery escape room on a frontier Main Street.", tags: ["western", "mystery", "puzzle"], added: "2026-11" },
    { id: "scrooges-last-christmas", name: "Scrooge's Last Christmas", url: "https://scrooges-last-christmas.pages.dev", group: "escape", host: "cloudflare",
      blurb: "Escape room built on Dickens's A Christmas Carol.", tags: ["christmas", "puzzle"], added: "2026-11" },
    { id: "escape-the-vexthal", name: "Escape the Vex'Thal", url: "https://escape-aliencraft.pages.dev", group: "escape", host: "cloudflare",
      blurb: "Alien abduction escape room — decode their glyphs and hack the captain's password.", tags: ["aliens", "space", "sci-fi", "puzzle"], added: "2026-11" },
    { id: "keepers-dark", name: "The Keeper's Dark", url: "https://keepers-dark.pages.dev", group: "escape", host: "cloudflare",
      blurb: "Pitch-black lighthouse escape room — your lantern only lights the squares beside you.", tags: ["lighthouse", "dark", "puzzle"], added: "2026-11" },
    { id: "honest-sam-saloon", name: "Murder at the Honest Sam Saloon", url: "https://honest-sam-saloon.pages.dev", group: "escape", host: "cloudflare",
      blurb: "Wild West murder mystery — magnifying glass, a notepad, and a barman who cannot lie.", tags: ["western", "mystery", "detective", "puzzle"], added: "2026-11" },
    { id: "fix-santas-sleigh", name: "Fix Santa's Sleigh", url: "https://fix-santas-sleigh.pages.dev", group: "escape", host: "cloudflare",
      blurb: "Beat the elves at their games and win back the sleigh's parts before midnight.", tags: ["christmas", "elves", "puzzle"], added: "2026-11" },
    { id: "missing-magician", name: "The Missing Magician's Dressing Room", url: "https://missing-magician.pages.dev", group: "escape", host: "cloudflare",
      blurb: "A famous magician vanished mid-show — recreate the final illusion to escape.", tags: ["magic", "theatre", "puzzle"], added: "2026-11" },
    { id: "haunted-carnival", name: "The Haunted Carnival", url: "https://haunted-carnival.pages.dev", group: "escape", host: "cloudflare",
      blurb: "Trapped after closing time: fix the rides, beat the rigged games, escape before the lights die.", tags: ["halloween", "carnival", "puzzle"], added: "2026-11" },
    { id: "underwater-research-base", name: "The Underwater Research Base", url: "https://underwater-research-base.pages.dev", repo: "https://github.com/junkerfamily/underwater-research-base", group: "escape", host: "cloudflare", private: true,
      blurb: "A deep-sea station is flooding: seal the hatches, restore power, and reach the surface.", tags: ["ocean", "sci-fi", "puzzle"], added: "2026-11" },
    { id: "gingerbread-house", name: "The Gingerbread House", url: "https://gingerbread-house-b8u.pages.dev", repo: "https://github.com/junkerfamily/gingerbread-house", group: "escape", host: "cloudflare", private: true,
      blurb: "A faded gingerbread house has lost its secret: bring its colour back, room by room, to get out.", tags: ["christmas", "candy", "puzzle"], added: "2026-12" },
    { id: "dead-circuit", name: "Dead Circuit", url: "https://dead-circuit-6sw.pages.dev", group: "escape", host: "cloudflare",
      blurb: "A dark basement and a dead door lock: find the faults and fix them like a real electrician. No hints, and two zaps and you're out.", tags: ["electrical", "challenge", "puzzle"], added: "2026-12" },
    { id: "holiday-host-kit", name: "Holiday Host Kit", url: "https://holiday-escape-party.pages.dev", repo: "https://github.com/junkerfamily/holiday-escape-party", group: "escape", host: "cloudflare", private: true,
      blurb: "Host a Christmas escape room party — two rooms, printables, and free previews to try first.", tags: ["christmas", "party", "host", "printable", "puzzle"], added: "2026-11" },
    { id: "escape-room-trainer", name: "Escape Room Trainer", url: "https://junkerfamily.github.io/escape-room-trainer/", repo: "https://github.com/junkerfamily/escape-room-trainer", group: "escape", host: "github",
      blurb: "Quick-fire training: ciphers, locks, strategy and themes, with puzzles and hints.", tags: ["puzzle", "ciphers", "training"], added: "2026-11" },

    // ── Kids & Learning ──
    { id: "kidkalc", name: "KidKalc", url: "https://junkerfamily.github.io/KidKalc/", repo: "https://github.com/junkerfamily/KidKalc", group: "kids", host: "github",
      blurb: "A visual calculator — see the answer in dots, carrots, gardens and baskets.", tags: ["math"], star: true, added: "2026-11" },
    { id: "spaceship", name: "Explorer 1 Flight Deck", url: "https://junkerfamily.github.io/spaceship/", repo: "https://github.com/junkerfamily/spaceship", group: "kids", host: "github",
      blurb: "Pretend spaceship mission control for the iPad.", tags: ["space", "ipad", "pretend"], star: true, added: "2026-11" },
    { id: "calendar-fun", name: "Calendar Fun", url: "https://junkerfamily.github.io/CalendarFun/", repo: "https://github.com/junkerfamily/CalendarFun", group: "kids", host: "github", private: true,
      blurb: "Picture calendar for the iPad — tap a day to see an animated holiday, birthday or famous moment, read aloud.", tags: ["calendar", "ipad", "holidays", "history", "read aloud"], added: "2026-12" },
    { id: "wordy", name: "Wordy", url: "https://junkerfamily.github.io/Wordy/", repo: "https://github.com/junkerfamily/Wordy", group: "kids", host: "github",
      blurb: "Word trainer for kids.", tags: ["reading", "spelling"], added: "2026-04" },
    { id: "christmas-tree", name: "Christmas Tree Builder", url: "https://junkerfamily.github.io/ChristmasTree/", repo: "https://github.com/junkerfamily/ChristmasTree", group: "kids", host: "github", private: true,
      blurb: "Decorate your own Christmas tree.", tags: ["christmas"], added: "2025-12" },
    { id: "rocket-builder", name: "Rocket Builder", url: "", repo: "https://github.com/junkerfamily/RocketBuilder", group: "kids", host: "github", private: true, hidden: true,
      blurb: "Kid-level rocket building game with 3 difficulty levels.", tags: ["space"], added: "2025-03" },
    { id: "painttalk", name: "PaintTalk", url: "https://painttalk.junkerfamily.workers.dev", group: "kids", host: "cloudflare", hidden: true,
      blurb: "Coloring pictures by theme.", tags: ["art", "coloring"] },
    { id: "fred-fixit-shop", name: "Fred's Fix-It Shop", url: "https://freds-fixit-shop.junkerfamily.workers.dev", group: "kids", host: "cloudflare",
      blurb: "Build a chainsaw, snowblower, go-kart, dishwasher, weed whip or air conditioner from a box of parts, and learn what each part does as it bolts on. Fred's Helper mode lights up two pieces at a time for little helpers.", tags: ["puzzle", "assembly", "machines", "chainsaw", "snowblower", "go-kart", "dishwasher", "weed whip", "air conditioner", "learning", "kids", "ipad"], added: "2026-12" },
    { id: "fun-factory", name: "The Fun Factory", url: "https://fun-factory.junkerfamily.workers.dev", group: "kids", host: "cloudflare",
      blurb: "Fred's Fix-It Shop's sister site: build a snowman rocket, a sports car or a hot air balloon from a box of parts, learn what each part does, then watch it launch, zoom or float away. Penny's Helper mode lights up two pieces at a time for little helpers.", tags: ["puzzle", "assembly", "rocket", "sports car", "hot air balloon", "learning", "kids", "ipad"], added: "2026-12" },
    { id: "kanga", name: "Kanga", url: "https://junkerfamily.github.io/Kanga/", repo: "https://github.com/junkerfamily/Kanga", group: "kids", host: "github",
      blurb: "Kanga training: learn to hop Kanga home across traffic and rivers, from first steps to pro in 35 levels: tight traffic, racing logs, poison spiders to squash, sparkle hints, and five master levels with no help at all.", tags: ["educational", "game", "kangaroo", "hopping", "levels", "kids"], added: "2026-12" },
    { id: "ai-milestones", name: "Wait, AI did what?", url: "https://junkerfamily.github.io/ai-milestones/", repo: "https://github.com/junkerfamily/ai-milestones", group: "kids", host: "github",
      blurb: "The AI milestones that made people gasp, from 1950 to today, each with its catch. Guess a famous Go move, chat with a 1966 chatbot, and guess the year.", tags: ["ai", "history", "timeline", "science", "quiz", "learning"], added: "2026-12" },
    { id: "kidpaint", name: "KidPaint", url: "https://junkerfamily.github.io/KidPaint/", repo: "https://github.com/junkerfamily/KidPaint", group: "kids", host: "github",
      blurb: "A first art studio for little ones: brushes, stamps, shapes and coloring pages, with big Easy Buttons so no dragging is needed.", tags: ["art", "paint", "drawing", "coloring", "kids", "ipad", "easy", "accessibility"], added: "2026-12" },
    { id: "photo-coloring-book", name: "My Coloring Book", url: "https://junkerfamily.github.io/photo-coloring-book/", repo: "https://github.com/junkerfamily/photo-coloring-book", group: "kids", host: "github",
      blurb: "Take pictures, turn them into coloring pages, and print your own coloring book.", tags: ["art", "coloring", "camera", "photos", "pdf", "print", "kids", "ipad"], added: "2026-12" },

    // ── Games & Puzzles ──
    { id: "party-night", name: "Party Night", url: "https://junkerfamily.github.io/PartyNight/", repo: "https://github.com/junkerfamily/PartyNight", group: "games", host: "github", blurb: "Six party games for the TV: name the Christmas movie, guess who, zoomed-in photos and a caption contest. Add your own family photos.", tags: ["party", "tv", "group", "teams", "trivia", "christmas", "movies", "photos", "family"], added: "2026-12" },
    { id: "drag-racer", name: "Brainerd Drag Racer", url: "https://junkerfamily.github.io/drag-racer/", group: "games", host: "github",
      blurb: "3D drag racing from the driver's seat: do the burnout, stage on the tree, race in sun, rain or snow, and pull the chutes. Five cars, a radio crew and replays.", tags: ["3d", "racing", "cars", "drag racing", "brainerd", "minnesota", "snow"], added: "2026-12" },
    { id: "junker-speedway", name: "Junker Speedway", url: "https://junker-speedway.junkerfamily.workers.dev", group: "games", host: "cloudflare",
      blurb: "Live 3D family dirt race on a figure-8 track. Everyone drives their own car from their own link, with one shared green light and a crossing where you can get T-boned.", tags: ["3d", "racing", "cars", "multiplayer", "online", "family", "dirt track"], added: "2026-12" },
    { id: "furry-monsters", name: "Furry Monsters", url: "https://junkerfamily.github.io/furry-monsters/", repo: "https://github.com/junkerfamily/furry-monsters", group: "games", host: "github",
      blurb: "Three furry friends, three tools, one broken trail. Smash, chop and dig through nine camps to get everyone home, with hints and undo.", tags: ["puzzle", "monsters", "pixel art", "co-op", "cozy", "ipad"], added: "2026-12" },
    { id: "retro-tower", name: "Retro Tower", url: "https://junkerfamily.github.io/retro-tower/", repo: "https://github.com/junkerfamily/retro-tower", group: "games", host: "github",
      blurb: "Ten floors, ten arcade games, one elevator. Win each floor to reach the roof.", tags: ["arcade", "retro", "tower", "elevator", "puzzle", "boss"], added: "2026-12" },
    { id: "loombreaker", name: "Loombreaker", url: "https://junkerfamily.github.io/loombreaker/", repo: "https://github.com/junkerfamily/loombreaker", group: "games", host: "github",
      blurb: "Fly a one-mile 3D canyon at full speed, fight off the Thornwings, and hit the Knot while its petals are open.", tags: ["3d", "space", "shooter", "flying", "arcade"], added: "2026-12" },
    { id: "eighty-quarters", name: "Eighty Quarters", url: "https://junkerfamily.github.io/eighty-quarters/", repo: "https://github.com/junkerfamily/eighty-quarters", group: "games", host: "github",
      blurb: "Lead a country through 20 years of AI, one quarter at a time, and try to keep all nine income groups on the happy path.", tags: ["ai", "simulation", "economy", "strategy", "world", "future"], added: "2026-12" },
    { id: "tic-tak-3d", name: "Tic-Tak-3D", url: "https://tic-tak-3d.junkerfamily.workers.dev", group: "games", host: "cloudflare",
      blurb: "Three in a row on a twistable 3D cube. Twist the faces like a Rubik's cube to move everyone's marks — play a friend, the computer, or online.", tags: ["3d", "tic-tac-toe", "rubik", "strategy", "online", "two-player"], added: "2026-12" },
    { id: "santa-trainer", name: "The Santa Trainer", url: "https://the-santa-trainer.junkerfamily.workers.dev", repo: "https://github.com/junkerfamily/TheSantaTrainer", group: "games", host: "cloudflare", private: true,
      blurb: "Fly Santa's sleigh over the rooftops, grab treats, dodge birds and planes, and land on the candy cane house.", tags: ["christmas", "santa", "side-scroller", "arcade"], added: "2026-11" },
    { id: "saving-sabrina", name: "Saving Sabrina", url: "https://junkerfamily.github.io/SaveThePrincess/", repo: "https://github.com/junkerfamily/SaveThePrincess", group: "games", host: "github",
      blurb: "Climb a six-floor tower of crate, hammer, gargoyle and cauldron puzzles to rescue the princess.", tags: ["puzzle", "princess", "tower", "sokoban"], added: "2026-11" },
    { id: "sabrinas-treasure", name: "The Hunt for Sabrina's Treasure", url: "https://junkerfamily.github.io/SaveThePrincess/treasure/", repo: "https://github.com/junkerfamily/SaveThePrincess", group: "games", host: "github",
      blurb: "The Saving Sabrina sequel: row to three islands past coconuts and trolls to find great-grandmother Celia's treasure. Needs the secret word from the map in the tower.", tags: ["puzzle", "princess", "islands", "sokoban"], added: "2026-11" },
    { id: "gear-world", name: "Gear World", url: "https://junkerfamily.github.io/gear-world/", repo: "https://github.com/junkerfamily/gear-world", group: "games", host: "github",
      blurb: "Place the right-sized gears to power 7 machines, from a windmill and a drawbridge to a carnival, a sawmill and a gold mine.", tags: ["puzzle", "gears", "machines"], added: "2026-11" },
    { id: "twin-drop", name: "Twin Drop", url: "https://junkerfamily.github.io/twin-drop/", repo: "https://github.com/junkerfamily/twin-drop", group: "games", host: "github",
      blurb: "Two falling-block wells at once, one hand each. Needs a keyboard.", tags: ["blocks", "keyboard", "two-handed"], added: "2026-11" },
    { id: "the-shooter", name: "The Shooter", url: "https://junkerfamily.github.io/the-shooter/", repo: "https://github.com/junkerfamily/the-shooter", group: "games", host: "github",
      blurb: "Basketball free throws and three-pointers, solo or against the computer, plus an \"I can do it!\" mode for little ones: drag to aim and set power, hold for backspin.", tags: ["basketball", "sports", "free throw", "three-pointer", "touch", "ipad", "computer opponent", "vs", "kids", "easy", "special needs"], added: "2026-12" },
    { id: "the-bowler", name: "The Bowler", url: "https://junkerfamily.github.io/the-bowler/", repo: "https://github.com/junkerfamily/the-bowler", group: "games", host: "github",
      blurb: "Ten-pin bowling with real hook and pin action: a full game, spare practice, or against the computer, plus an \"I can do it!\" mode with bumpers for little ones.", tags: ["bowling", "sports", "strike", "spare", "touch", "ipad", "computer opponent", "vs", "kids", "easy", "special needs"], added: "2026-12" },
    { id: "greed", name: "Greed", url: "https://junkerfamily.github.io/Greed/", repo: "https://github.com/junkerfamily/Greed", group: "games", host: "github", private: true,
      blurb: "Chase the leprechaun's gold — just don't lose it all.", tags: ["luck", "gold"], added: "2026-10" },
    { id: "wordfall", name: "Worder Fall", url: "https://junkerfamily.github.io/Wordfall/", repo: "https://github.com/junkerfamily/Wordfall", group: "games", host: "github", private: true,
      blurb: "Scrambled words fall and stack — unscramble the bottom one to zap it.", tags: ["words"], added: "2025-09" },
    { id: "tictac-rps", name: "TicTac-RPS", url: "https://junkerfamily.github.io/TicTac-RPS/", repo: "https://github.com/junkerfamily/TicTac-RPS", group: "games", host: "github",
      blurb: "Tic Tac Toe meets Rock Paper Scissors.", tags: ["strategy"], added: "2025-10" },
    { id: "joke-vault", name: "Joke Vault", url: "https://junkerfamily.github.io/joke-vault/", repo: "https://github.com/junkerfamily/joke-vault", group: "games", host: "github",
      blurb: "A vault full of jokes with lots of filter options.", tags: ["jokes", "fun"], added: "2025-09" },
    { id: "blackjack", name: "Blackjack", url: "", repo: "https://github.com/junkerfamily/blackjack", group: "games", host: "github", hidden: true,
      blurb: "Casino blackjack with fun money and auto mode. Needs its Flask server, so not on Pages.", tags: ["cards"], added: "2025-11" },
    { id: "rps-checkers", name: "RPS Checkers", url: "", repo: "https://github.com/junkerfamily/rps-checkers-game", group: "games", host: "github", private: true, hidden: true,
      blurb: "Rock Paper Scissors on a checkerboard, with strategy.", tags: ["strategy"], added: "2025-06" },
    { id: "sliding-puzzle", name: "Sliding Puzzle", url: "", repo: "https://github.com/junkerfamily/sliding-puzzle-web", group: "games", host: "github", private: true, hidden: true,
      blurb: "4×4 sliding puzzle with optional numbering.", tags: ["puzzle"], added: "2025-04" },

    // ── Home & Family ──
    { id: "ez-message", name: "EZ-Message", url: "https://junkerfamily.github.io/EZ_Message/", repo: "https://github.com/junkerfamily/EZ_Message", group: "family", host: "github", private: true,
      blurb: "Simple messaging made for my special-needs son.", tags: ["messaging", "accessibility"], star: true, added: "2026-10" },
    { id: "bp-journal", name: "BP Journal", url: "https://bp-journal.junkerfamily.workers.dev", repo: "https://github.com/junkerfamily/BloodPressureJournal", group: "family", host: "cloudflare", private: true,
      blurb: "Snap a photo of your blood pressure monitor — AI reads the numbers, then track the trend.", tags: ["health", "blood pressure", "camera", "ai", "chart"], daily: true, added: "2026-11" },
    { id: "homekeep", name: "HomeKeep", url: "https://homekeep.junkerfamily.workers.dev", repo: "https://github.com/junkerfamily/HomeKeep", group: "family", host: "cloudflare", private: true,
      blurb: "Keep up with everything the house needs — filters, batteries, gutters — with due dates, a status report and calendar reminders.", tags: ["house", "home", "maintenance", "reminders", "calendar"], added: "2026-12" },
    { id: "lawn-plan", name: "Lawn Plan", url: "https://junkerfamily.github.io/LawnPlan/", repo: "https://github.com/junkerfamily/LawnPlan", group: "family", host: "github", private: true,
      blurb: "Month-by-month lawn care checklist — mow, feed, weed, water and seed at the right time, with calendar reminders.", tags: ["lawn", "yard", "grass", "garden", "checklist", "calendar"], added: "2026-12" },
    { id: "honeydo", name: "HoneyDo", url: "https://junkerfamily.github.io/HoneyDo/", repo: "https://github.com/junkerfamily/HoneyDo", group: "family", host: "github", private: true,
      blurb: "Quick and easy honey-do list for couples.", tags: ["tasks"], added: "2026-01" },
    { id: "eventmaker", name: "EventMaker", url: "https://junkerfamily.github.io/EventMaker/", repo: "https://github.com/junkerfamily/EventMaker", group: "family", host: "github",
      blurb: "Voice calendar — say it, and it becomes an event.", tags: ["calendar", "voice"], added: "2025-09" },
    { id: "one-stop-recipes", name: "One Stop Recipes", url: "https://one-stop-recipes.pages.dev", group: "family", host: "cloudflare",
      blurb: "222 recipes with ten ingredients or fewer — search, print a recipe card, and build a shopping list by aisle.", tags: ["recipes", "cooking", "food", "baking"], added: "2026-11" },
    { id: "dvd-library", name: "DVD Library", url: "https://dvd-library.junkerfamily.workers.dev", repo: "https://github.com/junkerfamily/dvd-library", group: "family", host: "cloudflare", private: true, hidden: true,
      blurb: "Phone app for cataloguing DVDs by barcode, with eBay values.", tags: ["movies", "barcode"], added: "2026-11" },
    { id: "daily-readings", name: "Catholic Readings Explainer", url: "", repo: "https://github.com/junkerfamily/DailyReadings", group: "family", host: "github", private: true, hidden: true,
      blurb: "Daily Mass readings with AI explanations at different grade levels.", tags: ["faith", "ai"], daily: true, added: "2025-12" },

    // ── Tools & Calculators ──
    { id: "home-designer", name: "On Center Home Designer", url: "https://junkerfamily.github.io/home-designer/", repo: "https://github.com/junkerfamily/home-designer", group: "tools", host: "github",
      blurb: "Step-by-step floor plan wizard for young architects: outline on a 16-inch grid, windows, doors, a bathroom and walls, with code checks, then walk through it in 3D.", tags: ["architecture", "floor plan", "house", "design", "building code", "blueprint", "3d", "walkthrough"], added: "2026-12" },
    { id: "3-way-switch-trainer", name: "3-Way Switch Trainer", url: "https://junkerfamily.github.io/3-way-switch-trainer/", repo: "https://github.com/junkerfamily/3-way-switch-trainer", group: "tools", host: "github",
      blurb: "Practice wiring 3-way switches at the bottom and top of the stairs, then add 4-ways by the chair and in the floor. Shut off the breaker first!", tags: ["electrical", "4-way", "wiring", "training", "home"], added: "2026-12" },
    { id: "cold-blast", name: "Physics Playground", url: "https://junkerfamily.github.io/physics-playground/", repo: "https://github.com/junkerfamily/physics-playground", group: "tools", host: "github",
      blurb: "Hands-on physics demos: cold gas, hydraulics, siphons, relativity, rockets, and a two-stroke engine.", tags: ["science", "physics", "simulation", "oxygen", "hydraulics", "pressure", "siphon", "water", "relativity", "time dilation", "rocket", "momentum", "engine", "two-stroke"], added: "2026-11" },
    { id: "scan-to-pdf", name: "Scan to PDF", url: "https://junkerfamily.github.io/scan-to-pdf/", repo: "https://github.com/junkerfamily/scan-to-pdf", group: "tools", host: "github",
      blurb: "Snap up to 10 pages with your phone, crop them, and save or email the PDF.", tags: ["scanner", "pdf", "camera", "email"], added: "2026-11" },
    { id: "ira-moves", name: "IRA Moves", url: "https://junkerfamily.github.io/IRA-Moves/", repo: "https://github.com/junkerfamily/IRA-Moves", group: "tools", host: "github",
      blurb: "Would moving money out of an IRA save money, short and long term?", tags: ["finance", "calculator"], added: "2025-09" },
    { id: "pictocalc", name: "PictoCalc", url: "https://pictocalc.pages.dev", repo: "https://github.com/junkerfamily/PictoCalc", group: "tools", host: "cloudflare",
      blurb: "Tap the pictures, get the total — an order calculator for temporary sales help.", tags: ["calculator", "accessibility", "point of sale"], added: "2026-09",
      todo: "Check prices in Admin (moved from Railway; Railway-only edits weren't carried over)." },
    { id: "superplow", name: "SuperPlow", url: "https://junkerfamily.github.io/SuperPlow/", repo: "https://github.com/junkerfamily/SuperPlow", group: "tools", host: "github", private: true,
      blurb: "Snowplow helper and tracker.", tags: ["snow", "tracker"], added: "2026-09" },
    { id: "myfavorites", name: "My Favorites", url: "https://junkerfamily.github.io/MyFavorites/", repo: "https://github.com/junkerfamily/MyFavorites", group: "tools", host: "github",
      blurb: "Links manager — the old version of this page.", tags: ["links"], hidden: true, added: "2025-10" },
    { id: "stock-screener", name: "Stock Screener", url: "https://stocks.888moonlightdrive.com", group: "tools", host: "cloudflare",
      blurb: "Finviz-style screener for 5,800 US stocks — filters, presets, charts.", tags: ["stocks", "finance", "screener"], added: "2026-12",
      todo: "Runs on my Mac via Cloudflare Tunnel, behind an email login; only up while the Mac is awake." },
    { id: "prototyper", name: "Request Prototyper", url: "", group: "tools", host: "local", hidden: true,
      blurb: "Form/request prototyping tool. Lives on this Mac only (Projects/ProtoTyper).", tags: ["dev"] },
    { id: "sat1982", name: "SAT1982", url: "", repo: "https://github.com/junkerfamily/SAT1982", group: "tools", host: "github", hidden: true,
      blurb: "(Add a description.)", tags: [], added: "2025-06" },
  ],
};
