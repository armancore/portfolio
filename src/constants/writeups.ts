// Longer write-ups shown on each project's own page, keyed by project slug.
export interface WriteupSection {
  heading: string;
  paragraphs: string[];
}

export const PROJECT_WRITEUPS: Record<string, WriteupSection[]> = {
  trilearn: [
    {
      heading: "The problem",
      paragraphs: [
        "Colleges often run admissions, attendance and marks across spreadsheets, paper registers and a hosted portal that charges per student. Records end up in several places, and the college fully controls none of them.",
        "TriLearn is one system a semester-based college can run on its own servers. The institution owns the database and the uploaded files, and there are no per-seat licence fees.",
      ],
    },
    {
      heading: "What it does",
      paragraphs: [
        "TriLearn follows a student from first application to daily classwork. Students apply or are imported in bulk, coordinators review the intake queue, and approved students get accounts and are placed into batches, semesters, sections and subjects.",
        "After that it covers the routine work of a department: QR attendance for classes and at the gate, absence tickets, marks entry and publishing, assignments with PDF submissions, study materials, class routines and notices. Students and staff get real-time notifications when something needs their attention.",
        "There are five roles: admin, coordinator, instructor, gatekeeper and student. Each sees only what its job needs. A gatekeeper scanning a signed student ID QR code sees identity and entry status, not marks. Staff use the React web app, and students use an Expo mobile app.",
      ],
    },
    {
      heading: "How it is built",
      paragraphs: [
        "The API is Node.js with Express 5, PostgreSQL 16 and Prisma: about 140 endpoints over 38 database models, with more than 9,000 lines of tests running in GitHub Actions.",
        "Sign-in uses short-lived JWT access tokens with rotating refresh tokens, and Redis keeps a revocation list so a signed-out token stops working at once. Redis also backs rate limiting, BullMQ notification jobs and the Socket.IO adapter for live updates, and Firebase sends push notifications to phones.",
        "The web app runs on Vercel, the API on Render and the database on Supabase. Docker Compose runs the whole stack for a college that wants to host it itself.",
      ],
    },
    {
      heading: "The hard part",
      paragraphs: [
        "Most of the work is in the rules rather than the screens: who can see a record, when a draft mark becomes visible to a student, and what happens if a token is stolen. Every query is scoped by role and by teaching assignment, so an instructor only ever sees their own classes.",
      ],
    },
  ],

  "sajilo-bus-ticketing": [
    {
      heading: "The problem",
      paragraphs: [
        "Bus booking looks simple until two people pick the same seat at the same moment. Done naively, both see the seat as free, both pay, and one of them has no seat on the day.",
        "Payments add a second trap: a browser redirect that says the payment succeeded is easy to fake, so it cannot be trusted on its own.",
      ],
    },
    {
      heading: "What it does",
      paragraphs: [
        "Customers search trips by origin, destination and date, pick seats from a layout defined in JSON, and hold them for ten minutes while they enter one passenger per seat. They pay through eSewa, or reserve and pay at the counter, then open and print a QR ticket.",
        "Operators manage only their own buses, trips and passenger lists; asking for another operator's record returns a 404. Administrators see bookings, confirmed revenue and occupancy across the whole system.",
      ],
    },
    {
      heading: "Seat holds without double-booking",
      paragraphs: [
        "Each seat's availability lives on its own database row. When a customer holds seats, Django opens a transaction and locks the requested rows with SELECT ... FOR UPDATE, always in primary-key order so two multi-seat requests cannot deadlock each other.",
        "If any seat is already taken, the whole request fails, and an expired hold counts as free. Confirmation locks and rechecks the same rows, and a PostgreSQL partial unique constraint is the final guard against a double booking. SQLite cannot lock rows like this, which is why the project needs PostgreSQL.",
      ],
    },
    {
      heading: "Verifying eSewa payments on the server",
      paragraphs: [
        "The browser never sees the merchant secret and never calculates a price. Django recomputes the fare, signs the eSewa fields with HMAC-SHA256 and returns only the form to submit.",
        "When eSewa redirects back, Django ignores what the redirect claims. It asks eSewa's status API directly, checks the amount against its own fare, and only then sells the seats inside one transaction. A scheduled job reconciles payments left pending. The API runs on Render, the React frontend on Vercel and PostgreSQL on Supabase.",
      ],
    },
  ],

  kiteen: [
    {
      heading: "What it does",
      paragraphs: [
        "Kiteen is the online store for a kids' clothing, toy and baby care shop in Damak. Shoppers filter by price, age, gender and brand, choose a size and colour with its own stock count, and order with Cash on Delivery. The store works in English and Nepali.",
        "Anyone can browse and fill a cart. When they sign in, that cart is merged with the one saved in their account, so it follows them to another phone or computer.",
      ],
    },
    {
      heading: "Running the shop",
      paragraphs: [
        "The owner manages products, orders, categories, banners and delivery charges from an admin panel, and can switch on festival themes for Dashain, Tihar and other holidays.",
        "Shop staff get a separate, simpler screen made for a phone, where they add products with photos and update prices and stock. New products from staff wait for the owner's approval unless the owner turns that off.",
      ],
    },
    {
      heading: "Orders that stay correct",
      paragraphs: [
        "The server never trusts a price sent by the browser. It works out the total again from the database, including delivery, which can use Nepal Can Move's rate for the parcel's weight and the customer's branch.",
        "Stock is reduced inside a database transaction, and only if enough is left. If two people order the last item at the same moment, one order goes through and the other shopper is told it just sold out.",
      ],
    },
    {
      heading: "How it is built",
      paragraphs: [
        "It uses Next.js, TypeScript, Tailwind CSS and PostgreSQL with Prisma. Clerk handles sign-in, and Zod checks the data people submit. The site runs on Vercel, with the database on Neon.",
      ],
    },
  ],

  "weather-intelligence-platform": [
    {
      heading: "What it does",
      paragraphs: [
        "One screen covers what a weather check is usually for: the current temperature and how it feels, a 24-hour hourly forecast, a 7-day forecast with rain chances, air quality with each pollutant (PM2.5, PM10, ozone and more), the UV index, wind on an animated compass, sunrise, sunset and moon phase, and any severe weather alerts.",
        "You can search any city with live suggestions, or use your current location in one click. Recent searches and saved locations stay between visits, and every value switches between Celsius and Fahrenheit.",
      ],
    },
    {
      heading: "How it is built",
      paragraphs: [
        "It is a React and Vite app styled with Tailwind CSS. All requests to WeatherAPI.com go through one small Axios service, so the components never deal with URLs or keys directly.",
        "Shared state lives in a React Context. A debounce hook waits until you stop typing before it asks for city suggestions, instead of sending a request on every keystroke. Search history and saved cities are kept in localStorage, and shimmer placeholders show while data loads, so the layout does not jump.",
      ],
    },
    {
      heading: "Design",
      paragraphs: [
        "A weather API returns a lot of raw numbers. The focus is on making them readable at a glance: labelled UV and air quality scales, range bars for the week, and a compass instead of a wind bearing in degrees.",
      ],
    },
  ],

  "movie-rating-discovery-app": [
    {
      heading: "What it does",
      paragraphs: [
        "CineVault is a movie discovery app built on The Movie Database (TMDB). You can browse trending, popular, top-rated, now-playing and upcoming films, or search with filters for genre, year and rating.",
        "Each movie has a detail page with its cast, trailers, reviews and similar films. You can rate any movie out of five stars, add it to a watchlist or favourites, and mark it as watched, then see all your ratings on one page.",
      ],
    },
    {
      heading: "How it is built",
      paragraphs: [
        "It is a React app built with Vite and styled with Tailwind CSS, with React Router handling the pages: home, discover, search, movie details, watchlist, favourites, ratings and a 404 page.",
        "A small Axios client wraps the TMDB API, and custom hooks handle fetching for each list. Your watchlist, favourites and ratings live in a React Context that is saved to localStorage, so they are still there next time without needing an account. Loading skeletons and toast messages keep the interface responsive while data arrives.",
      ],
    },
    {
      heading: "Design",
      paragraphs: [
        "The look is a dark, cinema-style theme with a gold accent for ratings, an auto-rotating banner of featured films, and horizontal rows you can scroll through, the way streaming apps present their catalogues.",
      ],
    },
  ],

  "typing-test": [
    {
      heading: "What it does",
      paragraphs: [
        "VibeTyper is a typing speed test I built during my BIT degree at Texas College of Management and IT. It measures words per minute and accuracy while you type, highlighting each wrong character as you go.",
        "Tests run from 30 seconds to 5 minutes, with casual, professional and technical texts. Results are graded from beginner to expert, previous tests are kept in a history, and you can download a PNG certificate for a result.",
      ],
    },
    {
      heading: "How it is built",
      paragraphs: [
        "It uses React 19, Vite 7, Tailwind CSS v4 and React Router. The test itself is plain React state and hooks: a timer, the target text, and what has been typed, from which WPM, accuracy and errors are calculated on every keystroke.",
        "Sign-in is handled by Clerk, test history and preferences are saved in the browser, and dark mode follows your system setting.",
      ],
    },
    {
      heading: "Made for practice",
      paragraphs: [
        "The live numbers, the level grading and the history are there so you can see progress between sessions, and the certificate gives a result something to show for it. The three text styles let you practise everyday writing, formal writing and code-like text separately.",
      ],
    },
  ],

  "nepal-patra": [
    {
      heading: "Why I built it",
      paragraphs: [
        "General news aggregators rank stories by global popularity, so news from Nepal rarely appears unless you search for it by name. Nepal Patra starts from Nepal instead: the home feed shows only stories that match a search for Nepal, and the categories add wider news.",
      ],
    },
    {
      heading: "What it does",
      paragraphs: [
        "The home page opens with a featured cover story, a breaking-news ticker and a trending sidebar with live Kathmandu time. Stories can be filtered by politics, business, tech, sports, health, science, entertainment and travel, or searched by keyword, and topic tags jump straight to common subjects.",
        "You can bookmark articles to read later, switch between light and dark mode, and keep loading more stories without leaving the page. The layout is mobile-first, so it reads well on a phone.",
      ],
    },
    {
      heading: "How it is built",
      paragraphs: [
        "It is a React and Vite app styled with Tailwind CSS. Headlines come from TheNewsAPI through a single Axios instance, and one custom hook handles fetching, pagination and bookmarks.",
        "Bookmarks and the theme are saved in localStorage. Skeleton cards fill the space while stories load, and separate error and empty states explain what happened when a request fails or a search finds nothing.",
      ],
    },
  ],

  "expense-tracker": [
    {
      heading: "What it does",
      paragraphs: [
        "Expense Tracker records income and spending in one place, with amounts shown in Nepali rupees. You can add, edit and delete entries, and filter them by search, category, type and month.",
        "The home dashboard gives a monthly snapshot of income, spending and what is left of your budget. A separate budget page sets a monthly limit and limits for each category, so you can see where money goes before it runs out.",
      ],
    },
    {
      heading: "How it is built",
      paragraphs: [
        "It is a React 19 app built with Vite, styled with Tailwind CSS and using React Router for its pages. A React Context holds every entry and budget and saves them to the browser's localStorage, so the app needs no account or server, and your data stays on your device.",
        "Budget calculations sit in small helper hooks, separate from the components that display them, which keeps the pages simple and the maths easy to check.",
      ],
    },
    {
      heading: "Trade-offs",
      paragraphs: [
        "Keeping everything in the browser makes the app fast and private, but data does not sync between devices, and clearing site data resets it. Monthly figures follow your device's date.",
      ],
    },
  ],

  articlehub: [
    {
      heading: "What it does",
      paragraphs: [
        "ArticleHub is a blog platform I built for the Web Technology course (BIT233) in my BIT degree at Texas College of Management and IT. People can register, write and publish articles in eight categories, edit or delete their own posts, and comment on anyone's.",
        "Readers can search by keyword, category, author and date range, filter the home page by category, and sort by newest, oldest or most discussed. Each user has a profile page and a dashboard of their own posts.",
      ],
    },
    {
      heading: "How it is built",
      paragraphs: [
        "It is a Flask app with SQLAlchemy models for users, posts and comments, and pages rendered on the server with Jinja templates. Lists are paginated six posts at a time, and there are custom 404 and 500 pages.",
        "Passwords are hashed with Werkzeug, forms are protected against cross-site request forgery with Flask-WTF, and only the author can edit a post or comment. Authors can delete their own, and an admin can remove any of them. It is hosted on PythonAnywhere.",
      ],
    },
    {
      heading: "What it covers",
      paragraphs: [
        "It brings the core of a server-rendered web app together in one project: sessions, database design, form validation and access checks, without a frontend framework doing any of the work.",
      ],
    },
  ],

  "taskflow-kanban-manager": [
    {
      heading: "What it does",
      paragraphs: [
        "TaskFlow is a Kanban board for planning your own work. Tasks move between Backlog, In Progress and Completed by drag and drop, and each one has a priority (low, medium or high) and a deadline with a date and time.",
        "Cards change colour when a deadline is close or has passed, the board can be filtered by priority, and an overview shows how many tasks are in each state.",
      ],
    },
    {
      heading: "How it is built",
      paragraphs: [
        "It is a frontend-only React app built with Vite and Tailwind CSS. Drag and drop uses @hello-pangea/dnd, deadlines are worked out with date-fns, and react-hot-toast confirms each action.",
        "There is no backend or database: a short profile form starts the board, and every create, edit, delete and drag is saved to localStorage straight away. That keeps deployment to a single static build on Vercel with no environment variables.",
      ],
    },
    {
      heading: "Trade-offs",
      paragraphs: [
        "Storing data in the browser means tasks stay on one device and are not shared between people. For a personal planner that is a fair trade for zero setup and instant loading.",
      ],
    },
  ],

  portfolio: [
    {
      heading: "Why it is built this way",
      paragraphs: [
        "A portfolio has to load fast and be readable by search engines and link previews, not only by people with JavaScript running. So every page here is prerendered to static HTML at build time and then becomes interactive in the browser.",
      ],
    },
    {
      heading: "How it is built",
      paragraphs: [
        "It uses React 19, TypeScript, Vite 7, Tailwind CSS v4, React Router v7 and Motion. A custom build step renders every route on the server, writes its HTML with the page's own title, description and structured data, preloads the code that page needs, and generates the sitemap.",
        "The design runs on tokens for colour, spacing and motion, with dark and light themes and a single animation curve across the site. Fonts and images are prepared at build time, and the profile photo is served in AVIF and WebP at several sizes.",
      ],
    },
    {
      heading: "What it shows",
      paragraphs: [
        "Projects, skills and contact details live in one data file, so each project page, the sitemap and the search engine data are generated from the same source and stay in sync. The contact form sends messages through Formspree.",
      ],
    },
  ],
};
