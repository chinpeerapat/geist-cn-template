# TooltipContext

Context provider for global tooltip control.

## Import

\`\`\`tsx
import { TooltipProvider } from '@vercel/geistcn/components/tooltip-context';
\`\`\`

## Usage

\`\`\`tsx
import { TooltipProvider, TooltipContext } from '@vercel/geistcn/components/tooltip-context';
import { useContext } from 'react';

// Wrap app with provider
<TooltipProvider>
  <App />
</TooltipProvider>

// Use context to control tooltips
function MyComponent() {
  const { forceShowTooltips, setForceShowTooltips } = useContext(TooltipContext);

  return (
    <button onClick={() => setForceShowTooltips(!forceShowTooltips)}>
      {forceShowTooltips ? 'Hide' : 'Show'} all tooltips
    </button>
  );
}
\`\`\`

## Context Value

- `forceShowTooltips` - Whether all tooltips should be shown
- `setForceShowTooltips` - Function to update the state: `(value: boolean) => void`

## Notes

- Provides global control to show/hide all tooltips
- Useful for debugging or accessibility testing
- All `Tooltip` components automatically use this context
- Initial value: `forceShowTooltips: false`
