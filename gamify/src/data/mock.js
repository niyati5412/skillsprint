export const user = {
  name: "Niyati Sood",
  handle: "@niyati.codes",
  avatarSeed: "NS",
  level: 14,
  xp: 2380,
  xpToNext: 3000,
  coins: 1240,
  streak: 27,
  rank: 8,
  title: "Data Structures Adept",
};

export const weeklyXP = [
  { day: "Mon", xp: 220 },
  { day: "Tue", xp: 340 },
  { day: "Wed", xp: 180 },
  { day: "Thu", xp: 410 },
  { day: "Fri", xp: 260 },
  { day: "Sat", xp: 500 },
  { day: "Sun", xp: 470 },
];

export const skillRadar = [
  { skill: "Arrays", value: 82 },
  { skill: "Trees", value: 64 },
  { skill: "Graphs", value: 45 },
  { skill: "DP", value: 38 },
  { skill: "System Design", value: 58 },
  { skill: "OOP", value: 74 },
];

export const missions = [
  {
    id: 1,
    title: "Clear 5 Array problems",
    category: "DSA",
    xp: 120,
    coins: 30,
    progress: 3,
    total: 5,
    difficulty: "Easy",
  },
  {
    id: 2,
    title: "Finish System Design Module 1",
    category: "System Design",
    xp: 200,
    coins: 50,
    progress: 1,
    total: 1,
    difficulty: "Medium",
    completed: true,
  },
  {
    id: 3,
    title: "Watch CNN Basics lecture",
    category: "AI/ML",
    xp: 90,
    coins: 20,
    progress: 0,
    total: 1,
    difficulty: "Easy",
  },
  {
    id: 4,
    title: "Solve a Boss Challenge: Dijkstra",
    category: "DSA",
    xp: 300,
    coins: 80,
    progress: 0,
    total: 1,
    difficulty: "Hard",
    boss: true,
  },
];

export const leaderboard = [
  { rank: 1, name: "Aarav Mehta", xp: 15420, streak: 61, badge: "gold" },
  { rank: 2, name: "Priya Nair", xp: 14980, streak: 44, badge: "silver" },
  { rank: 3, name: "Kabir Rao", xp: 14210, streak: 39, badge: "bronze" },
  { rank: 4, name: "Sana Iqbal", xp: 12870, streak: 28 },
  { rank: 5, name: "Devansh Gupta", xp: 11640, streak: 33 },
  { rank: 6, name: "Ritika Sharma", xp: 10990, streak: 19 },
  { rank: 7, name: "Mikash Bansal", xp: 10210, streak: 22 },
  { rank: 8, name: "Niyati Sood", xp: 9840, streak: 27, you: true },
  { rank: 9, name: "Mehak Kapoor", xp: 9420, streak: 15 },
  { rank: 10, name: "Yash Verma", xp: 8990, streak: 12 },
];

export const achievements = [
  { id: 1, title: "First Blood", desc: "Solved your first problem", tier: "bronze", unlocked: true },
  { id: 2, title: "7-Day Fire", desc: "Maintained a 7 day streak", tier: "silver", unlocked: true },
  { id: 3, title: "Tree Whisperer", desc: "Solved 20 tree problems", tier: "silver", unlocked: true },
  { id: 4, title: "Boss Slayer", desc: "Cleared a Boss Challenge", tier: "gold", unlocked: true },
  { id: 5, title: "Marathoner", desc: "30 day streak", tier: "gold", unlocked: false, progress: 27, total: 30 },
  { id: 6, title: "Graph Theory God", desc: "Mastered all graph algorithms", tier: "platinum", unlocked: false, progress: 6, total: 12 },
  { id: 7, title: "Perfectionist", desc: "100% on a mock interview", tier: "gold", unlocked: false, progress: 0, total: 1 },
  { id: 8, title: "Community Pillar", desc: "Helped 10 peers in forums", tier: "silver", unlocked: false, progress: 4, total: 10 },
];

