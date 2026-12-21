// Gerado de `ddt/view/buff/BuffControl.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $keys, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { HBox } from "../../../com/pickgliss/ui/controls/container/HBox";
import { LabyrinthBuffButton } from "./buffButton/LabyrinthBuffButton";
import { BuffInfo } from "../../data/BuffInfo";
import { PlayerManager } from "../../manager/PlayerManager";
import { DictionaryEvent } from "../../../road7th/data/DictionaryEvent";
import { BuffButton } from "./buffButton/BuffButton";
import { PayBuffButton } from "./buffButton/PayBuffButton";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { DictionaryData } from "../../../road7th/data/DictionaryData";

export class BuffControl extends Sprite {
  declare _buffData: DictionaryData;
  declare _buffList: HBox;
  declare _buffBtnArr: any[];
  declare _str: string;
  declare _labyrinthBuff: LabyrinthBuffButton;

  constructor(param1: string = "") {
    super();
    $init(this);
    this._str = param1;
    this.init();
    this.initEvents();
  }

  static isPayBuff(param1: BuffInfo): boolean {
    switch (param1.Type) {
      case BuffInfo.Caddy_Good:
      case BuffInfo.Save_Life:
      case BuffInfo.Agility:
      case BuffInfo.ReHealth:
      case BuffInfo.Train_Good:
      case BuffInfo.Level_Try:
      case BuffInfo.Card_Get:
        return true;
      default:
        return false;
    }
  }

  init(): void {
    this._buffData = PlayerManager.Instance.Self.buffInfo;
    this._buffList = new HBox();
    this._buffList.spacing = 1;
    this.addChild(this._buffList);
    this.initBuffButtons();
  }

  initEvents(): void {
    this._buffData.addEventListener(DictionaryEvent.ADD, $m(this, "__addBuff"));
    this._buffData.addEventListener(DictionaryEvent.REMOVE, $m(this, "__removeBuff"));
    this._buffData.addEventListener(DictionaryEvent.UPDATE, $m(this, "__addBuff"));
  }

  removeEvents(): void {
    if (this._buffData) {
      this._buffData.removeEventListener(DictionaryEvent.ADD, $m(this, "__addBuff"));
      this._buffData.removeEventListener(DictionaryEvent.REMOVE, $m(this, "__removeBuff"));
      this._buffData.removeEventListener(DictionaryEvent.UPDATE, $m(this, "__addBuff"));
    }
  }

  initBuffButtons(): void {
    var _loc2_: BuffButton = null;
    this._buffBtnArr = [];
    var _loc1_: number = 1;
    while (_loc1_ <= 4) {
      if (_loc1_ < 4) {
        _loc2_ = BuffButton.createBuffButton(_loc1_);
        if (this._str == "") {
          this._buffList.addChild(_loc2_);
        }
      }
      else {
        _loc2_ = BuffButton.createBuffButton(_loc1_, this._str);
        this._buffList.addChild(_loc2_);
      }
      this._buffBtnArr.push(_loc2_);
      _loc1_++;
    }
    this.setInfo(this._buffData);
    this.addLabyrinthBuff();
  }

  addLabyrinthBuff(): void {
    var _loc1_: any = null;
    for (_loc1_ of $keys(this._buffData)) {
      if (this._buffData.get(_loc1_) != null) {
        if (this._buffData.get(_loc1_).Type >= 74 && this._buffData.get(_loc1_).Type <= 80) {
          if (!this._labyrinthBuff) {
            this._labyrinthBuff = new LabyrinthBuffButton();
            this._buffList.addChild(this._labyrinthBuff);
            break;
          }
        }
      }
    }
  }

