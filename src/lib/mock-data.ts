export interface MockSubject {
  id: number;
  name: string;
  slug: string;
  topic_count: number;
}

export const MOCK_SUBJECTS: MockSubject[] = [
  { id: 1, name: "Mathematics", slug: "mathematics", topic_count: 124 },
  { id: 2, name: "Physics", slug: "physics", topic_count: 98 },
  { id: 3, name: "Chemistry", slug: "chemistry", topic_count: 86 },
  { id: 4, name: "Biology", slug: "biology", topic_count: 112 },
  { id: 5, name: "English", slug: "english", topic_count: 74 },
  { id: 6, name: "History", slug: "history", topic_count: 68 },
];

export const MOCK_QUESTIONS = {
  mathematics: [
    { text: "2 + 2 × 2 =", options: ["6", "8", "4", "10"], answer: 0 },
    { text: "√144 =", options: ["12", "14", "10", "16"], answer: 0 },
    { text: "15% of 200 =", options: ["20", "30", "40", "50"], answer: 1 },
  ],
  physics: [
    { text: "Speed of light ≈", options: ["300,000 km/s", "150,000 km/s", "500,000 km/s", "1,000 km/s"], answer: 0 },
    { text: "Unit of force is", options: ["Newton", "Joule", "Watt", "Pascal"], answer: 0 },
    { text: "Gravity on Earth ≈", options: ["9.8 m/s²", "10 m/s²", "9.81 m/s²", "9 m/s²"], answer: 0 },
  ],
};

export const MOCK_LEADERBOARD = [
  { username: "A. Karimova", current_streak: 12, rank: 1 },
  { username: "B. Aliyev", current_streak: 9, rank: 2 },
  { username: "C. Nazarov", current_streak: 7, rank: 3 },
  { username: "D. Sultonov", current_streak: 5, rank: 4 },
  { username: "E. Rahimova", current_streak: 4, rank: 5 },
];

export const MOCK_PROGRESS = {
  subjects: MOCK_SUBJECTS.map((s, i) => ({
    subject_id: s.id,
    subject_name: s.name,
    total_attempts: [42, 30, 24, 36, 18, 22][i],
    correct_attempts: [34, 22, 18, 28, 14, 16][i],
    accuracy: [0.81, 0.73, 0.75, 0.78, 0.78, 0.73][i],
    weak_topics: [] as string[],
  })),
  total_attempts: 172,
  total_correct: 132,
  overall_accuracy: 0.77,
};

export const MOCK_TODAY_TASK = {
  id: 1,
  date: new Date().toISOString().split("T")[0],
  completed: false,
  created_at: new Date().toISOString(),
  question: {
    id: 1,
    text: "2 + 2 × 2 =",
    difficulty: "easy",
    topic_name: "Arithmetic",
    subject_name: "Mathematics",
    options: [
      { id: 1, text: "6" },
      { id: 2, text: "8" },
      { id: 3, text: "4" },
      { id: 4, text: "10" },
    ],
  },
};

export const BACKEND_UNAVAILABLE_MESSAGE =
  "Backend is unreachable — showing demo preview data. Start the backend to see live data.";
