// Gerado de `quest/QuestBubbleManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { QuestBubble } from "./QuestBubble";
import { QuestBubbleMode } from "./QuestBubbleMode";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";

export class QuestBubbleManager extends EventDispatcher {
  declare _view: QuestBubble;
  declare _model: QuestBubbleMode;
  declare SHOWTASKTIP: string;

  static _instance: QuestBubbleManager = null;

  constructor() {
    super();
    $init(this);
  }

  static get Instance(): QuestBubbleManager {
    if (QuestBubbleManager._instance == null) {
      QuestBubbleManager._instance = new QuestBubbleManager();
    }
    return QuestBubbleManager._instance;
  }

  get view(): QuestBubble {
    return this._view;
  }

  show(): void {
    if (this._view) {
      return;
    }
    this._model = new QuestBubbleMode();
    if (this._model.questsInfo.length <= 0) {
      this._model = null;
      this.dispatchEvent(new Event(this.SHOWTASKTIP));
      return;
    }
    this._view = new QuestBubble();
    this._view.start(this._model.questsInfo);
    this._view.show();
  }

  dispose(param1: boolean = false): void {
    ObjectUtils.disposeObject(this._view);
    this._view = null;
  }

}
$class(QuestBubbleManager, "quest.QuestBubbleManager", {
  fields(this: QuestBubbleManager) {
    this._view ??= null;
    this._model ??= null;
    this.SHOWTASKTIP = "show_task_tip";
  },
  describe: "c:SHOWTASKTIP:String;a:view:quest::QuestBubble:readonly",
});
