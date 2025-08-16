import React from 'react';
import { BoardType } from '../types';

interface BoardFilterProps {
  selectedBoard: BoardType | null;
  onBoardSelect: (board: BoardType | null) => void;
}

const BOARDS: BoardType[] = ['CBSE', 'CAIE', 'STATE', 'ICSE', 'NIOS', 'IB', 'CISCE'];

export function BoardFilter({ selectedBoard, onBoardSelect }: BoardFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 my-4">
      {BOARDS.map((board) => (
        <button
          key={board}
          onClick={() => onBoardSelect(selectedBoard === board ? null : board)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors
            ${selectedBoard === board
              ? 'bg-[#FF5A36] text-white'
              : 'bg-[#333333] text-gray-300 hover:bg-[#444444]'
            }`}
        >
          {board}
        </button>
      ))}
    </div>
  );
}