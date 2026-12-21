// Gerado de `game/view/experience/ExpTotalItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ExpTotalNums } from "./ExpTotalNums";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { GameManager } from "../../GameManager";
import { RoomInfo } from "../../../room/model/RoomInfo";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { EnthrallManager } from "../../../ddt/manager/EnthrallManager";
import { TimeManager } from "../../../ddt/manager/TimeManager";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class ExpTotalItem extends Sprite {
  declare value: number;
  declare _expTxt: Bitmap;
  declare _exploitTxt: Bitmap;
  declare _expNumTxt: ExpTotalNums;
  declare _exploitNumTxt: ExpTotalNums;
  declare _bg: Bitmap;
  declare _bitmap: Bitmap;
  declare _speed: number;
  declare _enthrallBit: Bitmap;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._speed = 0.05;
    this._bg = ComponentFactory.Instance.creatBitmap("asset.experience.rightViewTotalBg");
    this._bitmap = ComponentFactory.Instance.creatBitmap("asset.experience.rightViewTotalTxt");
    this._enthrallBit = ComponentFactory.Instance.creatBitmap("asset.core.EnthrallIcon");
    this._expTxt = ComponentFactory.Instance.creatBitmap("asset.experience.TotalExpTxt");
    if (GameManager.Instance.Current.roomType != RoomInfo.MATCH_ROOM && GameManager.Instance.Current.roomType != RoomInfo.CHALLENGE_ROOM) {
      this._expTxt.y += 17;
    }
    else {
      this._exploitTxt = ComponentFactory.Instance.creatBitmap("asset.experience.TotalExploitTxt");
    }
    PositionUtils.setPos(this, "experience.RightViewTotalPos");
    this.addChild(this._bg);
    this.addChild(this._bitmap);
    this.addChild(this._expTxt);
    if (this._exploitTxt) {
      this.addChild(this._exploitTxt);
    }
  }

  addExploitTxt(): void {
    this._exploitNumTxt = new ExpTotalNums(ExpTotalNums.EXPLOIT);
    PositionUtils.setPos(this._exploitNumTxt, "experience.TotalItemNumTxtPos");
    this._exploitNumTxt.maxValue = 10000;
    this._exploitNumTxt.y += 34;
    this.addChild(this._exploitNumTxt);
  }

  addTxt(): void {
    this._expNumTxt = new ExpTotalNums(ExpTotalNums.EXPERIENCE);
    PositionUtils.setPos(this._expNumTxt, "experience.TotalItemNumTxtPos");
    this._expNumTxt.maxValue = 10000;
    if (GameManager.Instance.Current.roomType != RoomInfo.MATCH_ROOM && GameManager.Instance.Current.roomType != RoomInfo.CHALLENGE_ROOM) {
      this._expNumTxt.y += 17;
    }
    this.addChild(this._expNumTxt);
    if (EnthrallManager.getInstance().isEnthrall && TimeManager.Instance.totalGameTime >= EnthrallManager.STATE_3) {
      this.addChild(this._enthrallBit);
    }
  }

  playGreenLight(): void {
    if (this._exploitNumTxt != null) {
      this._exploitNumTxt.playLight();
      SoundManager.instance.play("146");
    }
  }

  playRedLight(): void {
    if (this._expNumTxt != null) {
      this._expNumTxt.playLight();
      SoundManager.instance.play("146");
    }
  }

  updateTotalExp(param1: number): void {
    param1 = +param1;
    if (this._expNumTxt == null) {
      this.addTxt();
    }
    this._expNumTxt.setValue(param1);
  }

  updateTotalExploit(param1: number): void {
    param1 = +param1;
    if (GameManager.Instance.Current.roomType != RoomInfo.MATCH_ROOM && GameManager.Instance.Current.roomType != RoomInfo.CHALLENGE_ROOM) {
      return;
    }
    if (!this._exploitNumTxt) {
      this.addExploitTxt();
    }
    this._exploitNumTxt.setValue(param1);
  }

  dispose(): void {
    if (this._expTxt) {
      ObjectUtils.disposeObject(this._expTxt);
      this._expTxt = null;
    }
    if (this._exploitTxt) {
      ObjectUtils.disposeObject(this._exploitTxt);
      this._exploitTxt = null;
    }
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
      this._bg = null;
    }
    if (this._bitmap) {
      ObjectUtils.disposeObject(this._bitmap);
      this._bitmap = null;
    }
    if (this._expNumTxt) {
      this._expNumTxt.dispose();
      this._expNumTxt = null;
    }
    if (this._exploitNumTxt) {
      this._exploitNumTxt.dispose();
      this._exploitNumTxt = null;
    }
    if (this._enthrallBit) {
      ObjectUtils.disposeObject(this._enthrallBit);
    }
    this._enthrallBit = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ExpTotalItem, "game.view.experience.ExpTotalItem", {
  implements: [Disposeable],
  fields(this: ExpTotalItem) {
    this.value ??= NaN;
    this._expTxt ??= null;
    this._exploitTxt ??= null;
    this._expNumTxt ??= null;
    this._exploitNumTxt ??= null;
    this._bg ??= null;
    this._bitmap ??= null;
    this._speed ??= NaN;
    this._enthrallBit ??= null;
  },
  describe: "v:value:Number",
});
