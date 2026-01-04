// Styling in react component with css


// 1. External
// 2. Modules
// 3. Inline

import ButtonExternal from './ButtonExternal.jsx';
import ButtonModule from './modules/ButtonModule.jsx';
import ButtonInline from './ButtonInline.jsx';

function App() {
  return (
    <>
      <ButtonExternal />
      <ButtonModule />
      <ButtonInline />
    </>
  );
}

export default App
