import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { PostsProvider } from "./contexts/PostsContext";

// Public pages
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";

// Student pages
import StudentHome from "./pages/StudentHome";
import Feed from "./pages/Feed";
import CreatePost from "./pages/CreatePost";
import PostView from "./pages/PostView";
import Profile from "./pages/Profile";
import Disciplines from "./pages/Disciplines";
import DisciplineDetail from "./pages/DisciplineDetail";
import Shop from "./pages/Shop";
import Ranking from "./pages/Ranking";
import Search from "./pages/Search";

// Admin pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminStudents from "./pages/admin/AdminStudents";
import AdminTeachers from "./pages/admin/AdminTeachers";
import AdminCourses from "./pages/admin/AdminCourses";
import AdminGrades from "./pages/admin/AdminGrades";
import AdminCalendar from "./pages/admin/AdminCalendar";
import AdminSettings from "./pages/admin/AdminSettings";

function ProtectedRoute({ component: Component, adminOnly = false }: { component: React.ComponentType; adminOnly?: boolean }) {
  const { isAuthenticated, user } = useAuth();
  const [, navigate] = useLocation();

  if (!isAuthenticated) {
    setTimeout(() => navigate("/login"), 0);
    return null;
  }

  if (adminOnly && user?.role !== "admin") {
    setTimeout(() => navigate("/home"), 0);
    return null;
  }

  return <Component />;
}

function Router() {
  return (
    <Switch>
      {/* Public */}
      <Route path="/" component={Landing} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />

      {/* Student */}
      <Route path="/home" component={() => <ProtectedRoute component={StudentHome} />} />
      <Route path="/feed" component={() => <ProtectedRoute component={Feed} />} />
      <Route path="/create-post" component={() => <ProtectedRoute component={CreatePost} />} />
      <Route path="/post/:id" component={() => <ProtectedRoute component={PostView} />} />
      <Route path="/profile" component={() => <ProtectedRoute component={Profile} />} />
      <Route path="/disciplines" component={() => <ProtectedRoute component={Disciplines} />} />
      <Route path="/discipline/:id" component={() => <ProtectedRoute component={DisciplineDetail} />} />
      <Route path="/shop" component={() => <ProtectedRoute component={Shop} />} />
      <Route path="/ranking" component={() => <ProtectedRoute component={Ranking} />} />
      <Route path="/search" component={() => <ProtectedRoute component={Search} />} />

      {/* Admin */}
      <Route path="/admin" component={() => <ProtectedRoute component={AdminDashboard} adminOnly />} />
      <Route path="/admin/students" component={() => <ProtectedRoute component={AdminStudents} adminOnly />} />
      <Route path="/admin/teachers" component={() => <ProtectedRoute component={AdminTeachers} adminOnly />} />
      <Route path="/admin/courses" component={() => <ProtectedRoute component={AdminCourses} adminOnly />} />
      <Route path="/admin/grades" component={() => <ProtectedRoute component={AdminGrades} adminOnly />} />
      <Route path="/admin/calendar" component={() => <ProtectedRoute component={AdminCalendar} adminOnly />} />
      <Route path="/admin/settings" component={() => <ProtectedRoute component={AdminSettings} adminOnly />} />

      {/* 404 */}
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark" switchable>
        <AuthProvider>
          <PostsProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
          </PostsProvider>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
