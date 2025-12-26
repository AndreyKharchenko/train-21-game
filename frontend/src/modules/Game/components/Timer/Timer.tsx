import { useEffect, useState } from "react";
import styles from "./styles.module.scss";
import { formatTime } from "../../utils/utils";
import type { TimerProps } from "./types";

export const Timer = ({ isStart }: TimerProps) => {
    const [time, setTime] = useState<number>(0);

    useEffect(() => {
        if (!isStart) {
            return;
        }

        const timer = setInterval(() => {
            setTime((state) => state + 1);
        }, 1000);

        return () => clearTimeout(timer);
    }, [isStart]);

    return (
        <div className={styles.root}>{formatTime(time)}</div>
    )
}