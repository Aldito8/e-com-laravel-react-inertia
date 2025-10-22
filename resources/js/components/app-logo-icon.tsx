import { SVGAttributes } from 'react';

export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 40 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M4 6h4l3.6 18a2 2 0 0 0 2 1.6h16.8a2 2 0 0 0 2-1.6L34 10H10" />
            <circle cx="14" cy="34" r="2" />
            <circle cx="30" cy="34" r="2" />
        </svg>
    );
}



