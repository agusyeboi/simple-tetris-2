// Copyright (c) 2018 Robert Rypuła - https://github.com/robertrypula

import * as fromGame from './game';
import { IGame } from './game/models/game.model';

export interface IAsciiFrame {
  data: string;
  width: number;
  height: number;
}

export const render = (state: fromGame.IState): IAsciiFrame => {
  const { sizeX, sizeY } = state.matrix;
  const matrixBlocksToRender = fromGame.matrixBlocksToRenderSelector(state);

  return renderMatrix(matrixBlocksToRender, sizeX, sizeY, state.game);
};

const padLine = (text: string, width: number): string => {
  if (text.length >= width) {
    return text.slice(0, width);
  }
  return text + new Array(width - text.length + 1).join(' ');
};

//visuaización de pantalla frontal de puntuación, lineas y nivel actual
const renderMatrix = (
  blocks: number[],
  sizeX: number,
  sizeY: number,
  game: IGame
): IAsciiFrame => {
  const left = '<|';
  const right = '|>';
  const squareEmpty = ' .';
  const squareFilled = '[]';
  const width = left.length + (squareEmpty.length * sizeX) + right.length;
  const bottomRows = [
    [left, '==', right],
    ['  ', '\\/', '  ']
  ];
  const hudRows = [
    padLine(` SCORE: ${game.score}`, width),
    padLine(` LINES: ${game.lines}  LVL: ${game.level}`, width)
  ];
  let data = hudRows.join('');

  for (let y = 0; y < sizeY; y++) {
    data += left;
    for (let x = 0; x < sizeX; x++) {
      data += blocks[y * sizeX + x] ? squareFilled : squareEmpty;
    }
    data += right;
  }

  bottomRows.forEach((row) => {
    data += row[0];
    for (let x = 0; x < sizeX; x++) {
      data += row[1];
    }
    data += row[2];
  });

  return {
    data,
    height: hudRows.length + sizeY + bottomRows.length,
    width
  };
};
