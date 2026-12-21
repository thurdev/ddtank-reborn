// Gerado de `cardSystem/view/CardView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { CardBagView } from "./cardBag/CardBagView";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { CellEvent } from "../../ddt/events/CellEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { CardInfo } from "../data/CardInfo";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import type { CardEquipView } from "./cardEquip/CardEquipView";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { Frame } from "../../com/pickgliss/ui/controls/Frame";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class CardView extends Sprite {
  declare _cardEquip: CardEquipView;
  declare _cardBag: CardBagView;
  declare _playerInfo: PlayerInfo;
  declare _helpBtn: BaseButton;
  declare _helpFrame: Frame;
  declare _okBtn: TextButton;
  declare _content: Bitmap;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._cardEquip = ComponentFactory.Instance.creatCustomObject("cardEquipView");
    this._cardBag = new CardBagView();
    PositionUtils.setPos(this._cardBag, "CardBagListView.Pos");
    this._helpBtn = ComponentFactory.Instance.creatComponentByStylename("UpGradeFrame.helpBtn");
    PositionUtils.setPos(this._helpBtn, "cardView.helpBtnPos");
    this.addChild(this._cardEquip);
    this.addChild(this._cardBag);
    this.addChild(this._helpBtn);
  }

  set playerInfo(param1: PlayerInfo) {
    if (this._playerInfo == param1) {
      return;
    }
    this._playerInfo = param1;
    this._cardEquip.playerInfo = param1;
  }

  initEvent(): void {
    this._cardBag.addEventListener(CellEvent.DRAGSTART, $m(this, "__dragStartHandler"));
    this._cardBag.addEventListener(CellEvent.DRAGSTOP, $m(this, "__dragStopHandler"));
    this._helpBtn.addEventListener(MouseEvent.CLICK, $m(this, "__helpHandler"));
  }

  removeEvent(): void {
    this._cardBag.removeEventListener(CellEvent.DRAGSTART, $m(this, "__dragStartHandler"));
    this._cardBag.removeEventListener(CellEvent.DRAGSTOP, $m(this, "__dragStopHandler"));
    this._helpBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__helpHandler"));
  }

  __dragStartHandler(param1: CellEvent): void {
    var _loc2_: CardInfo = $as(param1.data, CardInfo);
    if (_loc2_.templateInfo.Property8 == "1") {
      this._cardEquip.shineMain();
    }
    else {
      this._cardEquip.shineVice();
    }
  }

  __dragStopHandler(param1: CellEvent): void {
    this._cardEquip.stopShine();
  }

  dispose(): void {
    this.removeEvent();
    if (this._cardEquip) {
      this._cardEquip.dispose();
    }
    this._cardEquip = null;
    if (this._cardBag) {
      this._cardBag.dispose();
    }
    this._cardBag = null;
    if (this._helpBtn) {
      ObjectUtils.disposeObject(this._helpBtn);
    }
    this._helpBtn = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  __helpHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._helpFrame == null) {
      this._helpFrame = ComponentFactory.Instance.creatComponentByStylename("cardView.helpFrame");
      this._okBtn = ComponentFactory.Instance.creatComponentByStylename("UpGradeFrame.helpFrame.OK");
      PositionUtils.setPos(this._okBtn, "cardView.okBtnPos");
      this._content = ComponentFactory.Instance.creatBitmap("asset.cardSystem.help.content");
      this._okBtn.text = LanguageMgr.GetTranslation("ok");
      this._helpFrame.titleText = LanguageMgr.GetTranslation("ddt.cardSystem.cardView.explain");
      this._helpFrame.addToContent(this._okBtn);
      this._helpFrame.addToContent(this._content);
      this._okBtn.addEventListener(MouseEvent.CLICK, $m(this, "__closeHelpFrame"));
      this._helpFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__helpFrameRespose"));
    }
    LayerManager.Instance.addToLayer(this._helpFrame, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  __helpFrameRespose(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      SoundManager.instance.play("008");
      this.disposeHelpFrame();
    }
  }

  disposeHelpFrame(): void {
    this._helpFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__helpFrameRespose"));
    this._okBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__closeHelpFrame"));
    this._helpFrame.dispose();
    this._okBtn = null;
    this._content = null;
    this._helpFrame = null;
  }

  __closeHelpFrame(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.disposeHelpFrame();
  }

}
$class(CardView, "cardSystem.view.CardView", {
  implements: [Disposeable],
  fields(this: CardView) {
    this._cardEquip ??= null;
    this._cardBag ??= null;
    this._playerInfo ??= null;
    this._helpBtn ??= null;
    this._helpFrame ??= null;
    this._okBtn ??= null;
    this._content ??= null;
  },
  describe: "a:playerInfo:ddt.data.player::PlayerInfo:writeonly",
});
