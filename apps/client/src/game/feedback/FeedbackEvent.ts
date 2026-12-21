// Gerado de `feedback/FeedbackEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class FeedbackEvent extends Event {
  declare data: any;

  static readonly FEEDBACK_REPLY_ADD: string = "feedbackReplyAdd";
  static readonly FEEDBACK_REPLY_REMOVE: string = "feedbackReplyRemove";
  static readonly FEEDBACK_StopReply: string = "feedbackStopReply";

  constructor(param1: string, param2: any) {
    var $pre_data: any = null;
    $pre_data = param2;
    super(...$pre(new.target, { "data": $pre_data }, [param1]) as [any]);
    $init(this);
  }

}
$class(FeedbackEvent, "feedback.FeedbackEvent", {
  fields(this: FeedbackEvent) {
    this.data ??= null;
  },
  describe: "v:data:Object",
});
