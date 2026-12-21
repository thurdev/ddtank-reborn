// Gerado de `consortion/view/selfConsortia/SelfConsortiaView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { ConsortionModelControl } from "../../ConsortionModelControl";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ClassUtils } from "../../../com/pickgliss/utils/ClassUtils";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ConsortionInfoView } from "./ConsortionInfoView";
import type { MemberList } from "./MemberList";
import type { PlacardAndEvent } from "./PlacardAndEvent";
import type { BuildingManager } from "./BuildingManager";
import type { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class SelfConsortiaView extends Sprite {
  declare _BG: MovieClip;
  declare _BG2: Bitmap;
  declare _infoView: ConsortionInfoView;
  declare _memberList: MemberList;
  declare _placardAndEvent: PlacardAndEvent;
  declare _buildingManager: BuildingManager;
  declare _DissolveConsortia: TextButton;

  constructor() {
    super();
    $init(this);
  }

  enterSelfConsortion(): void {
    ConsortionModelControl.Instance.getConsortionMember($m(ConsortionModelControl.Instance, "memberListComplete"));
    ConsortionModelControl.Instance.getConsortionList($m(ConsortionModelControl.Instance, "selfConsortionComplete"), 1, 6, "", -1, -1, -1, PlayerManager.Instance.Self.ConsortiaID);
    this.init();
    this.initEvent();
  }

  init(): void {
    this._DissolveConsortia = ComponentFactory.Instance.creat("DissolveConsortia");
    this._DissolveConsortia.text = "Dissolver agora";
    this._BG = $as(ClassUtils.CreatInstance("asset.consortion.BG"), MovieClip);
    PositionUtils.setPos(this._BG, "consortionClub.BG.pos");
    this._BG2 = ComponentFactory.Instance.creatBitmap("asset.consortion.BG2");
    this._infoView = ComponentFactory.Instance.creatCustomObject("consortionInfoView");
    this._memberList = ComponentFactory.Instance.creatCustomObject("memberList");
    this._placardAndEvent = ComponentFactory.Instance.creatCustomObject("placardAndEvent");
    this._buildingManager = ComponentFactory.Instance.creatCustomObject("buildingManager");
    this.addChild(this._BG);
    this.addChild(this._BG2);
    this.addChild(this._infoView);
    this.addChild(this._memberList);
    this.addChild(this._placardAndEvent);
    this.addChild(this._buildingManager);
  }

  initEvent(): void {
  }

  __dissolve(param1: MouseEvent): void {
    SocketManager.Instance.out.sendConsortiaDismiss();
  }

  removeEvent(): void {
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    this._BG = null;
    this._BG2 = null;
    this._infoView = null;
    this._memberList = null;
    this._placardAndEvent = null;
    this._buildingManager = null;
    this._DissolveConsortia = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(SelfConsortiaView, "consortion.view.selfConsortia.SelfConsortiaView", {
  implements: [Disposeable],
  fields(this: SelfConsortiaView) {
    this._BG ??= null;
    this._BG2 ??= null;
    this._infoView ??= null;
    this._memberList ??= null;
    this._placardAndEvent ??= null;
    this._buildingManager ??= null;
    this._DissolveConsortia ??= null;
  },
});
