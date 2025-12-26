import { useNavigate, useParams } from "react-router-dom"
import { useAppData } from "../../hooks/useAppData";
import { useMemo, useState } from "react";
import { AxiosError } from "axios";
import styles from "./styles.module.scss";
import { GameError, GameOver, GamePlayer } from "./components";
import { useGame } from "../../hooks/useGame";
import { StartGameModal } from "../../components";
import cn from "classnames";
import { useGameSocket } from "../../hooks/useGameSocket";

export const GameModule = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isJoining, setIsJoining] = useState<boolean>(false);

  const { 
    data,
    updateError,
    clearAppData, 
  } = useAppData();

  const { createOrJoinGame } = useGame();

  const { getCard, passGamePlayer } = useGameSocket();

  const myCardGroup = data.cardsGroup.find(
    (cardGroup) => cardGroup.gamePlayerId === data.gamePlayer?.id
  );

  const rivalCardGroup = data.cardsGroup.find(
    (cardGroup) => cardGroup.gamePlayerId !== data.gamePlayer?.id
  );

  const error = data.error?.errorMessage;

  const isGameStarted = data.game?.status === "in_progress";
  const isGameFinished = data.game?.status === "finished";

  const showGamePlayers = (myCardGroup || rivalCardGroup) && !error && !isGameFinished;

  const openStartGameModal = useMemo(() => {
    return !data.gamePlayer && !error && !isJoining;
  }, [data.gamePlayer, error, isJoining]);

  const gameOverText = useMemo(() => {
    if (data.isDraw) {
      return "Ничья";
    }

    if (data.isWinner) {
      return "Победа"
    }

    return "Поражение";
  }, [data.isDraw, data.isWinner]);
  

  const goToMain = () => {
    navigate("/");
    clearAppData();
  }

  const onJoinToGame = async (playerName: string) => {
    try {
      if (!id) {
        return;
      }

      setIsJoining(true);

      await createOrJoinGame(playerName, id);
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        const errorMessage = error.response?.data.error;
        updateError({ errorMessage });
      } else {
        console.log("An unexpected joinToGame ERR:", error);
      }
    } finally {
      setIsJoining(false);
    }
  }

  return (
    <div className={cn(styles.root, { [styles.isError]: error, [styles.isGameOver]: isGameFinished })}>
      {error && <GameError errorMsg={error} onClick={goToMain} />}
      {isGameFinished && 
        <GameOver 
          isDraw={data.isDraw} 
          isWinner={data.isWinner} 
          text={gameOverText} 
          onClick={goToMain} 
        />
      }
      <StartGameModal 
        isOpen={openStartGameModal}
        btnLabel="Присоединиться к игре" 
        onSubmit={onJoinToGame} 
      />
      {showGamePlayers && 
        <>
          {rivalCardGroup && 
            <GamePlayer
              cardGroup={rivalCardGroup}
              isGameStarted={isGameStarted} 
              className={styles.gamePlayer} 
              isRival 
            />
          }
          {myCardGroup && 
            <GamePlayer
              cardGroup={myCardGroup}
              canGetCard={data.canGetCard}
              isGameStarted={isGameStarted}
              onGetCardClick={getCard}
              onPassBtnClick={passGamePlayer}
              className={styles.gamePlayer} 
            />
          }
        </>
      }
    </div>
  )
}