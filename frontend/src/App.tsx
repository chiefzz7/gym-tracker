import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import { ProtectedRoute } from "@/routes/ProtectedRoute";
import { DashboardLayout } from "@/components/layout/DashboardLayout";

import { LoginPage } from "@/pages/auth/LoginPage";
import { RegisterPage } from "@/pages/auth/RegisterPage";
import { ForgotPasswordPage } from "@/pages/auth/ForgotPasswordPage";
import { ResetPasswordPage } from "@/pages/auth/ResetPasswordPage";
import { DashboardPage } from "@/pages/dashboard/DashboardPage";
import { WorkoutSheetListPage } from "@/pages/workoutSheets/WorkoutSheetListPage";
import { WorkoutSheetDetailPage } from "@/pages/workoutSheets/WorkoutSheetDetailPage";
import { ReadyWorkoutsPage } from "@/pages/readyWorkouts/ReadyWorkoutsPage";
import { ExerciseLibraryPage } from "@/pages/exercises/ExerciseLibraryPage";
import { HistoryPage } from "@/pages/history/HistoryPage";

// Cada página de autenticação já embrulha seu conteúdo em <AuthLayout>
// internamente (com título/subtítulo próprios), então as rotas abaixo só
// precisam renderizar a página — evita duplicar o layout duas vezes.
export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Rotas públicas de autenticação */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/cadastro" element={<RegisterPage />} />
          <Route path="/esqueci-a-senha" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />

          {/* Rotas privadas */}
          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/fichas" element={<WorkoutSheetListPage />} />
              <Route path="/fichas/:id" element={<WorkoutSheetDetailPage />} />
              <Route path="/treinos-prontos" element={<ReadyWorkoutsPage />} />
              <Route path="/exercicios" element={<ExerciseLibraryPage />} />
              <Route path="/historico" element={<HistoryPage />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
