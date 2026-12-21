// Gerado de `ddt/manager/DynamicManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { ExternalInterface } from "@ddt/flash/external/ExternalInterface";
import { PathManager } from "./PathManager";
import { Security } from "@ddt/flash/system/Security";
import { SocketManager } from "./SocketManager";
import { CrazyTankSocketEvent } from "../events/CrazyTankSocketEvent";
import { SharedManager } from "./SharedManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { CacheSysManager } from "../../com/pickgliss/manager/CacheSysManager";
import { CacheConsts } from "../constants/CacheConsts";
import { FrameShowAction } from "../action/FrameShowAction";
import { ChatManager } from "./ChatManager";
import type { SNSFrame } from "../view/SNSFrame";

export class DynamicManager {
  static _ins: DynamicManager = null;

  constructor() {
    $init(this);
  }

  static get Instance(): DynamicManager {
    if (DynamicManager._ins == null) {
      DynamicManager._ins = new DynamicManager();
    }
    return DynamicManager._ins;
  }

  initialize(): void {
    if (ExternalInterface.available && PathManager.CommnuntyMicroBlog() && PathManager.CommnuntySinaSecondMicroBlog()) {
      Security.allowInsecureDomain("*");
      ExternalInterface.addCallback("sinaCallBack", $m(this, "sinaCallBack"));
    }
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.GET_DYNAMIC, $m(this, "__getDynamic"));
  }

  __getDynamic(param1: CrazyTankSocketEvent): void {
    if (PathManager.CommnuntyMicroBlog() && PathManager.CommnuntySinaSecondMicroBlog()) {
      this.__semdWeiBo(param1);
    }
    else {
      this.__sendDynamic(param1);
    }
  }

  __sendDynamic(param1: CrazyTankSocketEvent): void {
    var _loc2_: SNSFrame = null;
    if (SharedManager.Instance.isCommunity) {
      _loc2_ = ComponentFactory.Instance.creatComponentByStylename("core.SNSFrameView");
      _loc2_.typeId = param1.pkg.readInt();
      _loc2_.backgroundServerTxt = param1.pkg.readUTF();
      _loc2_.receptionistTxt = param1.pkg.readUTF();
      if (CacheSysManager.isLock(CacheConsts.ALERT_IN_FIGHT)) {
        CacheSysManager.getInstance().cache(CacheConsts.ALERT_IN_FIGHT, new FrameShowAction(_loc2_));
      }
      else if (CacheSysManager.isLock(CacheConsts.ALERT_IN_MOVIE)) {
        CacheSysManager.getInstance().cache(CacheConsts.ALERT_IN_MOVIE, new FrameShowAction(_loc2_));
      }
      else {
        _loc2_.show();
      }
    }
  }

  __semdWeiBo(param1: CrazyTankSocketEvent): void {
    var _loc4_: string = null;
    if (SharedManager.Instance.allowSnsSend || !PathManager.CommunityExist()) {
      return;
    }
    var _loc2_: any = new Object();
    var _loc3_: number = param1.pkg.readInt();
    _loc4_ = "flash/CMFriendIcon/sinaweibo/weibo" + _loc3_ + ".jpg";
    _loc4_ = PathManager.CommunitySinaWeibo(_loc4_);
    _loc2_.title = param1.pkg.readUTF();
    _loc2_.content = param1.pkg.readUTF();
    if (ExternalInterface.available) {
      ExternalInterface.call("sendWeiboFeed", _loc2_.title, _loc2_.content, _loc4_);
      SocketManager.Instance.out.sendSnsMsg(_loc3_);
    }
  }

  sinaCallBack(): void {
    ChatManager.Instance.sysChatYellow("Publicado com sucesso!");
    SocketManager.Instance.out.sendSnsMsg(0);
  }

}
$class(DynamicManager, "ddt.manager.DynamicManager");
