import React, { useState } from "react";
import { ClickStrenght, Money } from "../atomsss";
import { useAtom, useAtomValue, useSetAtom } from "jotai";

function UpgradeMenu() {
  const [money, setMoney] = useAtom(Money);
  const setClick = useSetAtom(ClickStrenght);
  const upgradeClickList = [
    { id: 1, level: 1, title: "test1", cost: 20, add: 10 },
    { id: 2, level: 1, title: "test2", cost: 4, add: 4 },
    { id: 3, level: 1, title: "test3", cost: 1, add: 2 },
  ];
  const [upgrades, setUpgrades] = useState(upgradeClickList);
  const tryToBuy = (upgrade) => {
    if (money < upgrade.cost) {
      console.log("Money not enough");
    } else {
      setClick((c) => c + upgrade.add);
      setMoney((c) => c - upgrade.cost);

      const updatedUpgrade = {
        ...upgrade,
        level: upgrade.level + 1,
        cost: upgrade.cost * 2 + upgrade.add,
        add: upgrade.add * 1.5,
      };

      setUpgrades(prevUpgrades => {
        return prevUpgrades.map(prevupgrade => {
            return upgrade.id === prevupgrade.id ? updatedUpgrade : prevupgrade;
        })
      })
      console.log(upgrades)
    }
  };

  return (
    <div className="upgrademenu">
      <p className="upgrademenu--title">Click</p>
      {upgrades.map((upgrade) => (
        <div key={upgrade.id} className="upgradecontainer">
          <p className="upgrade--title">level {upgrade.level}</p>
          <p className="upgrade--title">{upgrade.title}</p>
          <p className="upgrade--cost"> cost {upgrade.cost}</p>
          <p className="upgrade--add">add {upgrade.add}</p>
          <button onClick={() => tryToBuy(upgrade)}>buy</button>
        </div>
      ))}
    </div>
  );
}

export default UpgradeMenu;
