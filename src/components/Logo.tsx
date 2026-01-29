import Image from 'next/image';

interface LogoProps {
    width?: number;
    height?: number;
    className?: string;
}

export default function Logo({ width = 150, height = 50, className = "" }: LogoProps) {
    return (
        <div style={{ transition: 'transform 0.2s', display: 'inline-block' }} className={className}>
            <Image
                src="/images/flora-logo.svg"
                alt="Flora - The Art of Fresh Eating"
                width={width}
                height={height}
                priority
                style={{ objectFit: 'contain' }}
            />
        </div>
    );
}
