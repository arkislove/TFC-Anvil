import { Component } from "solid-js";

interface HitPatternProps {
    value: number;
    onClick?: () => void;
}

export const hitPattern = [-3, -6, -9, -15, 2, 7, 13, 16];

export function getHitName(value: number): string {
    switch (value) {
        case -3:
            return "Light Hit";
        case -6:
            return "Medium Hit";
        case -9:
            return "Hard Hit";
        case -15:
            return "Draw";
        case 2:
            return "Punch";
        case 7:
            return "Bend";
        case 13:
            return "Upset";
        case 16:
            return "Shrink";
        default:
            return `Unknown (${value})`;
    }
}

const HitPattern: Component<HitPatternProps> = (props) => {
    return (
        <button type="button" onClick={props.onClick}>
            {getHitName(props.value)} ({props.value})
        </button>
    );
};

export default HitPattern;