  setInfo(param1: DictionaryData): void {
    var _loc2_: any = null;
    for (_loc2_ of $keys(param1)) {
      if (param1.get(_loc2_) == null) {
        continue;
      }
      switch (param1.get(_loc2_).Type) {
        case BuffInfo.DOUBEL_EXP:
          this._buffBtnArr[0].info = param1.get(_loc2_);
          break;
        case BuffInfo.DOUBLE_GESTE:
          this._buffBtnArr[1].info = param1.get(_loc2_);
          break;
        case BuffInfo.PREVENT_KICK:
          this._buffBtnArr[2].info = param1.get(_loc2_);
          break;
        case BuffInfo.Caddy_Good:
        case BuffInfo.Save_Life:
        case BuffInfo.Agility:
        case BuffInfo.ReHealth:
        case BuffInfo.Train_Good:
        case BuffInfo.Level_Try:
        case BuffInfo.Card_Get:
          (this._buffBtnArr[3] as PayBuffButton).addBuff(param1.get(_loc2_));
          break;
      }
    }
  }

  __addBuff(param1: DictionaryEvent): void {
    var _loc2_: BuffInfo = $as(param1.data, BuffInfo);
    switch (_loc2_.Type) {
      case BuffInfo.DOUBEL_EXP:
        this.setBuffButtonInfo(0, _loc2_);
        break;
      case BuffInfo.DOUBLE_GESTE:
        this.setBuffButtonInfo(1, _loc2_);
        break;
      case BuffInfo.PREVENT_KICK:
        this.setBuffButtonInfo(2, _loc2_);
        break;
      case BuffInfo.Caddy_Good:
      case BuffInfo.Save_Life:
      case BuffInfo.Agility:
      case BuffInfo.ReHealth:
      case BuffInfo.Train_Good:
      case BuffInfo.Level_Try:
      case BuffInfo.Card_Get:
        (this._buffBtnArr[3] as PayBuffButton).addBuff(_loc2_);
        break;
      case BuffInfo.PropertyWater_74:
      case BuffInfo.PropertyWater_74 + 1:
      case BuffInfo.PropertyWater_74 + 2:
      case BuffInfo.PropertyWater_74 + 3:
      case BuffInfo.PropertyWater_74 + 4:
      case BuffInfo.PropertyWater_74 + 5:
      case BuffInfo.PropertyWater_74 + 6:
        if (!this._labyrinthBuff) {
          this._labyrinthBuff = new LabyrinthBuffButton();
          this._buffList.addChild(this._labyrinthBuff);
        }
    }
  }

  setBuffButtonInfo(param1: number, param2: BuffInfo): void {
    param1 |= 0;
    if (param2.IsExist) {
      this._buffBtnArr[param1].info = param2;
    }
    else {
      this._buffBtnArr[param1].isExist = false;
    }
  }

  __removeBuff(param1: DictionaryEvent): void {
    switch (($as(param1.data, BuffInfo)).Type) {
      case BuffInfo.DOUBEL_EXP:
        this._buffBtnArr[0].info = new BuffInfo(BuffInfo.DOUBEL_EXP);
        break;
      case BuffInfo.DOUBLE_GESTE:
        this._buffBtnArr[1].info = new BuffInfo(BuffInfo.DOUBLE_GESTE);
        break;
      case BuffInfo.PREVENT_KICK:
        this._buffBtnArr[2].info = new BuffInfo(BuffInfo.PREVENT_KICK);
    }
  }

  __updateBuff(param1: DictionaryEvent): void {
  }

  set CanClick(param1: boolean) {
    var _loc2_: BuffButton = null;
    for (_loc2_ of $each(this._buffBtnArr)) {
      _loc2_.CanClick = param1;
    }
  }

  dispose(): void {
    this.removeEvents();
    if (this._buffList) {
      ObjectUtils.disposeObject(this._buffList);
      this._buffList = null;
    }
    if (this._labyrinthBuff) {
      this._labyrinthBuff.dispose();
      this._labyrinthBuff = null;
    }
    this._buffData = null;
    this._buffBtnArr = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get buffList(): HBox {
    return this._buffList;
  }

}
$class(BuffControl, "ddt.view.buff.BuffControl", {
  fields(this: BuffControl) {
    this._buffData ??= null;
    this._buffList ??= null;
    this._buffBtnArr ??= null;
    this._str ??= null;
    this._labyrinthBuff ??= null;
  },
  describe: "a:CanClick:Boolean:writeonly;a:buffList:com.pickgliss.ui.controls.container::HBox:readonly",
});
