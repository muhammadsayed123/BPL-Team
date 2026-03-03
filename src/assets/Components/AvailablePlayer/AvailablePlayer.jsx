import React, { use } from "react";
import PlayerCard from "../PlayerCard/PlayerCard";


const AvailablePlayer = ({ playerPromise ,setAvailableBalance,availableBalance,setPurchasedPlayer,purchasedPlayer}) => {
  const playerData = use(playerPromise);
  console.log(playerData);

  return (
    <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">

      {
      playerData.map(player=><PlayerCard setPurchasedPlayer={setPurchasedPlayer} purchasedPlayer={purchasedPlayer} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} player={player}></PlayerCard>)
      }
    </div>
  );
};

export default AvailablePlayer;
