import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import AuthProvider from "./auth/AuthContext";
import ProtectedRoute from "./auth/ProtectedRoute";
import Header from "./pages/header"
import Sidebar from "./pages/sidebar";
import Login from "./pages/login";
import Registration from "./pages/registration";
import ForgetPassword from "./pages/forget-password";
import ResetPassword from "./pages/reset-password";
import Dashboard from "./pages/dashboard";
import AddCompany from "./pages/add-company";
import ViewCompany from "./pages/view-company";
import UpdateCompany from "./pages/update-company";
import AddDeal from "./pages/add-deal";
import ViewDeal from "./pages/view-deal";
import UpdateDeal from "./pages/update-deal";
import AddTransaction from "./pages/add-transaction";
import ViewTransaction from "./pages/view-transaction";
import UpdateTransaction from "./pages/update-transaction";
import AddContact from "./pages/add-contact";
import ViewContact from "./pages/view-contact";
import UpdateContact from "./pages/update-contact";
import AddChat from "./pages/add-chat";
import ViewChat from "./pages/view-chat";
import UpdateChat from "./pages/update-chat";
import AddChatParticipant from "./pages/add-chatParticipant";
import ViewChatParticipant from "./pages/view-chatParticipant";
import UpdateChatParticipant from "./pages/update-chatParticipant";
import AddMessage from "./pages/add-message";
import ViewMessage from "./pages/view-message";
import UpdateMessage from "./pages/update-message";
import AddActivityLogs from "./pages/add-activitylogs";
import ViewActivityLogs from "./pages/view-activitylogs";
import UpdateActivityLogs from "./pages/update-activitylogs";
import AddTask from "./pages/add-task";
import ViewTask from "./pages/view-task";
import UpdateTask from "./pages/update-task";
import AddNotification from "./pages/add-notification";
import ViewNotification from "./pages/view-notification";
import UpdateNotification from "./pages/update-notification";
import AddFile from "./pages/add-file";
import ViewFile from "./pages/view-file";
import UpdateFile from "./pages/update-file";
import AddTag from "./pages/add-tag";
import ViewTag from "./pages/view-tag";
import UpdateTag from "./pages/update-tag";
import AddDealTag from "./pages/add-dealtag";
import ViewDealTag from "./pages/view-dealtag";
import UpdateDealTag from "./pages/update-dealtag";
import Chat from "./pages/Chat";

