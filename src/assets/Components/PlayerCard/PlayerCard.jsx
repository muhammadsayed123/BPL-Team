import React, { useState } from "react";
import userImg from "../../pic/Group.png";
import flagImg from "../../pic/report-1.png";
import { toast } from "react-toastify";

const PlayerCard = ({
  player,
  setAvailableBalance,
  availableBalance,
  purchasedPlayer,
  setPurchasedPlayer,
}) => {
  const [isSelected, setIsSelected] = useState(false);
  const handleSelected = (playerData) => {
    if (purchasedPlayer.length === 6) {
      toast("6 player already selected ...");
      return;
    }
    if (availableBalance < playerData.price) {
      
      toast("Tor tk sesh !!!");
      return;
    }
    setIsSelected(true);
    setAvailableBalance(availableBalance - playerData.price);
    setPurchasedPlayer([...purchasedPlayer, playerData]);
  };

  return (
    <div className="card bg-base-100 shadow-sm p-4">
      <figure>
        <img
          src={player.player_ig}
          alt="Player-Image"
          className="rounded-2xl"
        />
      </figure>
      <div className="mt-4">
        <div className="flex items-center gap-3">
          <img src={userImg} alt="" className="h-5 w-5" />
          <h2 className="card-title">{player.player_name}</h2>
        </div>
        <div className="flex justify-between border-b-1 pb-2 border-gray-300">
          <div className="flex items-center gap-2">
            <img src={flagImg} alt="" className="h-4 w-4" />
            <p className="text-gray-500">{player.player_country}</p>
          </div>
          <button className="btn">{player.playing_role}</button>
        </div>
        <div className="flex items-center justify-between font-semibold mt-2">
          <p className="">Rating</p>
          <p className="">{player.rating}</p>
        </div>

        <div className="flex items-center justify-between my-2">
          <h1 className="font-extrabold">{player.batting_style}</h1>
          <p className="font-semibold">{player.bowling_style}</p>
        </div>
        <div className="flex items-center justify-between">
          <h1 className="font-semibold">
            Price:$ <span>{player.price}</span>
          </h1>
          <button
            disabled={isSelected}
            onClick={() => {
              handleSelected(player);
            }}
            className="btn"
          >
            {isSelected === true ? "Selected" : "Choose player"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;
