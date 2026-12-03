// Copyright (c) 2018 Robert Rypuła - https://github.com/robertrypula

import { IThunkAction } from '../simple-redux';
import { Store } from '../store';
import { getRandomInt } from '../utilities';
import { AUTO_MOVE_DOWN_TIME_STEPS, TETRIMINO_LIST } from '../constants';
import { isNotCollidingSelector, matrixBlocksToRenderSelector } from '../selectors/game.selectors';
import * as fromMatrixActions from './matrix.actions';
import * as fromGameActions from './game.actions';
import * as fromTetriminoActions from './tetrimino.actions';

export const KEY_CODE_HARD_DROP_ACTION = 'KEY_CODE_HARD_DROP_ACTION';
export const KEY_CODE_LEFT_ACTION = 'KEY_CODE_LEFT_ACTION';
export const KEY_CODE_RIGHT_ACTION = 'KEY_CODE_RIGHT_ACTION';
export const KEY_CODE_ROTATE_ACTION = 'KEY_CODE_ROTATE_ACTION';
export const START_NEW_GAME_ACTION = 'START_NEW_GAME_ACTION';
export const TIME_TICK_ACTION = 'TIME_TICK_ACTION';

/*tslint:disable:max-classes-per-file*/

export class KeyCodeHardDropAction implements IThunkAction<Store> {
  public readonly type = KEY_CODE_HARD_DROP_ACTION;

  public constructor(
    public payload: {
      timeStep: number
    }
  ) { }

  public executeThunk(store: Store): void {
    const { timeStep } = this.payload;
    let offsetY = 0;

    /*tslint:disable-next-line:no-empty*/
    while (isNotCollidingSelector(0, ++offsetY)(store.getState())) { }
    store.dispatch(new fromTetriminoActions.MoveDownAction({ offsetY: offsetY - 1 }));
    store.dispatch(new fromTetriminoActions.ResetAutoMoveDownAction({ timeStep }));
  }
}

export class KeyCodeLeftAction implements IThunkAction<Store> {
  public readonly type = KEY_CODE_LEFT_ACTION;

  public executeThunk(store: Store): void {
    if (isNotCollidingSelector(-1)(store.getState())) {
      store.dispatch(new fromTetriminoActions.MoveLeftAction());
    }
  }
}

export class KeyCodeRightAction implements IThunkAction<Store> {
  public readonly type = KEY_CODE_RIGHT_ACTION;

  public executeThunk(store: Store): void {
    if (isNotCollidingSelector(1)(store.getState())) {
      store.dispatch(new fromTetriminoActions.MoveRightAction());
    }
  }
}

export class KeyCodeRotateAction implements IThunkAction<Store> {
  public readonly type = KEY_CODE_ROTATE_ACTION;

  public executeThunk(store: Store): void {
    if (isNotCollidingSelector(0, 0, 1)(store.getState())) {
      store.dispatch(new fromTetriminoActions.RotateAction());
    }
  }
}

export class StartNewGameAction implements IThunkAction<Store> {
  public readonly type = START_NEW_GAME_ACTION;

  public constructor(
    public payload: {
      timeStep: number
    }
  ) { }

  public executeThunk(store: Store): void {
    const { timeStep } = this.payload;

    store.dispatch(new fromGameActions.SetStartedAtAction({ timeStep }));
    store.dispatch(new fromTetriminoActions.CreateNewAction({
      index: getRandomInt(0, TETRIMINO_LIST.length - 1),
      matrixSizeX: store.getState().matrix.sizeX,
      timeStep
    }));
  }
}

export class TimeTickAction implements IThunkAction<Store> {
  public readonly type = TIME_TICK_ACTION;

  public constructor(
    public payload: {
      timeStep: number
    }
  ) { }

  public executeThunk(store: Store): void {
    const { timeStep } = this.payload;

    if (this.isTimeToAutoMoveDown(store, timeStep)) {
      if (isNotCollidingSelector(0, 1)(store.getState())) {
        store.dispatch(new fromTetriminoActions.AutoMoveDownAction({ timeStep }));
      } else {
        this.lockPieceAndUpdateScore(store, timeStep);
      }
    }
  }

  protected isTimeToAutoMoveDown(store: Store, timeStep: number): boolean {
    const { level } = store.getState().game;
    const speedReduction = Math.min(AUTO_MOVE_DOWN_TIME_STEPS - 2, (level - 1) * 2);

    return timeStep >= (store.getState().tetrimino.autoMoveDownAt - speedReduction);
  }

  //función que reemplaza el reinicio; se fusiona la pieza con la matriz, detecta lineas y 
  protected lockPieceAndUpdateScore(store: Store, timeStep: number): void {
    const state = store.getState();
    const { sizeX, sizeY } = state.matrix;
    const mergedBlocks = matrixBlocksToRenderSelector(state);
    const remainingRows: number[][] = [];
    let linesCleared = 0;

    for (let y = 0; y < sizeY; y++) {
      const row = mergedBlocks.slice(y * sizeX, (y + 1) * sizeX);
      const isFull = row.every((cell) => cell !== 0);

      if (isFull) {
        linesCleared++;
      } else {
        remainingRows.push(row);
      }
    }

    const emptyCells: number[] = [];
    for (let i = 0; i < linesCleared * sizeX; i++) {
      emptyCells.push(0);
    }
    const newBlocks = emptyCells.concat(...remainingRows);
    const lineBonus = [0, 100, 300, 500, 800][linesCleared] || (linesCleared * 200);
    const points = 10 + (lineBonus * state.game.level);

    store.dispatch(new fromMatrixActions.SetMatrixBlocksAction({ blocks: newBlocks }));
    store.dispatch(new fromGameActions.AddScoreAction({ points, linesCleared }));
    store.dispatch(new fromTetriminoActions.CreateNewAction({
      index: getRandomInt(0, TETRIMINO_LIST.length - 1),
      matrixSizeX: sizeX,
      timeStep
    }));
  }
}

export type GameLoopActionsUnion =
  KeyCodeHardDropAction |
  KeyCodeLeftAction |
  KeyCodeRightAction |
  KeyCodeRotateAction |
  StartNewGameAction |
  TimeTickAction;
