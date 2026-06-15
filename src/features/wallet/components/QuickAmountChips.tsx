import React from 'react';

interface QuickAmountChipsProps {
    amounts: number[];
    selectedAmount: string;
    onSelect: (amount: string) => void;
}

export const QuickAmountChips: React.FC<QuickAmountChipsProps> = ({ amounts, selectedAmount, onSelect }) => {
    return (
        <div className="flex flex-wrap justify-center gap-4 mb-8">
            {amounts.map((val) => (
                <button
                    key={val}
                    onClick={() => onSelect(val.toString())}
                    className={`px-4 py-3 text-[14px] rounded-xl font-medium transition-all ${selectedAmount === val.toString()
                        ? 'bg-[#2D126B] text-white'
                        : 'bg-white text-[#2D126B] card-shadow'
                        }`}
                >
                    ₹{val}
                </button>
            ))}
        </div>
    );
};
