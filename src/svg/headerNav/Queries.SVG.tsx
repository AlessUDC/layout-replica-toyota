import React from "react";

type InfoBubbleIconProps = React.SVGProps<SVGSVGElement>;

const InfoBubbleIcon: React.FC<InfoBubbleIconProps> = ({
    className,
    ...props
}) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        {...props}
    >
        {/* Burbuja */}
        <path
            d="M4 5C4 3.89543 4.89543 3 6 3H18C19.1046 3 20 3.89543 20 5V15C20 16.1046 19.1046 17 18 17H9L5 21V17H6C4.89543 17 4 16.1046 4 15V5Z"
            fill="currentColor"
        />

        {/* Letra i */}
        <circle cx="12" cy="8" r="1" fill="#fff" />
        <rect x="11" y="10" width="2" height="5" rx="1" fill="#fff" />
    </svg>
);

export default InfoBubbleIcon;
