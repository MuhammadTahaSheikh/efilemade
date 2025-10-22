import React, { useState } from 'react';
import { Box, Grid } from '@mui/material';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { 
  TopBar, 
  MenuBar, 
  LeftColumn, 
  ProcessQueueSection, 
  BottomSection,
  DetectedSplitModal,
  LandingPage,
  SignIn,
  AboutUsAll,
  Contact
} from './components';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('landing'); // 'landing', 'signin', 'app'
  const [user, setUser] = useState(null);
  const [selectedEfiling, setSelectedEfiling] = useState('Pierre A Louis');
  const [selectedFile, setSelectedFile] = useState(null);
  const [processQueue, setProcessQueue] = useState([
    { id: 1, name: 'PETITION FOR DEC RELIEF.pdf', type: 'application/pdf', size: 245760 }
  ]);
  const [detectedSplitModalOpen, setDetectedSplitModalOpen] = useState(false);

  const efilingList = ['Pierre A Louis'];

  const handleFilesAdded = (files) => {
    setProcessQueue(prev => [...prev, ...files]);
  };

  const handleRemoveFile = (fileToRemove) => {
    setProcessQueue(prev => prev.filter(file => file !== fileToRemove));
    if (selectedFile === fileToRemove) {
      setSelectedFile(null);
    }
  };

  const handleEFileClick = (file) => {
    setSelectedFile(file);
    setDetectedSplitModalOpen(true);
  };

  const handleSplitOptionSelect = (option) => {
    console.log(`Selected option: ${option} for file:`, selectedFile);
    // Here you would implement the actual logic for each option
    alert(`You selected: ${option} for file: ${typeof selectedFile === 'string' ? selectedFile : selectedFile.name}`);
  };

  const handleGoToSignIn = () => {
    setCurrentView('signin');
  };

  const handleSignIn = (userData) => {
    setUser(userData);
    setCurrentView('app');
  };

  const handleBackToLanding = () => {
    setCurrentView('landing');
  };

  const handleSignOut = () => {
    setUser(null);
    setCurrentView('landing');
  };

  const handleGoToAboutUs = () => {
    setCurrentView('aboutus');
  };

  const handleGoToContact = () => {
    setCurrentView('contact');
  };

  // Render different views based on current state
  if (currentView === 'signin') {
    return <SignIn onSignIn={handleSignIn} onBackToLanding={handleBackToLanding} />;
  }

  if (currentView === 'app') {
    return (
      <Box className="app-container">
        {/* Top Bar */}
        <TopBar user={user} onSignOut={handleSignOut} />

        {/* Menu Bar */}
        <MenuBar />

        {/* Main Content Area */}
        <Box className="main-content">
          <Grid container spacing={2} className="content-grid">
            {/* Left Column */}
            <Grid item xs={4}>
              <LeftColumn 
                selectedEfiling={selectedEfiling}
                setSelectedEfiling={setSelectedEfiling}
                efilingList={efilingList}
                onEFileClick={handleEFileClick}
                selectedFile={selectedFile}
              />
            </Grid>

            {/* Right Column */}
            <Grid item xs={8}>
              <ProcessQueueSection 
                selectedFile={selectedFile}
                setSelectedFile={setSelectedFile}
                processQueue={processQueue}
              />
            </Grid>
          </Grid>
        </Box>

        {/* Bottom Section */}
        <BottomSection 
          onFilesAdded={handleFilesAdded}
          processQueue={processQueue}
        />

        {/* Detected Split Modal */}
        <DetectedSplitModal
          open={detectedSplitModalOpen}
          onClose={() => setDetectedSplitModalOpen(false)}
          onSelectOption={handleSplitOptionSelect}
          selectedFile={selectedFile}
        />
      </Box>
    );
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage onEnterApp={handleGoToSignIn} />} />
        <Route path="/about" element={<AboutUsAll />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;