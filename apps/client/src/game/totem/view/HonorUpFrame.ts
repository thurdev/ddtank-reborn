// Gerado de `totem/view/HonorUpFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { HonorUpManager } from "../HonorUpManager";
import { HonorUpDataVo } from "../data/HonorUpDataVo";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { Event } from "@ddt/flash/events/Event";

export class HonorUpFrame extends Frame {
  declare _bg: Bitmap;
  declare _btnBg: Bitmap;
  declare _tip1: FilterFrameText;
  declare _tip2: FilterFrameText;
  declare _tip3: FilterFrameText;
  declare _upBtn: SimpleBitmapButton;
  declare _money: number;

  constructor() {
    super();
    this.initView();
    this.initEvent();
    this.refreshShow(null);
  }

  initView(): void {
    this.titleText = LanguageMgr.GetTranslation("ddt.totem.honorUpFrame.titleTxt");
    this._bg = ComponentFactory.Instance.creatBitmap("asset.totem.honorUpFrame.mainBg");
    this._btnBg = ComponentFactory.Instance.creatBitmap("asset.totem.honorUpFrame.btnBg");
    this._tip1 = ComponentFactory.Instance.creatComponentByStylename("totem.honorUpFrame.tip1");
    this._tip2 = ComponentFactory.Instance.creatComponentByStylename("totem.honorUpFrame.tip2");
    this._tip3 = ComponentFactory.Instance.creatComponentByStylename("totem.honorUpFrame.tip3");
    this._upBtn = ComponentFactory.Instance.creatComponentByStylename("totem.honorUpFrame.upBtn");
    this.addToContent(this._bg);
    this.addToContent(this._btnBg);
    this.addToContent(this._tip1);
    this.addToContent(this._tip2);
    this.addToContent(this._tip3);
    this.addToContent(this._upBtn);
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._upBtn.addEventListener(MouseEvent.CLICK, $m(this, "doUpHonor"), false, 0, true);
    HonorUpManager.instance.addEventListener(HonorUpManager.UP_COUNT_UPDATE, $m(this, "refreshShow"), false, 0, true);
  }

  refreshShow(param1: Event): void {
    var _loc2_: HonorUpDataVo = null;
    var _loc3_: any[] = HonorUpManager.instance.dataList;
    var _loc4_: number = HonorUpManager.instance.upCount;
    if (_loc4_ >= _loc3_.length) {
      this.dispose();
    }
    else {
      _loc2_ = $as(_loc3_[_loc4_], HonorUpDataVo);
      this._tip1.text = LanguageMgr.GetTranslation("ddt.totem.honorUpFrame.tip1");
      this._tip2.text = _loc2_.honor.toString();
      this._tip3.text = _loc2_.money.toString();
    }
  }

  doUpHonor(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: any[] = HonorUpManager.instance.dataList;
    var _loc3_: number = HonorUpManager.instance.upCount;
    var _loc4_: number = ($as(_loc2_[_loc3_], HonorUpDataVo)).money;
    if (this.checkMoney(false, _loc4_)) {
      return;
    }
    SocketManager.Instance.out.sendHonorUp(2, false);
  }

  checkMoney(param1: boolean, param2: number, param3: Function = null): boolean {
    param2 |= 0;
    this._money = param2;
    if (param1) {
      if (PlayerManager.Instance.Self.Gift < param2) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("shop.view.giftLack"));
        return true;
      }
    }
    else if (PlayerManager.Instance.Self.Money < param2) {
      LeavePageManager.showFillFrame();
      return true;
    }
    return false;
  }

  __responseHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      SoundManager.instance.play("008");
      this.dispose();
    }
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._upBtn.removeEventListener(MouseEvent.CLICK, $m(this, "doUpHonor"));
    HonorUpManager.instance.removeEventListener(HonorUpManager.UP_COUNT_UPDATE, $m(this, "refreshShow"));
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    ObjectUtils.disposeObject(this._btnBg);
    this._btnBg = null;
    ObjectUtils.disposeObject(this._tip1);
    this._tip1 = null;
    ObjectUtils.disposeObject(this._tip2);
    this._tip2 = null;
    ObjectUtils.disposeObject(this._tip3);
    this._tip3 = null;
    ObjectUtils.disposeObject(this._upBtn);
    this._upBtn = null;
    super.dispose();
  }

}
$class(HonorUpFrame, "totem.view.HonorUpFrame", {
  fields(this: HonorUpFrame) {
    this._bg ??= null;
    this._btnBg ??= null;
    this._tip1 ??= null;
    this._tip2 ??= null;
    this._tip3 ??= null;
    this._upBtn ??= null;
    this._money ??= 0;
  },
});
