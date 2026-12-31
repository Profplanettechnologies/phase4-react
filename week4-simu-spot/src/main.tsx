import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.tsx'
import { DEMO_API } from './demo'
import { BasketProvider } from './state/BasketProvider'
import { ThemeProvider } from './state/ThemeProvider'

// the pretend API: in dev, and in the live demo shop
async function startMockApi() {
  if (!DEMO_API) return;
  const { worker } = await import('./mocks/browser');
  await worker.start({ onUnhandledFrame: 'bypass' });
}

const queryClient = new QueryClient();

await startMockApi();   // before the first request

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <BrowserRouter useTransitions={false}>
          <BasketProvider>
            <App />
          </BasketProvider>
        </BrowserRouter>
      </ThemeProvider>
      <ReactQueryDevtools />
    </QueryClientProvider>
  </StrictMode>,
)
