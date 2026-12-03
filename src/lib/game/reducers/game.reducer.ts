// Copyright (c) 2018 Robert Rypuła - https://github.com/robertrypula

import * as fromGameActions from '../actions/game.actions';
import { IGame, initialGame } from '../models/game.model';
import { IReducerMap, Reducer } from '../simple-redux';

const setStartedAt = (state: IGame, action: fromGameActions.SetStartedAtAction): IGame => {
  return {
    ...state,
    startedAt: action.payload.timeStep
  };
};

//añadir puntos y subir nivel al eliminar lineas
const addScore = (state: IGame, action: fromGameActions.AddScoreAction): IGame => {
  const newLines = state.lines + action.payload.linesCleared;
  const newLevel = Math.floor(newLines / 2) + 1; // Sube de nivel cada 2 líneas para notarlo rápido en la demo

  return {
    ...state,
    score: state.score + action.payload.points,
    lines: newLines,
    level: newLevel
  };
};

export const gameReducer: Reducer<IGame> = (
  state: IGame = initialGame,
  action: fromGameActions.GameActionsUnion
): IGame => {
  const reducerMap: IReducerMap<IGame> = {
    [fromGameActions.SET_STARTED_AT_ACTION]: setStartedAt,
    [fromGameActions.ADD_SCORE_ACTION]: addScore
  };
  const reducer = reducerMap[action.type];

  return reducer ? reducer(state, action) : state;
};
