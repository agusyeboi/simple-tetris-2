// Copyright (c) 2018 Robert Rypuła - https://github.com/robertrypula

import { IAction } from '../simple-redux';

export const SET_STARTED_AT_ACTION = 'SET_STARTED_AT_ACTION';
export const ADD_SCORE_ACTION = 'ADD_SCORE_ACTION';

/*tslint:disable:max-classes-per-file*/

export class SetStartedAtAction implements IAction {
  public readonly type = SET_STARTED_AT_ACTION;

  public constructor(
    public payload: {
      timeStep: number
    }
  ) { }
}

// funcionamiento de acumulacion de puntos
export class AddScoreAction implements IAction {
  public readonly type = ADD_SCORE_ACTION;

  public constructor(
    public payload: {
      points: number;
      linesCleared: number;
    }
  ) { }
}

export type GameActionsUnion =
  SetStartedAtAction |
  AddScoreAction;