function AppContent() {
  const [sidebarOpen, setSidebarOpen] = React.useState(window.innerWidth > 768);
  const location = useLocation();
  const hideSidebarPaths = ["/", "/login", "/registration", "/forget-password", "/reset-password"];
  const hideHeaderPath = ["/", "/login", "/registration", "/forget-password", "/reset-password"]
  const shouldHideSidebar = hideSidebarPaths.includes(location.pathname.toLocaleLowerCase());
  const shouldHideHeader = hideHeaderPath.includes(location.pathname.toLocaleLowerCase());


  return (
    <AuthProvider>
      {!shouldHideSidebar && <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />}
      <div className={`main-content ${sidebarOpen ? "sidebar-open" : "sidebar-closed"} ${shouldHideSidebar ? "no-sidebar" : ""}`}>
        {!shouldHideHeader && <Header setSidebarOpen={setSidebarOpen} />}
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forget-password" element={<ForgetPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/registration" element={<Registration />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/add-company" element={<ProtectedRoute><AddCompany /></ProtectedRoute>} />
          <Route path="/view-company" element={<ProtectedRoute><ViewCompany /></ProtectedRoute>} />
          <Route path="/update-company/:id" element={<ProtectedRoute><UpdateCompany /></ProtectedRoute>} />
          <Route path="/add-deal" element={<ProtectedRoute><AddDeal /></ProtectedRoute>} />
          <Route path="/view-deal" element={<ProtectedRoute><ViewDeal /></ProtectedRoute>} />
          <Route path="/update-deal/:id" element={<ProtectedRoute><UpdateDeal /></ProtectedRoute>} />
          <Route path="/add-transaction" element={<ProtectedRoute><AddTransaction /></ProtectedRoute>} />
          <Route path="/view-transaction" element={<ProtectedRoute><ViewTransaction /></ProtectedRoute>} />
          <Route path="/update-transaction/:id" element={<ProtectedRoute><UpdateTransaction /></ProtectedRoute>} />
          <Route path="/add-contact" element={<ProtectedRoute><AddContact /></ProtectedRoute>} />
          <Route path="/view-contact" element={<ProtectedRoute><ViewContact /></ProtectedRoute>} />
          <Route path="/update-contact/:id" element={<ProtectedRoute><UpdateContact /></ProtectedRoute>} />
          <Route path="/add-chat" element={<ProtectedRoute><AddChat /></ProtectedRoute>} />
          <Route path="/view-chat" element={<ProtectedRoute><ViewChat /></ProtectedRoute>} />
          <Route path="/update-chat/:id" element={<ProtectedRoute><UpdateChat /></ProtectedRoute>} />
          <Route path="/add-chatParticipant" element={<ProtectedRoute><AddChatParticipant /></ProtectedRoute>} />
          <Route path="/view-chatParticipant" element={<ProtectedRoute><ViewChatParticipant /></ProtectedRoute>} />
          <Route path="/update-chatParticipant/:id" element={<ProtectedRoute><UpdateChatParticipant /></ProtectedRoute>} />
          <Route path="/add-message" element={<ProtectedRoute><AddMessage /></ProtectedRoute>} />
          <Route path="/view-message" element={<ProtectedRoute><ViewMessage /></ProtectedRoute>} />
          <Route path="/update-message/:id" element={<ProtectedRoute><UpdateMessage /></ProtectedRoute>} />
          <Route path="/add-activitylogs" element={<ProtectedRoute><AddActivityLogs /></ProtectedRoute>} />
          <Route path="/view-activitylogs" element={<ProtectedRoute><ViewActivityLogs /></ProtectedRoute>} />
          <Route path="/update-activitylogs/:id" element={<ProtectedRoute><UpdateActivityLogs /></ProtectedRoute>} />
          <Route path="/add-task" element={<ProtectedRoute><AddTask /></ProtectedRoute>} />
          <Route path="/view-task" element={<ProtectedRoute><ViewTask /></ProtectedRoute>} />
          <Route path="/update-task/:id" element={<ProtectedRoute><UpdateTask /></ProtectedRoute>} />
          <Route path="/add-notification" element={<ProtectedRoute><AddNotification /></ProtectedRoute>} />
          <Route path="/view-notification" element={<ProtectedRoute><ViewNotification /></ProtectedRoute>} />
          <Route path="/update-notification/:id" element={<ProtectedRoute><UpdateNotification /></ProtectedRoute>} />
          <Route path="/add-file" element={<ProtectedRoute><AddFile /></ProtectedRoute>} />
          <Route path="/view-file" element={<ProtectedRoute><ViewFile /></ProtectedRoute>} />
          <Route path="/update-file/:id" element={<ProtectedRoute><UpdateFile /></ProtectedRoute>} />
          <Route path="/add-tag" element={<ProtectedRoute><AddTag /></ProtectedRoute>} />
          <Route path="/view-tag" element={<ProtectedRoute><ViewTag /></ProtectedRoute>} />
          <Route path="/update-tag/:id" element={<ProtectedRoute><UpdateTag /></ProtectedRoute>} />
          <Route path="/add-dealtag" element={<ProtectedRoute><AddDealTag /></ProtectedRoute>} />
          <Route path="/view-dealtag" element={<ProtectedRoute><ViewDealTag /></ProtectedRoute>} />
          <Route path="/Chat" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
        </Routes>
      </div>
    </AuthProvider>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;