import './App.css'
import { VaultHome } from './components/VaultHome';
import { VaultUnlock } from './components/VaultUnlock';
import { useVault } from './hooks/useVault';

function App() {
  const { isUnlocked } = useVault();

  return isUnlocked ? <VaultHome /> : <VaultUnlock />;
}

export default App
