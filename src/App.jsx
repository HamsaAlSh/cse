import { AuthProvider } from './context/AuthContext';
import { AppRoutes } from './routes/AppRoutes';
import InstallButton from './components/InstallButton';

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
      <InstallButton />
    </AuthProvider>
  );
}

export default App;