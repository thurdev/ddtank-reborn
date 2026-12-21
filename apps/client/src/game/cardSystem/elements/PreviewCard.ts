// Gerado de `cardSystem/elements/PreviewCard.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { CardCell } from "./CardCell";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { CardInfo } from "../data/CardInfo";

export class PreviewCard extends Sprite {
  declare _cardId: number;
  declare _cell: CardCell;
  declare _bg: Bitmap;
  declare _prop: FilterFrameText;
  declare _cardInfo: CardInfo;
  declare _cardName: FilterFrameText;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  get cardId(): number {
    return this._cardId;
  }

  set cardId(param1: number) {
    param1 |= 0;
    this._cardId = param1;
    this._cardName.text = ItemManager.Instance.getTemplateById(this.cardId).Name;
    this._cardName.y = 41 - this._cardName.textHeight / 2;
  }

  initView(): void {
    this.mouseChildren = false;
    this.mouseEnabled = false;
    var _loc1_: Sprite = new Sprite();
    _loc1_.graphics.beginFill(16777215, 0);
    _loc1_.graphics.drawRect(0, 0, 57, 70);
    _loc1_.graphics.endFill();
    this._cell = new CardCell(_loc1_);
    this._cell.starVisible = false;
    this._bg = ComponentFactory.Instance.creatBitmap("asset.cardCollect.storyCard.BG");
    this._prop = ComponentFactory.Instance.creatComponentByStylename("PreviewCard.Propset");
    this._cardName = ComponentFactory.Instance.creatComponentByStylename("PreviewCard.name");
    PositionUtils.setPos(this._cell, "PreviewCard.cellPos");
    this.addChild(this._bg);
    this.addChild(this._cardName);
    this.addChild(this._cell);
    this.addChild(this._prop);
  }

  set cardInfo(param1: CardInfo) {
    var _loc2_: string = "";
    if (param1) {
      this._cardInfo = param1;
      this._cell.cardInfo = param1;
      this._cell.visible = true;
      if (param1.templateInfo.Attack != 0) {
        _loc2_ = _loc2_.concat(LanguageMgr.GetTranslation("ddt.cardSystem.PropResetFrame.Attack", param1.realAttack) + "<br/>");
      }
      if (param1.templateInfo.Defence != 0) {
        _loc2_ = _loc2_.concat(LanguageMgr.GetTranslation("ddt.cardSystem.PropResetFrame.Defence", param1.realDefence) + "<br/>");
      }
      if (param1.templateInfo.Agility != 0) {
        _loc2_ = _loc2_.concat(LanguageMgr.GetTranslation("ddt.cardSystem.PropResetFrame.Agility", param1.realAgility) + "<br/>");
      }
      if (param1.templateInfo.Luck != 0) {
        _loc2_ = _loc2_.concat(LanguageMgr.GetTranslation("ddt.cardSystem.PropResetFrame.Luck", param1.realLuck) + "<br/>");
      }
      if (parseInt(param1.templateInfo.Property4) != 0) {
        _loc2_ = _loc2_.concat(LanguageMgr.GetTranslation("ddt.cardSystem.PropResetFrame.Damage", param1.realDamage) + "<br/>");
      }
      if (parseInt(param1.templateInfo.Property5) != 0) {
        _loc2_ = _loc2_.concat(LanguageMgr.GetTranslation("ddt.cardSystem.PropResetFrame.Guard", param1.realGuard) + "<br/>");
      }
    }
    else {
      this._cell.cardInfo = null;
      this._cell.visible = false;
      _loc2_ = LanguageMgr.GetTranslation("ddt.cardSystem.cardProp.unknown");
    }
    this._prop.htmlText = _loc2_;
  }

  get width(): number {
    return this._bg.width;
  }

  dispose(): void {
    this._cardInfo = null;
    ObjectUtils.disposeAllChildren(this);
    this._cell = null;
    this._bg = null;
    this._prop = null;
    this._cardName = null;
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set width(value: any) { super.width = value; }
}
$class(PreviewCard, "cardSystem.elements.PreviewCard", {
  implements: [Disposeable],
  fields(this: PreviewCard) {
    this._cardId ??= 0;
    this._cell ??= null;
    this._bg ??= null;
    this._prop ??= null;
    this._cardInfo ??= null;
    this._cardName ??= null;
  },
  describe: "a:cardId:int:readwrite;a:cardInfo:cardSystem.data::CardInfo:writeonly;a:width:Number:readonly",
});
