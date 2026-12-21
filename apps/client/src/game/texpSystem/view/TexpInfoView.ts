// Gerado de `texpSystem/view/TexpInfoView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { TexpManager } from "../controller/TexpManager";
import { TexpType } from "../data/TexpType";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";

export class TexpInfoView extends Sprite {
  declare _bg1: Scale9CornerImage;
  declare _bg2: Scale9CornerImage;
  declare _bg3: Scale9CornerImage;
  declare _bg4: Bitmap;
  declare _bg5: Bitmap;
  declare _txtBg1: Bitmap;
  declare _txtBg2: Bitmap;
  declare _txtBg3: Bitmap;
  declare _txtBg4: Bitmap;
  declare _txtBg5: Bitmap;
  declare _bmpHp: Bitmap;
  declare _bmpAtt: Bitmap;
  declare _bmpDef: Bitmap;
  declare _bmpSpd: Bitmap;
  declare _bmpLuk: Bitmap;
  declare _txtAttEff: FilterFrameText;
  declare _txtDefEff: FilterFrameText;
  declare _txtHpEff: FilterFrameText;
  declare _txtLukEff: FilterFrameText;
  declare _txtSpdEff: FilterFrameText;
  declare _btnHpIcon: BaseButton;
  declare _btnAttIcon: BaseButton;
  declare _btnDefIcon: BaseButton;
  declare _btnSpdIcon: BaseButton;
  declare _btnLukIcon: BaseButton;
  declare _info: PlayerInfo;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._bg1 = ComponentFactory.Instance.creatComponentByStylename("texpSystem.bg1");
    this.addChild(this._bg1);
    this._bg2 = ComponentFactory.Instance.creatComponentByStylename("texpSystem.bg2");
    this.addChild(this._bg2);
    this._bg3 = ComponentFactory.Instance.creatComponentByStylename("texpSystem.bg3");
    this.addChild(this._bg3);
    this._bg4 = ComponentFactory.Instance.creatBitmap("asset.texpSystem.bg4");
    this.addChild(this._bg4);
    this._bg5 = ComponentFactory.Instance.creatBitmap("asset.texpSystem.bg5");
    this.addChild(this._bg5);
    this._txtBg1 = ComponentFactory.Instance.creatBitmap("asset.texpSystem.infoTxtBg");
    PositionUtils.setPos(this._txtBg1, "texpSystem.posInfoTxtBg1");
    this.addChild(this._txtBg1);
    this._txtBg2 = ComponentFactory.Instance.creatBitmap("asset.texpSystem.infoTxtBg");
    PositionUtils.setPos(this._txtBg2, "texpSystem.posInfoTxtBg2");
    this.addChild(this._txtBg2);
    this._txtBg3 = ComponentFactory.Instance.creatBitmap("asset.texpSystem.infoTxtBg");
    PositionUtils.setPos(this._txtBg3, "texpSystem.posInfoTxtBg3");
    this.addChild(this._txtBg3);
    this._txtBg4 = ComponentFactory.Instance.creatBitmap("asset.texpSystem.infoTxtBg");
    PositionUtils.setPos(this._txtBg4, "texpSystem.posInfoTxtBg4");
    this.addChild(this._txtBg4);
    this._txtBg5 = ComponentFactory.Instance.creatBitmap("asset.texpSystem.infoTxtBg");
    PositionUtils.setPos(this._txtBg5, "texpSystem.posInfoTxtBg5");
    this.addChild(this._txtBg5);
    this._bmpHp = ComponentFactory.Instance.creatBitmap("asset.texpSystem.txtHp");
    this.addChild(this._bmpHp);
    this._bmpAtt = ComponentFactory.Instance.creatBitmap("asset.texpSystem.txtAtt");
    this.addChild(this._bmpAtt);
    this._bmpDef = ComponentFactory.Instance.creatBitmap("asset.texpSystem.txtDef");
    this.addChild(this._bmpDef);
    this._bmpSpd = ComponentFactory.Instance.creatBitmap("asset.texpSystem.txtSpd");
    this.addChild(this._bmpSpd);
    this._bmpLuk = ComponentFactory.Instance.creatBitmap("asset.texpSystem.txtLuk");
    this.addChild(this._bmpLuk);
    this._txtAttEff = ComponentFactory.Instance.creatComponentByStylename("texpSystem.txtAttEff");
    this.addChild(this._txtAttEff);
    this._txtDefEff = ComponentFactory.Instance.creatComponentByStylename("texpSystem.txtDefEff");
    this.addChild(this._txtDefEff);
    this._txtHpEff = ComponentFactory.Instance.creatComponentByStylename("texpSystem.txtHpEff");
    this.addChild(this._txtHpEff);
    this._txtLukEff = ComponentFactory.Instance.creatComponentByStylename("texpSystem.txtLukEff");
    this.addChild(this._txtLukEff);
    this._txtSpdEff = ComponentFactory.Instance.creatComponentByStylename("texpSystem.txtSpdEff");
    this.addChild(this._txtSpdEff);
    this._btnHpIcon = ComponentFactory.Instance.creatComponentByStylename("texpSystem.hp2");
    this._btnHpIcon.useHandCursor = false;
    this.addChild(this._btnHpIcon);
    this._btnAttIcon = ComponentFactory.Instance.creatComponentByStylename("texpSystem.att2");
    this._btnAttIcon.useHandCursor = false;
    this.addChild(this._btnAttIcon);
    this._btnDefIcon = ComponentFactory.Instance.creatComponentByStylename("texpSystem.def2");
    this._btnDefIcon.useHandCursor = false;
    this.addChild(this._btnDefIcon);
    this._btnSpdIcon = ComponentFactory.Instance.creatComponentByStylename("texpSystem.spd2");
    this._btnSpdIcon.useHandCursor = false;
    this.addChild(this._btnSpdIcon);
    this._btnLukIcon = ComponentFactory.Instance.creatComponentByStylename("texpSystem.luk2");
    this._btnLukIcon.useHandCursor = false;
    this.addChild(this._btnLukIcon);
  }

  initEvent(): void {
  }

  removeEvent(): void {
  }

  getX(param1: FilterFrameText, param2: Bitmap): number {
    return param2.x + (param2.width - param1.width) / 2;
  }

  set info(param1: PlayerInfo) {
    if (!param1) {
      return;
    }
    this._info = param1;
    this._txtAttEff.text = TexpManager.Instance.getInfo(TexpType.ATT, this._info.attTexpExp).currEffect.toString();
    this._txtAttEff.x = this.getX(this._txtAttEff, this._txtBg1);
    this._txtDefEff.text = TexpManager.Instance.getInfo(TexpType.DEF, this._info.defTexpExp).currEffect.toString();
    this._txtDefEff.x = this.getX(this._txtDefEff, this._txtBg2);
    this._txtHpEff.text = TexpManager.Instance.getInfo(TexpType.HP, this._info.hpTexpExp).currEffect.toString();
    this._txtHpEff.x = this.getX(this._txtHpEff, this._txtBg3);
    this._txtLukEff.text = TexpManager.Instance.getInfo(TexpType.LUK, this._info.lukTexpExp).currEffect.toString();
    this._txtLukEff.x = this.getX(this._txtLukEff, this._txtBg4);
    this._txtSpdEff.text = TexpManager.Instance.getInfo(TexpType.SPD, this._info.spdTexpExp).currEffect.toString();
    this._txtSpdEff.x = this.getX(this._txtSpdEff, this._txtBg5);
    this._btnHpIcon.tipData = TexpManager.Instance.getInfo(TexpType.HP, this._info.hpTexpExp);
    this._btnAttIcon.tipData = TexpManager.Instance.getInfo(TexpType.ATT, this._info.attTexpExp);
    this._btnDefIcon.tipData = TexpManager.Instance.getInfo(TexpType.DEF, this._info.defTexpExp);
    this._btnSpdIcon.tipData = TexpManager.Instance.getInfo(TexpType.SPD, this._info.spdTexpExp);
    this._btnLukIcon.tipData = TexpManager.Instance.getInfo(TexpType.LUK, this._info.lukTexpExp);
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    this._bg1 = null;
    this._bg2 = null;
    this._bg3 = null;
    this._bg4 = null;
    this._bg5 = null;
    this._txtBg1 = null;
    this._txtBg2 = null;
    this._txtBg3 = null;
    this._txtBg4 = null;
    this._txtBg5 = null;
    this._bmpHp = null;
    this._bmpAtt = null;
    this._bmpDef = null;
    this._bmpSpd = null;
    this._bmpLuk = null;
    this._txtAttEff = null;
    this._txtDefEff = null;
    this._txtHpEff = null;
    this._txtLukEff = null;
    this._txtSpdEff = null;
    this._btnHpIcon = null;
    this._btnAttIcon = null;
    this._btnDefIcon = null;
    this._btnSpdIcon = null;
    this._btnLukIcon = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TexpInfoView, "texpSystem.view.TexpInfoView", {
  implements: [Disposeable],
  fields(this: TexpInfoView) {
    this._bg1 ??= null;
    this._bg2 ??= null;
    this._bg3 ??= null;
    this._bg4 ??= null;
    this._bg5 ??= null;
    this._txtBg1 ??= null;
    this._txtBg2 ??= null;
    this._txtBg3 ??= null;
    this._txtBg4 ??= null;
    this._txtBg5 ??= null;
    this._bmpHp ??= null;
    this._bmpAtt ??= null;
    this._bmpDef ??= null;
    this._bmpSpd ??= null;
    this._bmpLuk ??= null;
    this._txtAttEff ??= null;
    this._txtDefEff ??= null;
    this._txtHpEff ??= null;
    this._txtLukEff ??= null;
    this._txtSpdEff ??= null;
    this._btnHpIcon ??= null;
    this._btnAttIcon ??= null;
    this._btnDefIcon ??= null;
    this._btnSpdIcon ??= null;
    this._btnLukIcon ??= null;
    this._info ??= null;
  },
  describe: "a:info:ddt.data.player::PlayerInfo:writeonly",
});
