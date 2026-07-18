import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppShell from "./components/layout/AppShell";
import Landing from "./pages/Landing";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Missions from "./pages/Missions";
import Leaderboard from "./pages/Leaderboard";
import Achievements from "./pages/Achievements";
import SkillTree from "./pages/SkillTree";
import LearningJourney from "./pages/LearningJourney";
import CourseExplorer from "./pages/CourseExplorer";
import AIMentor from "./pages/AIMentor";
import StudyAnalytics from "./pages/StudyAnalytics";
import StudyCalendar from "./pages/StudyCalendar";
import StudyStreak from "./pages/StudyStreak";
import Challenges from "./pages/Challenges";
import RewardsStore from "./pages/RewardsStore";
import Friends from "./pages/Friends";
import Notifications from "./pages/Notifications";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Auth mode="login" />} />
        <Route path="/signup" element={<Auth mode="signup" />} />

        <Route path="/app" element={<AppShell />}>
          <Route index element={<Dashboard />} />
          <Route path="missions" element={<Missions />} />
          <Route path="leaderboard" element={<Leaderboard />} />
          <Route path="achievements" element={<Achievements />} />
          <Route path="skill-tree" element={<SkillTree />} />
          <Route path="journey" element={<LearningJourney />} />
          <Route path="courses" element={<CourseExplorer />} />
          <Route path="mentor" element={<AIMentor />} />
          <Route path="analytics" element={<StudyAnalytics />} />
          <Route path="calendar" element={<StudyCalendar />} />
          <Route path="streak" element={<StudyStreak />} />
          <Route path="challenges" element={<Challenges />} />
          <Route path="rewards" element={<RewardsStore />} />
          <Route path="friends" element={<Friends />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
