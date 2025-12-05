import ClickArea from './components/ClickArea'
import './App.scss'
import { Provider } from 'jotai'
import AnotherCounter from './components/test1'
import UpgradeMenu from './components/UpgradeMenu'

function App() {
  return (
    <>
      <Provider>
        <div className="container">
          <ClickArea />
          <AnotherCounter />
          <UpgradeMenu />
        </div>
      </Provider>
    </>
  );
}

export default App
