import { AddCardButton } from "../AddCardButton";
import { Card } from "../Card";
import { PassButton } from "../PassButton";
import { Timer } from "../Timer";
import styles from "./styles.module.scss";
import type { GamePlayerProps } from "./types";
import cn from "classnames";

export const GamePlayer = (
  { 
    cardGroup, 
    isRival, 
    canGetCard,
    isGameStarted, 
    onGetCardClick, 
    onPassBtnClick,
    className,
  }: GamePlayerProps) => {
  const showActionsBtns = !isRival && onGetCardClick && onPassBtnClick;
  const { cards, isHidden, playerName } = cardGroup;

  return (
    <div className={cn(styles.root, className, {[styles.rival]: isRival})}>
        <div className={styles.gamePlayerHeader}>
          <div className={styles.gamePlayerNameWrapper}>
            <span className={styles.gamePlayerName}>{playerName}</span>
          </div>
          <Timer isStart={!!isGameStarted} />
        </div>
        <div className={styles.gamePlayerCardsWrapper}>
          {showActionsBtns && 
            <AddCardButton 
              onClick={onGetCardClick} 
              disabled={!canGetCard}  
              className={styles.gamePlayerCard} 
            />
          }
          <div className={styles.gamePlayerCards}>
              {cards.map((card, index) => (
                <Card
                  key={`${card.value}-${index}`} 
                  card={card} 
                  isHidden={isHidden} 
                  className={styles.gamePlayerCard} 
                />
              ))}
          </div>
        </div>
        {showActionsBtns && <PassButton 
          onClick={onPassBtnClick}
          disabled={!canGetCard} 
          className={styles.passBtn} 
          />
        }
      </div>
  )
}