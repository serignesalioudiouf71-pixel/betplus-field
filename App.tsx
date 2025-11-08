
import React, { useState } from 'react';
import { DataProvider, useData } from './hooks/useOfflineStore';
import DashboardScreen from './screens/DashboardScreen';
import ProjectsScreen from './screens/ProjectsScreen';
import ProjectDetailScreen from './screens/ProjectDetailScreen';
import MapScreen from './screens/MapScreen';
import LaboratoryScreen from './screens/LaboratoryScreen';
import ReportsScreen from './screens/ReportsScreen';
import SettingsScreen from './screens/SettingsScreen';
import { Screen, Project } from './types';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import { User } from 'lucide-react';

const AppContent: React.FC = () => {
    const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.Dashboard);
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const { syncToServer, syncQueue, isOnline } = useData();

    const navigateToProject = (project: Project) => {
        setSelectedProject(project);
        setCurrentScreen(Screen.ProjectDetail);
    };

    const handleNavigation = (screen: Screen) => {
        setSelectedProject(null);
        setCurrentScreen(screen);
    }

    const renderScreen = () => {
        switch (currentScreen) {
            case Screen.Dashboard:
                return <DashboardScreen />;
            case Screen.Projects:
                return <ProjectsScreen onSelectProject={navigateToProject} />;
            case Screen.ProjectDetail:
                if (selectedProject) {
                    return <ProjectDetailScreen project={selectedProject} onBack={() => handleNavigation(Screen.Projects)} />;
                }
                return <ProjectsScreen onSelectProject={navigateToProject} />; // Fallback
            case Screen.Map:
                return <MapScreen />;
            case Screen.Laboratory:
                return <LaboratoryScreen />;
            case Screen.Reports:
                return <ReportsScreen />;
            case Screen.Settings:
                return <SettingsScreen />;
            default:
                return <DashboardScreen />;
        }
    };

    const currentUser = {
        nom: "Ibrahima Fall",
        role: "Ingénieur Géotech.",
        avatar: <User className="w-8 h-8 text-white" />
    };

    return (
        <div className="flex h-screen bg-gray-100 font-sans">
            <Sidebar activeScreen={currentScreen} onNavigate={handleNavigation} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Header
                    user={currentUser}
                    syncStatus={{ pending: syncQueue.length, isOnline }}
                    onSync={syncToServer}
                    onLogoClick={() => handleNavigation(Screen.Dashboard)}
                />
                <main className="flex-1 overflow-y-auto bg-gray-50">
                    <div className="w-full max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
                        {renderScreen()}
                    </div>
                </main>
            </div>
        </div>
    );
};


const App: React.FC = () => {
    return (
        <DataProvider>
            <AppContent />
        </DataProvider>
    );
};

export default App;