// Copyright (c) 2018 Robert Rypuła - https://github.com/robertrypula

// añadido las propiedades lines y level para manejar la progresión de niveles y puntuaje
export interface IGame {
  startedAt: number;
  score: number;
  lines: number;
  level: number;
}

export const initialGame: IGame = {
  startedAt: null,
  score: 0,
  lines: 0,
  level: 1
};
