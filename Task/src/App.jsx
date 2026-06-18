import Counter from './Component/Counter';
import Toggle from './Component/Toggle';
import InputField from './Component/InputField';
import PasswordToggle from './Component/PasswordToggle';

function App() {
  return (
    <div>
      <h1>useState Examples</h1>

      <Counter />
      <hr />

      <Toggle />
      <hr />

      <InputField />
      <hr />

      <PasswordToggle />
    </div>
  );
}

export default App;