export const skillTree = [
  { id: "arrays", title: "Arrays & Strings", tier: 1, status: "mastered", x: 10, y: 70 },
  { id: "recursion", title: "Recursion", tier: 1, status: "mastered", x: 30, y: 40 },
  { id: "linkedlist", title: "Linked Lists", tier: 2, status: "mastered", x: 30, y: 90 },
  { id: "trees", title: "Trees & BST", tier: 2, status: "active", x: 50, y: 55 },
  { id: "heaps", title: "Heaps", tier: 3, status: "active", x: 50, y: 20 },
  { id: "graphs", title: "Graphs", tier: 3, status: "locked", x: 70, y: 70 },
  { id: "dp", title: "Dynamic Programming", tier: 4, status: "locked", x: 90, y: 45 },
  { id: "sysdesign", title: "System Design", tier: 4, status: "locked", x: 70, y: 20 },
];

export const courses = [
  { id: 1, title: "DSA in Java: Zero to Placement Ready", author: "Chitkara Faculty", hours: 42, xp: 1800, level: "Beginner", tags: ["DSA", "Java"], progress: 62 },
  { id: 2, title: "System Design Fundamentals", author: "Mustakim Shaikh", hours: 18, xp: 900, level: "Intermediate", tags: ["System Design"], progress: 24 },
  { id: 3, title: "CNNs for Computer Vision", author: "AIML Dept", hours: 12, xp: 600, level: "Beginner", tags: ["AI/ML"], progress: 8 },
  { id: 4, title: "Full-Stack with MERN", author: "Community", hours: 30, xp: 1400, level: "Intermediate", tags: ["Web Dev"], progress: 71 },
  { id: 5, title: "Numerical Aptitude Sprint", author: "Placement Cell", hours: 8, xp: 400, level: "Beginner", tags: ["Aptitude"], progress: 45 },
  { id: 6, title: "Graph Algorithms Deep Dive", author: "NeetCode-style", hours: 16, xp: 1000, level: "Advanced", tags: ["DSA"], progress: 0 },
];

export const streakHeatmap = Array.from({ length: 119 }, (_, i) => ({
  day: i,
  intensity: Math.random() > 0.18 ? Math.ceil(Math.random() * 4) : 0,
}));

export const friends = [
  { id: 1, name: "Mikash Bansal", status: "online", xp: 10210, activity: "Solving Graphs" },
  { id: 2, name: "Mehak Kapoor", status: "online", xp: 9420, activity: "In Study Room" },
  { id: 3, name: "Priya Nair", status: "offline", xp: 14980, activity: "Last seen 2h ago" },
  { id: 4, name: "Devansh Gupta", status: "online", xp: 11640, activity: "Reviewing Flashcards" },
  { id: 5, name: "Sana Iqbal", status: "offline", xp: 12870, activity: "Last seen 1d ago" },
];

export const notifications = [
  { id: 1, type: "achievement", text: "You unlocked 'Boss Slayer'", time: "2m ago" },
  { id: 2, type: "friend", text: "Mikash Bansal challenged you to a duel", time: "1h ago" },
  { id: 3, type: "streak", text: "Your streak is at risk — study today!", time: "3h ago" },
  { id: 4, type: "reward", text: "Weekly chest is ready to open", time: "6h ago" },
  { id: 5, type: "system", text: "New course: Graph Algorithms Deep Dive", time: "1d ago" },
];

export const rewards = [
  { id: 1, title: "7-Day XP Boost", desc: "1.5x XP on every mission", cost: 400, icon: "zap" },
  { id: 2, title: "Streak Freeze", desc: "Protects your streak for 1 day", cost: 150, icon: "snowflake" },
  { id: 3, title: "Mystery Box", desc: "Random reward, could be huge", cost: 250, icon: "gift" },
  { id: 4, title: "Profile Aura: Nebula", desc: "Animated profile background", cost: 600, icon: "sparkles" },
  { id: 5, title: "Skip Token", desc: "Skip one daily mission, keep streak", cost: 300, icon: "fast-forward" },
  { id: 6, title: "Custom Title", desc: "Set a custom profile title", cost: 500, icon: "badge-check" },
];
