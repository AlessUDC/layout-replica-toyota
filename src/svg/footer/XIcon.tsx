import type { SVGProps } from "react";

type XIconProps = SVGProps<SVGSVGElement>;

export const XIcon = ({ className, ...props }: XIconProps) => {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 500 500"
            fill="currentColor"
            className={className}
            {...props}
        >
            <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M250,10.6C117.8,10.6,10.6,117.8,10.6,250s107.2,239.4,239.4,239.4,239.4-107.2,239.4-239.4S382.2,10.6,250,10.6Z
                M142,128.6l179.1,242.5h39.4l-179.1-242.5h-39.4Z
                M308.4,390.7l-80.2-108.6-100.9,108.1h-33.2l119.4-127.9L99.1,107.2h90.9l74.4,100.8,94.1-100.8h33.2l-112.6,120.6,120.3,162.9h-90.9Z"
            />
        </svg>
    );
}