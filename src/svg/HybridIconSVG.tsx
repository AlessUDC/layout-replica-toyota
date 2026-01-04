import React from "react";

type HybridIconSVGProps = {
    className?: string;
    style?: React.CSSProperties;
    width?: number | string;
    height?: number | string;
};

const HybridIconSVG: React.FC<HybridIconSVGProps> = ({
    className,
    style,
    width = 24,
    height = 24,
}) => {
    return (
        <svg
            viewBox="0 0 512 512"
            width={width}
            height={height}
            className={className}
            style={style}
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M226.61,320.51h-6.66c-35.95,0-71.9.02-107.85,0-22.08-.02-32.73-17.89-22.15-37.3,46.11-84.61,92.25-169.21,138.4-253.8,6.08-11.15,16.41-16.16,27.35-13.43,10.93,2.72,17.65,12.01,17.66,24.74.04,43.84.02,87.67.02,131.51,0,2.18,0,4.36,0,7.42h6.66c35.95,0,71.9-.02,107.85,0,22.07.01,32.73,17.9,22.16,37.3-46.11,84.61-92.25,169.21-138.4,253.8-5.78,10.59-14.21,15.13-25.19,13.8-8.72-1.06-16.63-7.92-18.94-16.95-.8-3.14-.87-6.53-.87-9.8-.05-43.29-.04-86.57-.04-129.86,0-2.18,0-4.36,0-7.41Z"
            />
        </svg>
    );
};

export default HybridIconSVG;
