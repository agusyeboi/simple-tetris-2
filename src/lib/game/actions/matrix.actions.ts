// Copyright (c) 2018 Robert Rypuła - https://github.com/robertrypula

import { IAction } from '../simple-redux';

export const INITIALIZE_MATRIX_ACTION = 'INITIALIZE_MATRIX_ACTION';
export const SET_MATRIX_BLOCKS_ACTION = 'SET_MATRIX_BLOCKS_ACTION';

/*tslint:disable:max-classes-per-file*/

export class InitializeMatrixAction implements IAction {
  public readonly type = INITIALIZE_MATRIX_ACTION;

  public constructor(
    public payload: {
      sizeX: number,
      sizeY: number
    }
  ) { }
}

export class SetMatrixBlocksAction implements IAction {
  public readonly type = SET_MATRIX_BLOCKS_ACTION;

  public constructor(
    public payload: {
      blocks: number[];
    }
  ) { }
}

export type MatrixActionsUnion =
  SetMatrixBlocksAction |
  InitializeMatrixAction;
