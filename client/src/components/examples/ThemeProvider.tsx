import { ThemeProvider } from '../ThemeProvider';
import IOSSwitch from '../IOSSwitch';

export default function ThemeProviderExample() {
  return (
    <ThemeProvider>
      <div className="p-6 bg-background text-foreground min-h-screen">
        <h2 className="text-2xl font-bold mb-4">Theme Provider Example</h2>
        <p className="text-muted-foreground">Providing theme context to child components</p>
      </div>
    </ThemeProvider>
  );
}