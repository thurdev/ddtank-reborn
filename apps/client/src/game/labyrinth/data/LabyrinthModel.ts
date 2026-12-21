// Gerado de `labyrinth/data/LabyrinthModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";

export class LabyrinthModel extends EventDispatcher {
  declare _myProgress: number;
  declare _myRanking: number;
  declare _completeChallenge: boolean;
  declare _isDoubleAward: boolean;
  declare _rankingList: any[];
  declare _currentFloor: number;
  declare _accumulateExp: number;
  declare _cleanOutInfos: DictionaryData;
  declare _remainTime: number;
  declare _currentRemainTime: number;
  declare _cleanOutAllTime: number;
  declare _cleanOutGold: number;
  declare _tryAgainComplete: boolean;
  declare _isInGame: boolean;
  declare _isCleanOut: boolean;
  declare _serverMultiplyingPower: boolean;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
  }

  get myRanking(): number {
    return this._myRanking;
  }

  set myRanking(param1: number) {
    param1 |= 0;
    this._myRanking = param1;
  }

  get myProgress(): number {
    return this._myProgress;
  }

  set myProgress(param1: number) {
    param1 |= 0;
    this._myProgress = param1;
  }

  get completeChallenge(): boolean {
    return this._completeChallenge;
  }

  set completeChallenge(param1: boolean) {
    this._completeChallenge = param1;
  }

  get isDoubleAward(): boolean {
    return this._isDoubleAward;
  }

  set isDoubleAward(param1: boolean) {
    this._isDoubleAward = param1;
  }

  get rankingList(): any[] {
    return this._rankingList;
  }

  set rankingList(param1: any[]) {
    this._rankingList = param1;
  }

  get currentFloor(): number {
    return this._currentFloor;
  }

  set currentFloor(param1: number) {
    param1 |= 0;
    this._currentFloor = param1;
  }

  get accumulateExp(): number {
    return this._accumulateExp;
  }

  set accumulateExp(param1: number) {
    param1 |= 0;
    this._accumulateExp = param1;
  }

  get cleanOutInfos(): DictionaryData {
    return this._cleanOutInfos;
  }

  set cleanOutInfos(param1: DictionaryData) {
    this._cleanOutInfos = param1;
  }

  get remainTime(): number {
    return this._remainTime;
  }

  set remainTime(param1: number) {
    param1 |= 0;
    this._remainTime = param1;
  }

  get cleanOutAllTime(): number {
    return this._cleanOutAllTime;
  }

  set cleanOutAllTime(param1: number) {
    param1 |= 0;
    this._cleanOutAllTime = param1;
  }

  get cleanOutGold(): number {
    return this._cleanOutGold;
  }

  set cleanOutGold(param1: number) {
    param1 |= 0;
    this._cleanOutGold = param1;
  }

  get currentRemainTime(): number {
    return this._currentRemainTime;
  }

  set currentRemainTime(param1: number) {
    param1 |= 0;
    this._currentRemainTime = param1;
  }

  get tryAgainComplete(): boolean {
    return this._tryAgainComplete;
  }

  set tryAgainComplete(param1: boolean) {
    this._tryAgainComplete = param1;
  }

  get isInGame(): boolean {
    return this._isInGame;
  }

  set isInGame(param1: boolean) {
    this._isInGame = param1;
  }

  get isCleanOut(): boolean {
    return this._isCleanOut;
  }

  set isCleanOut(param1: boolean) {
    this._isCleanOut = param1;
  }

  get serverMultiplyingPower(): boolean {
    return this._serverMultiplyingPower;
  }

  set serverMultiplyingPower(param1: boolean) {
    this._serverMultiplyingPower = param1;
  }

}
$class(LabyrinthModel, "labyrinth.data.LabyrinthModel", {
  fields(this: LabyrinthModel) {
    this._myProgress ??= 0;
    this._myRanking ??= 0;
    this._completeChallenge ??= false;
    this._isDoubleAward = true;
    this._rankingList ??= null;
    this._currentFloor ??= 0;
    this._accumulateExp ??= 0;
    this._cleanOutInfos ??= null;
    this._remainTime ??= 0;
    this._currentRemainTime ??= 0;
    this._cleanOutAllTime ??= 0;
    this._cleanOutGold ??= 0;
    this._tryAgainComplete ??= false;
    this._isInGame ??= false;
    this._isCleanOut ??= false;
    this._serverMultiplyingPower ??= false;
    this._cleanOutInfos = new DictionaryData();
  },
  describe: "a:myRanking:int:readwrite;a:myProgress:int:readwrite;a:completeChallenge:Boolean:readwrite;a:isDoubleAward:Boolean:readwrite;a:rankingList:Array:readwrite;a:currentFloor:int:readwrite;a:accumulateExp:int:readwrite;a:cleanOutInfos:road7th.data::DictionaryData:readwrite;a:remainTime:int:readwrite;a:cleanOutAllTime:int:readwrite;a:cleanOutGold:int:readwrite;a:currentRemainTime:int:readwrite;a:tryAgainComplete:Boolean:readwrite;a:isInGame:Boolean:readwrite;a:isCleanOut:Boolean:readwrite;a:serverMultiplyingPower:Boolean:readwrite",
});
