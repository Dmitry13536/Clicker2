import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import ClickArea from './components/ClickArea'
import './App.scss'
import Counter from './components/test'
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
