// Gerado de `academy/AcademyModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import type { AcademyPlayerInfo } from "../ddt/data/player/AcademyPlayerInfo";

export class AcademyModel {
  declare _requestType: boolean;
  declare _currentSex: boolean;
  declare _register: boolean;
  declare _appshipStateType: boolean;
  declare _academyPlayers: AcademyPlayerInfo[];
  declare _currentAcademyItemInfo: AcademyPlayerInfo;
  declare _totalPage: number;
  declare _selfIsRegister: boolean;
  declare _selfDescribe: string;

  constructor() {
    $init(this);
    this.init();
  }

  init(): void {
    this._academyPlayers = [];
  }

  set list(param1: AcademyPlayerInfo[]) {
    this._academyPlayers = param1;
  }

  get list(): AcademyPlayerInfo[] {
    return this._academyPlayers;
  }

  set sex(param1: boolean) {
    this._currentSex = param1;
  }

  get sex(): boolean {
    return this._currentSex;
  }

  set state(param1: boolean) {
    this._appshipStateType = param1;
  }

  get state(): boolean {
    return this._appshipStateType;
  }

  set info(param1: AcademyPlayerInfo) {
    this._currentAcademyItemInfo = param1;
  }

  get info(): AcademyPlayerInfo {
    return this._currentAcademyItemInfo;
  }

  set totalPage(param1: number) {
    param1 |= 0;
    this._totalPage = param1;
  }

  get totalPage(): number {
    return this._totalPage;
  }

  set selfIsRegister(param1: boolean) {
    this._selfIsRegister = param1;
  }

  get selfIsRegister(): boolean {
    return this._selfIsRegister;
  }

  set selfDescribe(param1: string) {
    this._selfDescribe = param1;
  }

  get selfDescribe(): string {
    return this._selfDescribe;
  }

}
$class(AcademyModel, "academy.AcademyModel", {
  fields(this: AcademyModel) {
    this._requestType ??= false;
    this._currentSex ??= false;
    this._register ??= false;
    this._appshipStateType ??= false;
    this._academyPlayers ??= null;
    this._currentAcademyItemInfo ??= null;
    this._totalPage ??= 0;
    this._selfIsRegister ??= false;
    this._selfDescribe ??= null;
  },
  describe: "a:list:__AS3__.vec::Vector.<ddt.data.player::AcademyPlayerInfo>:readwrite;a:sex:Boolean:readwrite;a:state:Boolean:readwrite;a:info:ddt.data.player::AcademyPlayerInfo:readwrite;a:totalPage:int:readwrite;a:selfIsRegister:Boolean:readwrite;a:selfDescribe:String:readwrite",
});
