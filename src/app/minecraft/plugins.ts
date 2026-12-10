import type { Project } from "@/components/projects";

export type Plugin = Project;

export const PALACE_GITHUB = "https://github.com/PalaceInteractiveArchive";

/** Software written for the Palace Network (formerly MCMagic), 2013–2021. */
export const PALACE_PLUGINS: Plugin[] = [
  {
    id: "show",
    name: "Show",
    kind: "Spigot Plugin",
    tagline: "Fireworks shows, fountains, animatronics, and ride sequences.",
    description: [
      "The most popular area of the Minecraft server was the interactive recreation of Walt Disney World that we had built. Later on this expanded to include Disneyland and Universal Orlando. All of these theme parks had functioning rides, sound effects, and audio tracks. One of the most fascinating aspects of the theme parks, however, were the recreations of the firework shows from the real parks.",
      "Originally, the \"Wishes\" show was run by hand, with staff flying around invisible and launching fireworks themselves. In 2013 the server got its first show plugin, which played shows from specially formatted text files. I later rewrote it and greatly expanded what it could do, powering stage shows and ride sequences well beyond Wishes.",
      "The show files themselves were written by a team of Show Techs, who I worked with closely on new features and the file format. Some show files grew to over a million lines of block-changes.",
    ],
    features: [
      "Colored water fountains",
      "Animatronics moving along set paths",
      "Schematic pasting",
      "A wide variety of firework effects",
      "Sequences for rides",
    ],
    tags: ["Java", "Minecraft"],
    links: [
      { label: "Source", href: `${PALACE_GITHUB}/Show` },
      { label: "Show files", href: `${PALACE_GITHUB}/Show-Files` },
    ],
  },
  {
    id: "dashboard",
    name: "Dashboard",
    kind: "Standalone",
    tagline: "Central network management service connecting every proxy.",
    description: [
      "Minecraft doesn't scale to hundreds of players on its own, so networks put many servers behind proxies like BungeeCord. A single proxy eventually hit its capacity and reliability limits, but splitting players across multiple proxies meant they could no longer chat or message each other.",
      "Dashboard was my proposed solution: a Java websocket server that every proxy forwarded chat and command packets to, so cross-server features worked no matter which proxy a player was on. It let the network run as many proxies and servers as it needed.",
    ],
    features: [
      "Cross-proxy chat and messaging",
      "Friends lists and party chats",
      "Event queueing across servers",
      "Global moderation tools",
    ],
    tags: ["Java", "WebSockets"],
    links: [{ label: "Source", href: `${PALACE_GITHUB}/Dashboard` }],
  },
  {
    id: "palacebungee",
    name: "PalaceBungee",
    kind: "BungeeCord Plugin",
    tagline: "Proxy plugin from the RabbitMQ network redesign.",
    description: [
      "Dashboard eventually became a single point of failure: if it went down, players couldn't connect, chat stopped working, and its features disappeared. I led the design of a decentralized replacement where servers, proxies, and external services communicated over RabbitMQ message queues.",
      "PalaceBungee ran on each BungeeCord proxy. State that had previously lived in Dashboard's memory, like active parties, moved into MongoDB, and the /party commands and half of the queue system moved into PalaceBungee, with proxies coordinating over RabbitMQ.",
    ],
    tags: ["Java", "BungeeCord", "RabbitMQ", "MongoDB"],
    links: [{ label: "Source", href: `${PALACE_GITHUB}/PalaceBungee` }],
  },
  {
    id: "parkmanager",
    name: "ParkManager",
    kind: "Spigot Plugin",
    tagline: "Park server plugin with cross-server inventories.",
    description: [
      "ParkManager ran on the theme park Minecraft servers. As part of the RabbitMQ redesign, it took over the other half of the queue system from Dashboard, plus all of the cross-server inventory handling.",
      "Servers synced inventories by talking directly to each other over RabbitMQ and storing the data in MongoDB, with no central service in between.",
    ],
    features: ["Cross-server personal inventories and lockers", "Queue system", "Autograph books", "Ride leaderboard"],
    tags: ["Java", "RabbitMQ", "MongoDB"],
    links: [{ label: "Source", href: `${PALACE_GITHUB}/ParkManager` }],
  },
  {
    id: "titan",
    name: "Titan",
    kind: "Standalone",
    tagline: "React admin panel for the network's staff.",
    description: [
      "Titan was an admin panel for staff members, with built-in tools for looking up players, reviewing chat history and moderation logs, and more. It also served as a central place to post updates to a team of over 100 volunteer staff.",
    ],
    features: ["Player lookup", "Chat history", "Moderation logs", "Staff announcements"],
    tags: ["React"],
    links: [{ label: "Source", href: `${PALACE_GITHUB}/Titan` }],
  },
  {
    id: "internal-api",
    name: "Internal API",
    kind: "Standalone",
    tagline: "TypeScript API at the center of the network.",
    description: [
      "The Internal API powered Titan's requests for user data, chat history, moderation logs, player stats, and admin authentication. It also replaced a legacy Discord bot, requiring players to link their Minecraft and Discord accounts before being able to chat in Discord (which cut down on spam), and it let the network's Minecraft servers log chat to MongoDB.",
      "Security was critical since this API was available on the public internet. The network didn't have the resources to require staff members to access Titan through a VPN, which meant both applications would be susceptible to attacks. We used Cloudflare as a Web Application Firewall and a layer of defense from DDoS attacks. Beyond that, we ensured all endpoints required authentication, and that passwords were hashed with secure cryptographic algorithms.",
    ],
    tags: ["TypeScript", "Express", "MongoDB", "Cloudflare"],
    links: [{ label: "Source", href: `${PALACE_GITHUB}/Internal-API` }],
  },
];

/** Plugins outside the Palace Network. */
export const OTHER_PLUGINS: Plugin[] = [];
