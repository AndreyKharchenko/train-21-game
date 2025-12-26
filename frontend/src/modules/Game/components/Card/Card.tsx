import type { ReactNode } from "react";
import { Icon } from "../../../../components";
import { getSuitBlocks } from "../../utils/utils";
import styles from "./styles.module.scss";
import cn from "classnames";
import type { SuitBlock } from "../../utils/types";
import type { CardProps } from "./types";
import { HiddenCard } from "../HiddenCard";

export const Card = ({card, isHidden, className}: CardProps) => {

    const cardValue = +card.value;
    const isHonour = isNaN(cardValue);

    const getSuitContainerClass = () => {
        switch (cardValue) {
            case 2:
            case 3:
                return styles.three;
            case 4:
                return styles.four;
            case 5:
            case 6:
                return styles.fiveSix;
            case 7:
                return styles.seven;
            case 8:
                return styles.eight;
            case 9:
                return styles.nine;
            case 10:
                return styles.ten;
            default:
                return styles.default;

        }
    }

    const digitSuitContainerClass = getSuitContainerClass();

    const renderSuitBlocks = (blocks: SuitBlock[]) => {
        if (!blocks || blocks.length === 0) {
            return [];
        }

        const resultedSuitBlocks: ReactNode[] = [];

        blocks.forEach((suitBlock, index) => {
            if (!suitBlock.suitBlocks?.length) {
                const icons: ReactNode[] = [];
                {Array.from({length: suitBlock.iconsCount}).forEach((_, iconIndex) => {
                    icons.push(
                        <Icon key={`block-${index}-${iconIndex}`} name="diamond" className={styles.suitIcon}  />
                    )
                })}

                resultedSuitBlocks.push(
                    <div key={`block-nested-${index}`} className={`block-nested-${index}`}>
                        {icons}
                    </div>
                )
            } else {
                const innerSuitBlocks = renderSuitBlocks(suitBlock.suitBlocks);

                resultedSuitBlocks.push(
                    <div key={`block-${index}`} className={`block-${index}`}>
                        {innerSuitBlocks}
                    </div>
                );
            }
        })


        return resultedSuitBlocks;
    }

    const renderCardContent = (cardValue: number) => {
        const suitBlocks = getSuitBlocks(cardValue);
        const result: ReactNode[] = renderSuitBlocks(suitBlocks);

        return result;
    }

    if (isHidden) {
        return <HiddenCard />
    }
    
    return (
        <div className={cn(styles.root, className)}>
            <div className={cn(styles.cardValue, styles.top)}>{card.value}</div>
            <div className={cn(styles.cardValue, styles.bottom)}>{card.value}</div>
            <div className={cn(styles.suitContainer, digitSuitContainerClass, { [styles.honour]: isHonour } )}>
                {isHonour && <Icon name="diamond" className={styles.suitIcon}  />}
                {renderCardContent(cardValue)}
            </div>
        </div>
    )
}