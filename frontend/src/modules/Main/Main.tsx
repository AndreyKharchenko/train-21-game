import { useState } from "react"
import { createGame } from "../../api/endpoints/game";
import { useNavigate } from "react-router-dom";
import { StartGameButton } from "./components";
import styles from "./styles.module.scss";
import { StartGameModal } from "../../components";
import { useGame } from "../../hooks/useGame";

export const MainModule = () => {
  const navigate = useNavigate();
  const [isStartGameModal, setStartGameModal] = useState<boolean>(false);
  const { createOrJoinGame } = useGame();

  const onStartGame = () => {
    setStartGameModal(true);
  }

  const onCloseGameModal = () => {
    setStartGameModal(false);
  }

  const onSubmitStartGameModal = async (playerName: string) => {
    try {
      const game = await createGame();
      const result = await createOrJoinGame(playerName, game.id);

      if (result) {
        navigate(`/${game.id}`);  
      }
    } catch (error) {
      console.log("onSubmitStartGameModal: ERR", error);
    } finally {
      setStartGameModal(false);
    }
  }

  return (
    <div className={styles.root}>
      <h1 className={styles.gameName}>Black Jack</h1>
      <StartGameButton onClick={onStartGame} />
      <StartGameModal 
        isOpen={isStartGameModal}
        onClose={onCloseGameModal} 
        btnLabel="Создать игру" 
        onSubmit={onSubmitStartGameModal} 
      />
    </div>
  );
}