import type { SuitBlock } from "./types";

export const pad = (num: number) => num < 10 ? `0${num}` : num;

export const formatTime = (secs: number) => {
    const hours = Math.floor(secs / 3600);
    const mins = Math.floor((secs - (3600 * hours)) / 60);
    const seconds = Math.floor((secs - (3600 * hours)) % 60);

    const formatHours = hours ? `${pad(hours)}:` : "";
    const formatMins = mins ? `${pad(mins)}:` : "";
    const formatSeconds = seconds ? pad(seconds) : "";

    return `${formatHours}${formatMins}${formatSeconds}`;
}

export const getSuitBlocks = (cardNumber: number) => {
    if (cardNumber < 2 || cardNumber > 10) {
        return [];
    }

    let blocks: SuitBlock[] = [];

    switch (cardNumber) {
        case 2:
            blocks = [{ iconsCount: 1, suitBlocks: null }, { iconsCount: 1, suitBlocks: null }];
            break;
        case 3:
            blocks = [
                { iconsCount: 1, suitBlocks: null }, 
                { iconsCount: 1, suitBlocks: null }, 
                { iconsCount: 1, suitBlocks: null }
            ];
            break;
        case 4:
            blocks = [
                { iconsCount: 2, suitBlocks: null }, 
                { iconsCount: 2, suitBlocks: null }, 
            ];
            break;
        case 5:
            blocks = [
                { iconsCount: 2, suitBlocks: null },
                { iconsCount: 1, suitBlocks: null },  
                { iconsCount: 2, suitBlocks: null }, 
            ];
            break;
        case 6:
            blocks = [
                { iconsCount: 2, suitBlocks: null },
                { iconsCount: 2, suitBlocks: null },  
                { iconsCount: 2, suitBlocks: null }, 
            ];
            break;
        case 7:
            blocks = [
                { iconsCount: 1, suitBlocks: [
                    { iconsCount: 2, suitBlocks: null },
                    { iconsCount: 1, suitBlocks: null },  
                    { iconsCount: 2, suitBlocks: null },  
                ]},
                { iconsCount: 2, suitBlocks: null },   
            ];
            break;
        case 8:
            blocks = [
                { iconsCount: 1, suitBlocks: [
                    { iconsCount: 2, suitBlocks: null },
                    { iconsCount: 1, suitBlocks: null },  
                    { iconsCount: 2, suitBlocks: null },  
                ]},
                { iconsCount: 1, suitBlocks: [
                    { iconsCount: 1, suitBlocks: null },  
                    { iconsCount: 2, suitBlocks: null },  
                ]},   
            ];
            break;
        case 9:
            blocks = [
                { iconsCount: 2, suitBlocks: null },
                { iconsCount: 1, suitBlocks: [
                    { iconsCount: 2, suitBlocks: null },
                    { iconsCount: 1, suitBlocks: null },  
                    { iconsCount: 2, suitBlocks: null },  
                ]},
                { iconsCount: 2, suitBlocks: null },
            ];
            break;
        case 10:
            blocks = [
                { iconsCount: 1, suitBlocks: [
                    { iconsCount: 2, suitBlocks: null },
                    { iconsCount: 1, suitBlocks: null },  
                    { iconsCount: 2, suitBlocks: null },  
                ]},
                { iconsCount: 1, suitBlocks: [
                    { iconsCount: 2, suitBlocks: null },
                    { iconsCount: 1, suitBlocks: null },  
                    { iconsCount: 2, suitBlocks: null },  
                ]},
            ];
            break;
    }


    return blocks;
} 