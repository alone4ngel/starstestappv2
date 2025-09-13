import SettingsPage from '../SettingsPage';
import { ThemeProvider } from '../ThemeProvider';

export default function SettingsPageExample() {
  return (
    <ThemeProvider>
      <div className="bg-background min-h-screen">
        <SettingsPage />
      </div>
    </ThemeProvider>
  );
}