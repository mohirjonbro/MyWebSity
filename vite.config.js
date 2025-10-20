import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react'; // 👈 bu muhim

export default defineConfig({
  plugins: [react()],
});
