import React from 'react';
import { CheckCircle2, RotateCw, XCircle } from 'lucide-react';
import type { VastuStatus } from './VastuCompassConfig';

interface VastuCompassStatusProps {
    status: VastuStatus;
    message: string;
}

export default function VastuCompassStatus({ status, message }: VastuCompassStatusProps) {
    const getStatusStyles = () => {
        switch (status) {
            case 'auspicious':
                return {
                    bg: '#E3EAD9',
                    text: '#4A7D5B',
                    msgText: '#4A7D5B',
                    label: '✓ Auspicious',
                    height: '68px',
                    fontSize: '18px'
                };
            case 'neutral':
                return {
                    bg: '#FDEEDC',
                    text: '#BA7517',
                    msgText: '#BA7517',
                    label: 'Neutral',
                    height: '68px',
                    fontSize: '18px'
                };
            case 'avoid':
                return {
                    bg: '#FCEBEB',
                    text: '#791F1F',
                    msgText: '#A32D2D',
                    label: '✕ Avoid',
                    height: '56px',
                    fontSize: '13.7px'
                };
            default:
                return {
                    bg: '#E3EAD9',
                    text: '#4A7D5B',
                    msgText: '#4A7D5B',
                    label: 'Status',
                    height: '68px',
                    fontSize: '18px'
                };
        }
    };

    const styles = getStatusStyles();

    return (
        <div className="flex flex-col items-center w-full pb-2">
            <div
                className="flex flex-col items-center justify-center shrink-0 transition-all"
                style={{
                    width: '348px',
                    maxWidth: '100%',
                    height: styles.height,
                    background: styles.bg,
                    borderRadius: '12px',
                    padding: '11px',
                    gap: '3px'
                }}
            >
                <h3
                    className="font-body font-semibold"
                    style={{
                        fontSize: styles.fontSize,
                        lineHeight: '28px',
                        color: styles.text
                    }}
                >
                    {styles.label}
                </h3>
                <p
                    className="font-body font-normal text-center"
                    style={{
                        fontSize: '10.3px',
                        lineHeight: '15px',
                        color: styles.msgText
                    }}
                >
                    {message}
                </p>
            </div>

            <p
                className="mt-4 font-body font-normal flex items-center justify-center gap-1.5"
                style={{
                    fontSize: '11px',
                    lineHeight: '15px',
                    color: '#000000',
                    letterSpacing: '0.5px'
                }}
            >
                <RotateCw size={12} />
                Drag compass to adjust direction
            </p>
        </div>
    );
}
