import React from "react";
import dltImg from "../../pic/Frame.png";

const SelectedCard = ({ player, removePlayer }) => {
  // console.log(player);

  const handleReamove = () => {
    removePlayer(player)
  };
  return (
    <div className="p-2 border-1 border-gray-500 rounded-xl flex justify-between items-center mt-4">
      <div className="flex items-center gap-2">
        <img
          className="h-[50px] w-[50px] rounded-xl"
          src={player.player_img}
          alt=""
        />
        <div>
          <h1 className="font-bold">{player.player_name}</h1>
          <p className="text-xs text-gray-500">{player.playing_role}</p>
        </div>
      </div>
      <div>
        <button className="cursor-pointer" onClick={handleReamove}>
          <img src={dltImg} alt="" />
        </button>
      </div>
    </div>
  );
};

export default SelectedCard;
